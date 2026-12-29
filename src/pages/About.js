import React from 'react';
import photo from '../assets/images/Bannersobre.jpeg';

// Conteúdo baseado no currículo (public/Curriculo Willian Meireles.pdf).
const skills = [
  'Python', 'FastAPI', 'Django', 'APIs REST', 'Microsserviços', 'LLMs (OpenAI / Anthropic)', 'RAG',
  'Agentes de IA', 'Prompt Engineering', 'LangChain', 'MCP', 'Tool calling', 'Bancos de dados vetoriais',
  'Avaliação de modelos', 'n8n', 'SQL / NoSQL', 'Docker', 'CI/CD', 'Git',
  'Cloud (estudos e projetos pessoais)',
];

const experiences = [
  {
    title: 'Backend Engineer Pleno | Applied AI Engineer',
    place: 'Nexor',
    period: 'maio de 2026 – atual · remoto',
    description: 'Infraestrutura do Project Nexor, voltado à otimização de bases de código para aplicações com LLMs e RAG em produção: ingestão, processamento e recuperação semântica de informações.',
  },
  {
    title: 'Founder / Software Engineer | Applied AI Engineer',
    place: 'MigraFlow',
    period: 'abril de 2024 – atual · Sorocaba, SP',
    description: 'Plataforma SaaS que automatiza com IA o mapeamento e a migração de schemas de bancos de dados, com Python, FastAPI, Django, pipelines de RAG e fluxos em n8n.',
  },
  {
    title: 'Líder Técnico',
    place: 'Comunidade Frontend Fusion',
    period: 'maio de 2025 – outubro de 2026',
    description: 'Liderança técnica de uma equipe de desenvolvimento, com mentoria e uma rotina estruturada de Pull Requests e code reviews.',
  },
  {
    title: 'Analista de Ativos de TI / Analista de Suporte de TI',
    place: 'Stefanini Brasil',
    period: 'março de 2025 – outubro de 2026 · Sorocaba, SP',
    description: 'Suporte a mais de 500 usuários e criação de uma base de conhecimento que reduziu em 20% a recorrência de chamados.',
  },
  {
    title: 'Analista de Suporte de TI',
    place: 'Bunge',
    period: 'janeiro – fevereiro de 2025 · Santos, SP',
    description: 'Padronização de imagens de sistemas e automação do provisionamento de estações, reduzindo em 30% o tempo de configuração.',
  },
  {
    title: 'Analista de Suporte de TI | Gestão de Acessos',
    place: 'Claro Brasil',
    period: 'março de 2022 – abril de 2024 · São Paulo',
    description: 'Gestão de acessos N1 e N2 em sistemas críticos (IDM, Active Directory, SAP e CRM), com SLAs acima de 95%.',
  },
  {
    title: 'Assistente Administrativo',
    place: 'Sitel Group',
    period: 'março de 2021 – março de 2022',
    description: 'Páginas e conteúdos digitais responsivos com HTML, CSS, JavaScript e Bootstrap.',
  },
];

const education = [
  { title: 'Pós-graduação em Engenharia de Software', place: 'Anhanguera', period: '2024 – 2025' },
  { title: 'Análise e Desenvolvimento de Sistemas', place: 'Uninove', period: '2019 – 2022' },
  { title: 'Inglês GB1 + GB2', place: 'Cultura Inglesa', period: '2025 – 2026' },
];

const certifications = [
  'Agentic AI: Build Your First Agentic AI System',
  'Liderança com Inovação: Estratégias para Manter sua Equipe na Vanguarda da IA',
  'Aprenda Flutter e Desenvolva Apps para Android e iOS',
  'Introdução ao JavaScript',
];

const Timeline = ({ title, items }) => (
  <section>
    <h2>{title}</h2>
    {items.map((i) => (
      <article className="entry" key={`${i.title}-${i.place}`}>
        <h3>{i.title}</h3>
        <p className="muted">{i.place} · {i.period}</p>
        {i.description && <p>{i.description}</p>}
      </article>
    ))}
  </section>
);

const About = () => (
  <div className="post">
    <h1>Sobre mim</h1>
    <img className="photo" src={photo} alt="Willian Meireles" />
    <div className="prose">
      <p>
        Sou Engenheiro de Software Backend e Applied AI Engineer, com foco em Python (FastAPI e Django),
        APIs REST, microsserviços e soluções com IA generativa.
      </p>
      <p>
        Atuo na Nexor e sou fundador do MigraFlow, onde construo fluxos de RAG, agentes de IA, integrações
        com LLMs da OpenAI e da Anthropic e automações com n8n.
      </p>
    </div>
    <p><a href={`${process.env.PUBLIC_URL}/Curriculo Willian Meireles.pdf`} target="_blank" rel="noopener noreferrer">Baixar currículo (PDF)</a></p>

    <h2>Competências</h2>
    <div className="tags large">{skills.map((s) => <span className="tag" key={s}>{s}</span>)}</div>

    <Timeline title="Experiência" items={experiences} />
    <Timeline title="Formação" items={education} />

    <h2>Certificações</h2>
    <ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul>

    <h2>Idiomas</h2>
    <p>Português (nativo) · Inglês (básico)</p>
  </div>
);

export default About;
