/*
# Create courses and registrations tables

1. New Tables
- `courses`: Stores the trainer's course offerings. Each course has a type — 'formacao' (live training) or 'video_aula' (video lessons).
  - id (uuid, PK)
  - title (text, not null)
  - description (text, not null)
  - type (text, not null) — 'formacao' | 'video_aula'
  - price (numeric, not null) — registration price in EUR
  - duration (text) — e.g. "40 horas", "5 videos"
  - image_url (text) — cover image URL
  - featured (boolean, default false) — shown on landing page
  - created_at (timestamptz)
- `registrations`: Stores user registrations for courses.
  - id (uuid, PK)
  - course_id (uuid, FK to courses)
  - course_type (text, not null) — 'formacao' | 'video_aula' (denormalized for easy querying)
  - name (text, not null)
  - email (text, not null)
  - phone (text)
  - created_at (timestamptz)

2. Seed Data
- 3 Formação courses and 3 Video Aula courses with realistic titles and descriptions.

3. Security
- Enable RLS on both tables.
- courses: GRANT SELECT to anon + authenticated (public read, no writes from frontend).
- registrations: GRANT INSERT to anon + authenticated (public can register), GRANT SELECT to service_role (trainer reads via edge function).
- courses policies: SELECT only, public.
- registrations policies: INSERT only, public (anyone can register). No SELECT/UPDATE/DELETE for anon (trainer manages data via dashboard/edge function with service_role).
*/

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  type text NOT NULL CHECK (type IN ('formacao', 'video_aula')),
  price numeric(10,2) NOT NULL DEFAULT 0,
  duration text,
  image_url text,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  course_type text NOT NULL CHECK (course_type IN ('formacao', 'video_aula')),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON courses TO anon, authenticated;

GRANT INSERT ON registrations TO anon, authenticated;
GRANT SELECT ON registrations TO service_role;

DROP POLICY IF EXISTS "public_read_courses" ON courses;
CREATE POLICY "public_read_courses"
ON courses FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_registrations" ON registrations;
CREATE POLICY "public_insert_registrations"
ON registrations FOR INSERT
TO anon, authenticated WITH CHECK (true);

-- Seed: Formação courses
INSERT INTO courses (title, description, type, price, duration, image_url, featured) VALUES
('Gestão de Equipas de Alto Desempenho', 'Formação prática em liderança, motivação e gestão de equipas. Aprenda a construir equipas coesas, motivadas e orientadas para resultados.', 'formacao', 350.00, '40 horas - 8 sessões', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg', true),
('Comunicação Eficaz e Apresentações Profissionais', 'Desenvolva as suas competências de comunicação e oratória. Aprenda a estruturar apresentações impactantes e a comunicar com confiança em qualquer contexto.', 'formacao', 280.00, '25 horas - 5 sessões', 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg', true),
('Inteligência Emocional no Trabalho', 'Formação certificada em inteligência emocional aplicada ao contexto profissional. Gerir stress, resolver conflitos e melhorar relacionamentos no trabalho.', 'formacao', 320.00, '30 horas - 6 sessões', 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg', false)
ON CONFLICT DO NOTHING;

-- Seed: Video Aula courses
INSERT INTO courses (title, description, type, price, duration, image_url, featured) VALUES
('Excel Avançado - Do Básico ao Profissional', 'Curso completo de Excel em vídeo-aula. Fórmulas avançadas, tabelas dinâmicas, macros e dashboards. Aprenda no seu ritmo com mais de 50 vídeos práticos.', 'video_aula', 120.00, '50 vídeos - 12 horas', 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg', true),
('Power BI para Análise de Dados', 'Aprenda a criar dashboards interativos e relatórios profissionais com Power BI. Desde a importação de dados até à publicação de relatórios partilhados.', 'video_aula', 95.00, '35 vídeos - 8 horas', 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg', true),
('Marketing Digital Essencial', 'Curso em vídeo-aula sobre fundamentos de marketing digital: SEO, redes sociais, email marketing e publicidade online. Tudo o que precisa para começar.', 'video_aula', 85.00, '40 vídeos - 10 horas', 'https://images.pexels.com/photos/261350/pexels-photo-261350.jpeg', false)
ON CONFLICT DO NOTHING;