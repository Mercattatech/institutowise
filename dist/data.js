'use strict';

const nav = [
  ['Início','/'], ['Quem Somos','/quem-somos'], ['Projetos Sociais','/projetos'],
  ['Consultoria para OSCs','/consultoria'], ['Empreendedorismo Social','/empreendedorismo'],
  ['Transparência','/transparencia'], ['Conteúdos','/conteudos'], ['Apoie o Instituto','/doacoes']
];

const pillars = [
  {icon:'building', title:'Gestão e governança', text:'Processos, pessoas e decisões mais bem organizados para fortalecer sua OSC.', path:'/consultoria'},
  {icon:'spark', title:'Empreendedorismo social', text:'Apoio para tirar ideias do papel e desenvolver iniciativas que resolvem problemas reais.', path:'/empreendedorismo'},
  {icon:'heart', title:'Sustentabilidade e captação', text:'Estratégias para diversificar receitas, construir parcerias e sustentar o impacto ao longo do tempo.', path:'/doacoes'},
  {icon:'growth', title:'Inovação e escala', text:'Tecnologia e mensuração para aprimorar a operação e ampliar o alcance das iniciativas.', path:'/consultoria'}
];

const services = ['Diagnóstico organizacional','Planejamento estratégico','Governança e gestão','Desenvolvimento institucional','Captação de recursos','Marketing e comunicação','Tecnologia e automação','Formação de lideranças','Mensuração de impacto','Planejamento de expansão'];
const journey = ['Diagnóstico inicial','Análise de maturidade','Planejamento e priorização','Implantação das melhorias','Acompanhamento e evolução','Escala e mensuração de impacto'];
const stages = ['Novo Lead','Qualificação','Diagnóstico','Proposta','Negociação','Cliente','Acompanhamento'];
const roles = ['Superadministrador','Gestor institucional','Gestor de projetos','Consultor','Financeiro','Marketing/Conteúdo','Leitura e auditoria'];
const paymentStatuses = ['Iniciado','Pendente','Confirmado','Estornado','Cancelado'];
const img = (name) => '/assets/' + name + '.webp';

const seed = {
  pages:[
    {id:'home',title:'Início',slug:'',heading:'Organizações mais fortes. Impacto social maior.',description:'Impulsionamos OSCs e projetos de empreendedorismo social com estratégia, gestão, inovação e soluções para crescer de forma sustentável.',cta:'Quero fortalecer minha OSC',image:img('hero'),status:'Publicado'},
    {id:'about',title:'Quem Somos',slug:'quem-somos',heading:'Propósito que se transforma em impacto.',description:'O Instituto Wise atua no Setor 2.5 para fortalecer organizações, pessoas e iniciativas sociais com estratégia, gestão e inovação.',image:img('about'),status:'Publicado'},
    {id:'projects',title:'Projetos Sociais',slug:'projetos',heading:'Projetos que transformam realidades.',description:'Conheça iniciativas de impacto e encontre caminhos para participar, apoiar ou construir junto.',status:'Publicado'},
    {id:'consult',title:'Consultoria para OSCs',slug:'consultoria',heading:'Sua OSC pode crescer com estratégia, gestão e sustentabilidade.',description:'Conte com o Instituto Wise para identificar oportunidades, superar desafios e estruturar a evolução da sua organização.',image:img('about'),cta:'Solicitar diagnóstico da minha OSC',status:'Publicado'},
    {id:'enterprise',title:'Empreendedorismo Social',slug:'empreendedorismo',heading:'Boas ideias podem mudar uma comunidade.',description:'Apoiamos quem quer criar, testar ou expandir um negócio de impacto social. Vamos entender a sua iniciativa?',image:img('enterprise'),status:'Publicado'},
    {id:'transparency',title:'Transparência',slug:'transparencia',heading:'O impacto merece ser acompanhado.',description:'Um espaço para acompanhar documentos institucionais, resultados de projetos e a aplicação de recursos.',status:'Publicado'},
    {id:'blog',title:'Conteúdos',slug:'conteudos',heading:'Conhecimento para fortalecer o impacto.',description:'Leituras práticas sobre gestão de OSCs, empreendedorismo, captação e inovação no Terceiro Setor.',status:'Publicado'},
    {id:'give',title:'Apoie o Instituto',slug:'doacoes',heading:'Seu apoio pode transformar uma iniciativa em impacto real.',description:'Escolha como você gostaria de contribuir com o Instituto Wise ou com um projeto específico.',status:'Publicado'},
    {id:'contact',title:'Contato',slug:'contato',heading:'Vamos construir algo juntos?',description:'Selecione o assunto e conte um pouco sobre o que você precisa.',status:'Publicado'}
  ],
  projects:[
    {id:'p1',slug:'trilha-oscs-fortes',title:'Trilha OSCs Fortes',category:'Gestão e governança',region:'Sudeste',location:'São Paulo • SP',summary:'Uma trilha para apoiar lideranças sociais na organização da gestão e na construção de um plano de crescimento.',problem:'Lideranças de OSCs precisam conciliar a operação diária com o planejamento de longo prazo.',goals:'Estruturar processos essenciais e construir um plano de desenvolvimento institucional.',audience:'Lideranças, equipes técnicas e conselhos de OSCs.',method:'Diagnóstico de maturidade, oficinas e acompanhamento de planos de ação.',status:'Ativo',image:img('project-1'),imageAlt:'Equipe colaborando em uma oficina',support:true,demo:true},
    {id:'p2',slug:'laboratorio-de-impacto',title:'Laboratório de Impacto',category:'Empreendedorismo social',region:'Brasil',location:'Formato on-line',summary:'Um espaço para testar ideias, validar soluções e estruturar iniciativas de empreendedorismo social.',problem:'Iniciativas em estágio inicial precisam de método para testar soluções com o público que desejam alcançar.',goals:'Validar problemas, prototipar soluções e definir indicadores iniciais.',audience:'Empreendedores sociais e equipes de projetos em fase inicial.',method:'Encontros de aprendizagem, mentoria e experimentos de validação.',status:'Ativo',image:img('project-2'),imageAlt:'Grupo reunido ao redor de uma mesa de trabalho',support:true,demo:true},
    {id:'p3',slug:'rede-que-mobiliza',title:'Rede que Mobiliza',category:'Captação e sustentabilidade',region:'Sudeste',location:'Bauru • SP',summary:'Uma proposta para aproximar organizações, empresas e voluntários interessados em colaborar com causas sociais.',problem:'A falta de redes e recursos pode limitar o alcance de iniciativas locais.',goals:'Conectar parceiros a oportunidades de contribuição e estimular a mobilização local.',audience:'OSCs, parceiros institucionais e voluntários.',method:'Mapeamento de oportunidades, encontros e articulação de parcerias.',status:'Concluído',image:img('project-3'),imageAlt:'Voluntários organizando materiais em caixas',support:false,demo:true}
  ],
  articles:[
    {id:'a1',slug:'primeiro-diagnostico-da-osc',title:'Como fazer o primeiro diagnóstico da sua OSC',subtitle:'Um ponto de partida para entender a maturidade da organização e priorizar melhorias.',category:'Gestão',author:'Instituto Wise',image:img('project-1'),status:'Publicado',body:'Comece reunindo quem conhece a operação de perto. Compare a missão da organização com as atividades que mais consomem tempo e recursos. Anote onde o trabalho flui e onde a equipe depende de improviso.\n\nSepare as observações em quatro frentes: governança, operação, sustentabilidade financeira e impacto. Para cada uma, registre o que já funciona, a evidência disponível e o maior obstáculo.\n\nEscolha até três prioridades para o próximo ciclo. Defina um responsável, uma data de revisão e um sinal observável de progresso para cada uma.'},
    {id:'a2',slug:'captacao-com-planejamento',title:'Captação de recursos começa com planejamento',subtitle:'O que organizar antes de conversar com doadores e parceiros.',category:'Sustentabilidade',author:'Instituto Wise',image:img('project-3'),status:'Publicado',body:'Descreva o problema social, o público atendido e o que uma contribuição ajudaria a viabilizar. Faça uma previsão dos custos da iniciativa e indique como a organização acompanhará sua execução.\n\nMapeie potenciais parceiros pelo vínculo com a causa e pelo tipo de apoio que podem oferecer. Prepare uma proposta objetiva e combine como a prestação de contas será feita.'},
    {id:'a3',slug:'como-validar-ideia-de-impacto',title:'Como validar uma ideia de impacto social',subtitle:'Converse com a comunidade, teste hipóteses e comece em pequena escala.',category:'Empreendedorismo',author:'Instituto Wise',image:img('project-2'),status:'Publicado',body:'Converse primeiro com as pessoas que convivem com o problema. Pergunte como lidam com ele hoje e o que já tentaram. Use essas respostas para reformular a hipótese inicial.\n\nTeste a menor versão da solução que permita aprender algo concreto. Defina o que observar e em que momento vai decidir se ajusta, continua ou encerra o teste.'}
  ],
  indicators:[
    {id:'i1',title:'OSCs apoiadas',value:'',icon:'building'},
    {id:'i2',title:'Projetos desenvolvidos',value:'',icon:'layers'},
    {id:'i3',title:'Pessoas impactadas',value:'',icon:'users'},
    {id:'i4',title:'Recursos mobilizados',value:'',icon:'growth'}
  ],
  campaigns:[], donations:[], donors:[], leads:[], appointments:[], partners:[], documents:[], redirects:[],
  users:[{id:'u1',title:'Perfil de demonstração',role:'Superadministrador',status:'Ativo'}],
  audit:[], versions:{},
  settings:{amounts:'25, 50, 100, 250',instagram:'https://www.instagram.com/instituto_wise/',email:'',whatsapp:'',nav:nav.map(x=>x.join('|')).join('\n')},
  integrations:['n8n','Make','ClickUp','WhatsApp Business','CRM externo','Google Analytics 4','Google Tag Manager','Meta Pixel','Google Search Console','Gateway de pagamento','E-mail','Agendamento'].map((title,n)=>({id:'x'+n,title,status:'Não conectado',endpoint:'',note:''}))
};

const storageKey = 'instituto-wise-prototipo-v1';
function loadData() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return stored ? {...structuredClone(seed), ...stored} : structuredClone(seed);
  } catch { return structuredClone(seed); }
}
let db = loadData();
function saveData() {
  try { localStorage.setItem(storageKey, JSON.stringify(db)); }
  catch { notify('O navegador não permitiu guardar os dados deste teste.'); }
}
function id() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
}
function dateLabel(value) {
  if (!value) return '—';
  const date = new Date(value.length === 10 ? value + 'T12:00:00' : value);
  return Number.isNaN(+date) ? '—' : date.toLocaleDateString('pt-BR');
}
function money(value) { return (Number(value)||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
function slug(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function addLog(text) {
  db.audit.unshift({id:id(),title:text,date:new Date().toISOString()});
}
