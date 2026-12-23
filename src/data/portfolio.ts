import orcamentoImg from '../assets/images/project_orcamento_canvas_1798029768089.jpg';
import automateImg from '../assets/images/project_automate_flow_1798029769829.jpg';
import sharepointImg from '../assets/images/project_sharepoint_data_1798029769994.jpg';
import salesforceImg from '../assets/images/project_salesforce_crm_1798029769931.jpg';

export const PROFILE = {
  name: 'Fernando Silva',
  monogram: 'FS',
  role: 'Power Platform & Salesforce',
  portraitUrl: './assets/portrait.jpg',
  signatureUrl: './assets/signature.png',
  githubUrl: 'https://github.com/fernando-powerdev',
  githubLabel: 'github.com/fernando-powerdev',
  linkedinUrl: 'https://www.linkedin.com/in/l-fernandosilva/',
  linkedinLabel: 'linkedin.com/in/l-fernandosilva',
  trailheadUrl: 'https://www.salesforce.com/trailblazer/h89skdgcgaairdthne',
  trailheadLabel: 'salesforce.com/trailblazer/h89skdgcgaairdthne',
  // Substitua pelo seu e-mail profissional real antes de publicar
  email: 'contato@fernando-powerdev.exemplo.com',
};

export type ToolFilter = 'todos' | 'power-apps' | 'power-automate' | 'sharepoint' | 'salesforce';

export const FILTER_OPTIONS: { id: ToolFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'power-apps', label: 'Power Apps' },
  { id: 'power-automate', label: 'Automate' },
  { id: 'sharepoint', label: 'SharePoint' },
  { id: 'salesforce', label: 'Salesforce' },
];

export interface CaseEntry {
  id: string;
  code: string;
  category: string;
  status: string;
  title: string;
  summary: string;
  tools: string[];
  toolKeys?: Exclude<ToolFilter, 'todos'>[];
  image?: string;
  imageAlt?: string;
  problem: string;
  solution: string;
  practices: string[];
  nextStep: string;
  repoUrl: string;
  repoLabel: string;
  accent?: 'lime' | 'sky' | 'teal';
}

export const PROJECTS: CaseEntry[] = [
  {
    id: 'orcamento',
    code: '01',
    category: 'Projeto · Disruptivos',
    status: 'Em desenvolvimento',
    title: 'App de Orçamento Inteligente',
    summary:
      'Interface Canvas no Power Apps conectada a listas do SharePoint dentro da trilha fundamental Disruptivos.',
    tools: ['Power Apps', 'SharePoint', 'Power Fx'],
    toolKeys: ['power-apps', 'sharepoint'],
    image: orcamentoImg,
    imageAlt: 'Tablet escuro exibindo painel minimalista de orçamento com barras em verde-lima',
    problem:
      'Centralizar lançamentos e acompanhamentos de orçamento sem depender de planilhas soltas e versões duplicadas.',
    solution:
      'Aplicativo Canvas com formulários guiados, validações simples em Power Fx e gravação direta em listas do SharePoint.',
    practices: [
      'Modelagem de telas responsivas e navegação clara entre formulário e consulta.',
      'Regras básicas com Filter, LookUp, Patch e validações de campos obrigatórios.',
      'Integração direta com colunas tipadas no SharePoint Lists.',
    ],
    nextStep: 'Adicionar visão consolidada por período e revisão de usabilidade em telas menores.',
    repoUrl: PROFILE.githubUrl,
    repoLabel: 'Ver no GitHub',
    accent: 'lime',
  },
  {
    id: 'aprovacao',
    code: '02',
    category: 'Projeto · Fluxos',
    status: 'Em estudo',
    title: 'Fluxo de Aprovação e Alertas',
    summary:
      'Prática no Power Automate com gatilho em lista, etapa de aprovação formal e atualização automática de status.',
    tools: ['Power Automate', 'SharePoint'],
    toolKeys: ['power-automate', 'sharepoint'],
    image: automateImg,
    imageAlt: 'Nós metálicos escuros conectados por fibras ópticas verde-lima representando automação',
    problem:
      'Evitar que solicitações fiquem paradas em e-mails ou mensagens avulsas sem histórico de decisão.',
    solution:
      'Fluxo automatizado disparado na criação de itens no SharePoint, com envio de aprovação e retorno automático do status.',
    practices: [
      'Gatilhos condicionais em listas do SharePoint para evitar execuções desnecessárias.',
      'Etapas de aprovação com registro de responsável e observações.',
      'Tratamento básico de exceções e notificações claras para quem solicitou.',
    ],
    nextStep: 'Incluir lembrete automático para aprovações pendentes após prazo definido.',
    repoUrl: PROFILE.githubUrl,
    repoLabel: 'Ver no GitHub',
    accent: 'lime',
  },
  {
    id: 'sharepoint',
    code: '03',
    category: 'Projeto · Dados',
    status: 'Em estudo',
    title: 'Base Estruturada no SharePoint',
    summary:
      'Modelagem limpa de listas, colunas e tipos de dados para sustentar aplicativos Canvas com previsibilidade.',
    tools: ['SharePoint', 'Power Apps', 'Power Fx'],
    toolKeys: ['sharepoint', 'power-apps'],
    image: sharepointImg,
    imageAlt: 'Camadas modulares de vidro fumê e titânio iluminadas em verde-água e verde-lima',
    problem:
      'Evitar retrabalho no aplicativo causado por colunas mal tipadas, campos duplicados e ausência de padrão.',
    solution:
      'Organização prévia de listas relacionadas, nomenclatura consistente e modos de exibição pensados para operação.',
    practices: [
      'Escolha correta entre escolha, número, data, texto e colunas de consulta.',
      'Boas práticas para delegação e desempenho em filtros no Power Apps.',
      'Separação entre visão operacional e colunas técnicas de controle.',
    ],
    nextStep: 'Documentar o dicionário de dados junto aos exemplos de estudo no repositório.',
    repoUrl: PROFILE.githubUrl,
    repoLabel: 'Ver no GitHub',
    accent: 'teal',
  },
  {
    id: 'salesforce',
    code: '04',
    category: 'Projeto · CRM',
    status: 'Em estudo',
    title: 'Estudos em Salesforce (CRM e Flow)',
    summary:
      'Trilhas práticas no Trailhead explorando objetos padrão e customizados, regras de validação e automação com Flow.',
    tools: ['Salesforce', 'Flow', 'Trailhead'],
    toolKeys: ['salesforce'],
    image: salesforceImg,
    imageAlt: 'Anéis de fibra de carbono entrelaçados com arcos de vidro azul-celeste e verde-lima',
    problem:
      'Compreender na prática como dados de clientes, relacionamentos e regras de negócio funcionam em um CRM de mercado.',
    solution:
      'Hands-on no Trailhead combinando modelagem de objetos customizados, permissões e fluxos no Salesforce Flow.',
    practices: [
      'Objetos padrão e customizados, campos de fórmula e relacionamentos.',
      'Regras de validação e controle de acesso por perfil e conjuntos de permissão.',
      'Record-Triggered Flows para automatizar atualizações sem código.',
    ],
    nextStep: 'Publicar o primeiro projeto prático de ponta a ponta com Flow e relatórios no Trailhead.',
    repoUrl: PROFILE.trailheadUrl,
    repoLabel: 'Ver no Trailhead',
    accent: 'sky',
  },
];

export const TIMELINE = [
  {
    period: 'Em andamento',
    title: 'Formação Disruptivos',
    detail: 'Base prática em Power Platform e construção de apps.',
  },
  {
    period: 'Foco diário',
    title: 'Power Apps + SharePoint',
    detail: 'Interfaces Canvas, Power Fx e listas bem estruturadas.',
  },
  {
    period: 'Automação',
    title: 'Power Automate',
    detail: 'Aprovações, alertas e atualização automática de dados.',
  },
  {
    period: 'Ecossistema CRM',
    title: 'Salesforce Trailhead',
    detail: 'Objetos, regras de validação e automação com Flow.',
  },
];

export const LAB_ENTRIES: CaseEntry[] = [
  {
    id: 'notas',
    code: '01',
    category: 'Diário · Markdown',
    status: 'Em rotina',
    title: 'Anotações de estudo',
    summary:
      'Registros diretos de dúvidas, erros encontrados na prática e soluções que realmente funcionaram na trilha Disruptivos.',
    tools: ['Markdown', 'Disruptivos'],
    problem:
      'Perder contexto de soluções simples descobertas durante os exercícios semanais.',
    solution:
      'Caderno em Markdown organizado por tema, erro observado e receita rápida de correção.',
    practices: [
      'Registro objetivo do problema antes de anotar a solução.',
      'Links cruzados entre Power Apps, SharePoint e Power Automate.',
      'Revisão semanal dos tópicos que mais geraram dúvidas.',
    ],
    nextStep: 'Publicar seleções de notas limpas e reutilizáveis no GitHub.',
    repoUrl: PROFILE.githubUrl,
    repoLabel: 'Ver no GitHub',
  },
  {
    id: 'cubo',
    code: '02',
    category: 'Organização · YAML',
    status: 'Em estudo',
    title: 'Cubo OLAP (MD + YAML)',
    summary:
      'Estrutura semântica em texto puro organizando dimensões e conceitos de Power Fx para revisão rápida.',
    tools: ['Markdown', 'YAML', 'Power Fx'],
    problem:
      'Achar rapidamente conexões entre funções, cenários de uso e fontes de dados sem procurar em dezenas de arquivos.',
    solution:
      'Taxonomia enxuta combinando metadados YAML e explicações curtas em Markdown.',
    practices: [
      'Classificação por ferramenta, nível de dificuldade e caso de uso.',
      'Padrão legível tanto para humanos quanto para automações futuras.',
      'Separação entre conceito, sintaxe e armadilhas comuns.',
    ],
    nextStep: 'Expandir as fichas de Power Fx e adicionar blocos equivalentes de Salesforce.',
    repoUrl: PROFILE.githubUrl,
    repoLabel: 'Ver no GitHub',
  },
  {
    id: 'formulas',
    code: '03',
    category: 'Sandbox · Prática',
    status: 'Em prática',
    title: 'Testes de fórmula',
    summary:
      'Laboratório de expressões essenciais no Power Fx — Filter, LookUp, Patch, If e validações de formulário.',
    tools: ['Power Fx', 'Power Apps'],
    problem:
      'Testar lógica nova diretamente dentro de um aplicativo principal costuma quebrar telas funcionando.',
    solution:
      'Tela isolada de sandbox para experimentar sintaxe, variáveis e combinações de filtros com segurança.',
    practices: [
      'Comparação de resultados entre Filter, Search e LookUp.',
      'Uso limpo de Patch com feedback visual de sucesso ou erro.',
      'Validações legíveis para impedir envio de campos vazios.',
    ],
    nextStep: 'Catalogar snippets comentados com exemplos reais de orçamento.',
    repoUrl: PROFILE.githubUrl,
    repoLabel: 'Ver no GitHub',
  },
  {
    id: 'certificacoes',
    code: '04',
    category: 'Exames · Trilhas',
    status: 'Em andamento',
    title: 'Trilha e certificações',
    summary:
      'Preparação em andamento para PL-900 (Power Platform Fundamentals) e trilhas práticas de Salesforce no Trailhead.',
    tools: ['PL-900', 'Salesforce Trailhead'],
    problem:
      'Conciliar teoria de exame com prática real sem transformar o estudo em memorização vazia.',
    solution:
      'Estudo guiado por módulos práticos: cada tema estudado vira um pequeno protótipo ou registro no diário.',
    practices: [
      'Fundamentos da Microsoft Power Platform (PL-900) em andamento.',
      'Hands-on contínuo em CRM, objetos e Flow no Salesforce Trailhead.',
      'Simulados e revisões semanais focadas nos pontos mais fracos.',
    ],
    nextStep: 'Concluir o próximo superbadge no Trailhead e agendar a revisão final da PL-900.',
    repoUrl: PROFILE.trailheadUrl,
    repoLabel: 'Abrir Trailhead',
  },
];

export const MARQUEE_ITEMS = [
  'Power Apps',
  'Power Automate',
  'SharePoint',
  'Salesforce',
  'Power Fx',
  'Flow',
];
