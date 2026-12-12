export type CourseType = 'formacao' | 'video_aula';

export interface Course {
  id: string;
  title: string;
  description: string;
  type: CourseType;
  price: number;
  duration: string | null;
  image_url: string | null;
  featured: boolean;
}

export const courses: Course[] = [
  {
    id: 'gestao-equipas-alto-desempenho',
    title: 'Gestão de Equipas de Alto Desempenho',
    description:
      'Formação prática em liderança, motivação e gestão de equipas. Aprenda a construir equipas coesas, motivadas e orientadas para resultados.',
    type: 'formacao',
    price: 350,
    duration: '40 horas - 8 sessões',
    image_url: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
    featured: true,
  },
  {
    id: 'comunicacao-eficaz-apresentacoes',
    title: 'Comunicação Eficaz e Apresentações Profissionais',
    description:
      'Desenvolva as suas competências de comunicação e oratória. Aprenda a estruturar apresentações impactantes e a comunicar com confiança em qualquer contexto.',
    type: 'formacao',
    price: 280,
    duration: '25 horas - 5 sessões',
    image_url: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg',
    featured: true,
  },
  {
    id: 'inteligencia-emocional-trabalho',
    title: 'Inteligência Emocional no Trabalho',
    description:
      'Formação certificada em inteligência emocional aplicada ao contexto profissional. Gerir stress, resolver conflitos e melhorar relacionamentos no trabalho.',
    type: 'formacao',
    price: 320,
    duration: '30 horas - 6 sessões',
    image_url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    featured: false,
  },
  {
    id: 'excel-avancado',
    title: 'Excel Avançado - Do Básico ao Profissional',
    description:
      'Curso completo de Excel em vídeo-aula. Fórmulas avançadas, tabelas dinâmicas, macros e dashboards. Aprenda no seu ritmo com mais de 50 vídeos práticos.',
    type: 'video_aula',
    price: 120,
    duration: '50 vídeos - 12 horas',
    image_url: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
    featured: true,
  },
  {
    id: 'power-bi-analise-dados',
    title: 'Power BI para Análise de Dados',
    description:
      'Aprenda a criar dashboards interativos e relatórios profissionais com Power BI. Desde a importação de dados até à publicação de relatórios partilhados.',
    type: 'video_aula',
    price: 95,
    duration: '35 vídeos - 8 horas',
    image_url: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
    featured: true,
  },
  {
    id: 'marketing-digital-essencial',
    title: 'Marketing Digital Essencial',
    description:
      'Curso em vídeo-aula sobre fundamentos de marketing digital: SEO, redes sociais, email marketing e publicidade online. Tudo o que precisa para começar.',
    type: 'video_aula',
    price: 85,
    duration: '40 vídeos - 10 horas',
    image_url: 'https://images.pexels.com/photos/261350/pexels-photo-261350.jpeg',
    featured: false,
  },
];

export function getCourseById(id: string): Course | undefined {
  return courses.find(c => c.id === id);
}

export function getCoursesByType(type: CourseType): Course[] {
  return courses.filter(c => c.type === type);
}
