import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RegistrationPayload {
  course_id: string;
  course_type: "formacao" | "video_aula";
  name: string;
  email: string;
  phone?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const payload: RegistrationPayload = await req.json();

    if (!payload.course_id || !payload.name || !payload.email) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Fetch course details
    const { data: course, error: courseError } = await supabase
      .from("courses")
      .select("title, price, duration")
      .eq("id", payload.course_id)
      .maybeSingle();

    if (courseError || !course) {
      return new Response(
        JSON.stringify({ error: "Course not found" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Insert the registration
    const { error: insertError } = await supabase.from("registrations").insert({
      course_id: payload.course_id,
      course_type: payload.course_type,
      name: payload.name,
      email: payload.email,
      phone: payload.phone || null,
    });

    if (insertError) {
      return new Response(
        JSON.stringify({ error: "Failed to save registration" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Send email notification to the trainer via Resend REST API
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const trainerEmail = Deno.env.get("TRAINER_EMAIL") || "formador@example.com";
    const fromEmail = Deno.env.get("FROM_EMAIL") || "noreply@resend.dev";

    const courseTypeLabel = payload.course_type === "formacao" ? "Formação" : "Vídeo Aula";
    const priceFormatted = `€${Number(course.price).toFixed(2).replace(".", ",")}`;

    const emailSubject = `Nova Inscrição - ${courseTypeLabel}: ${course.title}`;
    const emailHtml = `
      <h2 style="font-family: sans-serif;">Nova inscrição recebida</h2>
      <p style="font-family: sans-serif;"><strong>Tipo:</strong> ${courseTypeLabel}</p>
      <p style="font-family: sans-serif;"><strong>Curso:</strong> ${course.title}</p>
      <p style="font-family: sans-serif;"><strong>Duração:</strong> ${course.duration || "N/A"}</p>
      <p style="font-family: sans-serif;"><strong>Preço:</strong> ${priceFormatted}</p>
      <hr />
      <h3 style="font-family: sans-serif;">Dados do inscrito</h3>
      <p style="font-family: sans-serif;"><strong>Nome:</strong> ${payload.name}</p>
      <p style="font-family: sans-serif;"><strong>Email:</strong> ${payload.email}</p>
      <p style="font-family: sans-serif;"><strong>Telefone:</strong> ${payload.phone || "N/A"}</p>
      <hr />
      <p style="font-family: sans-serif; color: #666;"><em>Esta inscrição foi registada automaticamente através do website.</em></p>
    `;

    if (resendApiKey) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Inscrições <${fromEmail}>`,
          to: trainerEmail,
          subject: emailSubject,
          html: emailHtml,
        }),
      });

      if (!emailResponse.ok) {
        const errText = await emailResponse.text();
        console.error("Email send failed:", errText);
      }
    } else {
      console.warn("RESEND_API_KEY not configured — registration saved but no email sent.");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Registration saved successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
