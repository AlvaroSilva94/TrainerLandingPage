interface RegistrationPayload {
  course_id: string;
  course_type: "formacao" | "video_aula";
  course_title: string;
  course_price: number;
  course_duration: string | null;
  name: string;
  email: string;
  phone?: string;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const payload: RegistrationPayload = await req.json();

    if (!payload.name || !payload.email || !payload.course_title) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const trainerEmail = Deno.env.get("TRAINER_EMAIL") || "formador@example.com";
    const fromEmail = Deno.env.get("FROM_EMAIL") || "noreply@resend.dev";

    const courseTypeLabel = payload.course_type === "formacao" ? "Formação" : "Vídeo Aula";
    const priceFormatted = `€${Number(payload.course_price).toFixed(2).replace(".", ",")}`;

    const emailSubject = `Nova Inscrição - ${courseTypeLabel}: ${payload.course_title}`;
    const emailHtml = `
      <h2 style="font-family: sans-serif;">Nova inscrição recebida</h2>
      <p style="font-family: sans-serif;"><strong>Tipo:</strong> ${escapeHtml(courseTypeLabel)}</p>
      <p style="font-family: sans-serif;"><strong>Curso:</strong> ${escapeHtml(payload.course_title)}</p>
      <p style="font-family: sans-serif;"><strong>Duração:</strong> ${escapeHtml(payload.course_duration || "N/A")}</p>
      <p style="font-family: sans-serif;"><strong>Preço:</strong> ${escapeHtml(priceFormatted)}</p>
      <hr />
      <h3 style="font-family: sans-serif;">Dados do inscrito</h3>
      <p style="font-family: sans-serif;"><strong>Nome:</strong> ${escapeHtml(payload.name)}</p>
      <p style="font-family: sans-serif;"><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p style="font-family: sans-serif;"><strong>Telefone:</strong> ${escapeHtml(payload.phone || "N/A")}</p>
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
      console.warn("RESEND_API_KEY not configured — no email sent.");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Registration sent successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
