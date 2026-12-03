'use strict';

const icons = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>', out:'<path d="M7 17 17 7M7 7h10v10"/>', right:'<path d="m9 18 6-6-6-6"/>', left:'<path d="m15 18-6-6 6-6"/>',
  building:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-3h4v3"/>',
  spark:'<path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z"/>',
  heart:'<path d="M20.8 5.9a5.3 5.3 0 0 0-7.5 0L12 7.2l-1.3-1.3a5.3 5.3 0 0 0-7.5 7.5L12 22l8.8-8.6a5.3 5.3 0 0 0 0-7.5Z"/>',
  growth:'<path d="m3 17 6-6 4 4 7-8m-6 0h6v6"/>', layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m4 9v-2a4 4 0 0 0-3-4"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  check:'<path d="m5 12 4 4L19 6"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  file:'<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 13h6m-6 4h6"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4m-4 4v2"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', share:'<path d="M12 15V3m-4 4 4-4 4 4M6 11H4v10h16V11h-2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>', link:'<path d="m10 14 4-4m-7 6-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m4 6a3 3 0 0 0 4 0l4-4a3 3 0 0 0-4-4l-1 1"/>',
  bell:'<path d="M6 10a6 6 0 0 1 12 0v4l2 3H4l2-3v-4Zm4 10h4"/>', download:'<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (icons[name]||icons.info) + '</svg>';
}
function esc(value='') {
  return String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function href(value, fallback='#') {
  if (typeof value !== 'string') return fallback;
  if (/^\/(?![\/\\])/.test(value) && !/[\\\r\n]/.test(value)) return value;
  try { const u = new URL(value); return u.protocol === 'https:' ? u.href : fallback; } catch { return fallback; }
}
function pic(value, alt='', options='') { return '<img src="'+esc(href(value,img('about')))+'" alt="'+esc(alt)+'" '+options+'>'; }
function btn(label,path,style='primary',symbol='') {
  return '<a class="btn btn-'+style+'" href="'+esc(href(path))+'">'+esc(label)+(symbol ? icon(symbol):'')+'</a>';
}
function link(label,path,symbol='arrow') {return '<a class="link" href="'+esc(href(path))+'">'+esc(label)+icon(symbol)+'</a>';}
function tile(symbol) {return '<span class="tile-icon">'+icon(symbol)+'</span>';}
function eye(label) {return '<span class="eyebrow">'+esc(label)+'</span>';}
function notice(message,tone='') {return '<div class="notice '+tone+'">'+icon(tone==='success'?'check':'info')+'<span>'+esc(message)+'</span></div>';}
function empty(title,text,symbol='layers') {return '<div class="empty">'+icon(symbol)+'<h3>'+esc(title)+'</h3><p>'+esc(text)+'</p></div>';}
function tag(text) {
  const tone = ['Ativo','Publicado','Confirmado','Aprovado','Concluído'].includes(text) ? 'green' : ['Pendente','Rascunho','Em revisão','Agendado'].includes(text) ? 'yellow' : ['Cancelado','Estornado','Arquivado'].includes(text) ? 'red' : '';
  return '<span class="chip '+tone+'">'+esc(text||'—')+'</span>';
}
function paragraphs(value) {return String(value||'').split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('');}
function brand() {return '<a class="brand" href="/" aria-label="Instituto Wise, página inicial">'+pic(img('logo'),'')+'<span class="brand-text">Instituto <b>Wise</b></span></a>';}
function availableNav() {
  const custom = String(db.settings.nav||'').split('\n').map(line=>line.split('|').map(t=>t.trim())).filter(([label,path])=>label&&href(path,''));
  return custom.length ? custom : nav;
}
function header(path) {
  const links = availableNav().map(([name,url])=>'<a href="'+esc(href(url))+'"'+(path===url?' aria-current="page"':'')+'>'+esc(name)+'</a>').join('');
  return '<div class="topbar"><div class="wrap"><span><i class="status-dot"></i> SETOR 2.5 <b>·</b> IMPACTO SOCIAL</span></div></div><header class="header"><div class="wrap header-row">'+brand()+'<nav class="navigation" id="navigation" aria-label="Principal">'+links+'</nav><div class="header-ctas">'+btn('Solicitar Diagnóstico','/diagnostico','outline')+btn('Fazer Doação','/doacoes','primary','heart')+'</div><button class="btn btn-outline mobile-menu" id="menu-button" aria-controls="navigation" aria-expanded="false" aria-label="Abrir navegação">'+icon('menu')+'</button></div></header>';
}
function footer() {
  const social = href(db.settings.instagram,'');
  return '<footer class="footer"><div class="wrap"><div class="footer-grid"><div>'+brand()+'<p>Transformamos propósito em impacto. E impacto em resultados sustentáveis.</p></div><div><h3>Instituto</h3><ul><li><a href="/quem-somos">Quem somos</a></li><li><a href="/projetos">Projetos sociais</a></li><li><a href="/transparencia">Transparência</a></li><li><a href="/conteudos">Conteúdos</a></li></ul></div><div><h3>Participe</h3><ul><li><a href="/diagnostico">Solicitar diagnóstico</a></li><li><a href="/doacoes">Fazer doação</a></li><li><a href="/contato?assunto=Voluntariado">Seja voluntário</a></li><li><a href="/contato?assunto=Parceria">Seja parceiro</a></li></ul></div><div><h3>Contato</h3><ul><li><a href="/contato">Fale com o Instituto</a></li>'+(social?'<li><a href="'+esc(social)+'" target="_blank" rel="noopener noreferrer">Instagram ↗</a></li>':'')+'<li><a href="/privacidade">Privacidade e dados</a></li></ul></div></div><div class="footer-bottom"><span>© Instituto Wise · Plataforma de demonstração</span><button type="button" data-cookie>Preferências de cookies</button><a href="/creditos">Créditos das imagens</a></div></div></footer>';
}
function sectionHead(label,title,text='',action='') {
  return '<div class="section-head"><div>'+eye(label)+'<h2>'+esc(title)+'</h2>'+(text?'<p>'+esc(text)+'</p>':'')+'</div>'+action+'</div>';
}
function pageHero(title,text='',options={}) {
  const {label='Instituto Wise',parent='',parentLink='/',image='',action=''}=options;
  return '<section class="page-hero"><div class="wrap '+(image?'split':'')+'"><div><div class="crumb"><a href="/">Início</a>'+icon('right')+(parent?'<a href="'+esc(href(parentLink))+'">'+esc(parent)+'</a>'+icon('right'):'')+'<span>'+esc(label)+'</span></div>'+eye(label)+'<h1>'+esc(title)+'</h1>'+(text?'<p class="lead">'+esc(text)+'</p>':'')+(action?'<div class="actions">'+action+'</div>':'')+'</div>'+(image?'<figure>'+pic(image,'Pessoas colaborando em uma atividade de equipe')+'<figcaption class="caption">Imagem ilustrativa</figcaption></figure>':'')+'</div></section>';
}
function ctaPanel(label,title,text,action) {
  return '<section class="section red-panel"><div class="wrap cta-panel"><div>'+eye(label)+'<h2>'+esc(title)+'</h2>'+(text?'<p class="lead" style="margin-top:13px">'+esc(text)+'</p>':'')+'</div>'+action+'</div></section>';
}
function listCheck(items) {return '<ul class="list-check">'+items.map(item=>'<li>'+icon('check')+'<span>'+esc(item)+'</span></li>').join('')+'</ul>';}
function publicProjects() {return db.projects.filter(p=>['Ativo','Concluído'].includes(p.status));}
function activeCampaigns() {
  const publicIds=new Set(publicProjects().map(p=>p.id));
  const today=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Sao_Paulo'});
  return db.campaigns.filter(c=>c.status==='Ativo'&&(!c.projectId||publicIds.has(c.projectId))&&(!c.deadline||c.deadline>=today));
}
function publishedArticles() {return db.articles.filter(a=>a.status==='Publicado'||(a.status==='Agendado'&&a.date&&Date.parse(a.date)<=Date.now()));}
function publicDocuments() {return db.documents.filter(d=>d.status==='Publicado');}
function projectUrl(p) {return '/projetos/'+encodeURIComponent(p.slug);}
function projectCard(p) {
  return '<article class="card project-card"><div class="card-media">'+pic(p.image,p.imageAlt||'Imagem ilustrativa do projeto','loading="lazy"')+(p.demo?'<span class="chip">Projeto demonstrativo</span>':'')+'</div><div class="card-body"><div class="card-meta"><b>'+esc(p.category||'Projeto social')+'</b>'+tag(p.status)+'</div><h3>'+esc(p.title)+'</h3><span class="card-meta">'+icon('pin')+esc(p.location||p.region||'Localidade a informar')+'</span><p>'+esc(p.summary)+'</p><div class="actions">'+link('Conhecer projeto',projectUrl(p))+(p.support?btn('Apoiar','/doacoes?projeto='+encodeURIComponent(p.id),'outline btn-small'):'')+'</div></div></article>';
}
function articleCard(a) {
  return '<article class="card project-card"><div class="card-media">'+pic(a.image,'','loading="lazy"')+'</div><div class="card-body"><span class="chip red">'+esc(a.category||'Artigo')+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.subtitle)+'</p><div class="actions">'+link('Ler artigo','/conteudos/'+encodeURIComponent(a.slug))+'</div></div></article>';
}
function pillarGrid() {
  return '<div class="grid-4">'+pillars.map(p=>'<article class="card pillar">'+tile(p.icon)+'<h3>'+esc(p.title)+'</h3><p>'+esc(p.text)+'</p>'+link('Conhecer soluções',p.path)+'</article>').join('')+'</div>';
}
function impactGrid() {
  return '<section class="impact" aria-label="Indicadores de impacto"><div class="wrap impact-grid">'+db.indicators.map(x=>'<article class="impact-stat">'+tile(x.icon)+'<div><strong>'+esc(x.value||'—')+'</strong><p>'+esc(x.title)+'</p><small>'+esc(x.value?(x.note||'Indicador publicado'):'Aguardando dados verificados')+'</small></div></article>').join('')+'</div></section>';
}
function home(p) {
  const split = p.heading==='Organizações mais fortes. Impacto social maior.';
  return '<section class="hero"><div class="wrap"><div class="hero-copy">'+eye('Instituto Wise · Setor 2.5')+'<h1>'+(split?'Organizações<br> mais fortes.<em>Impacto social<br> maior.</em>':esc(p.heading))+'</h1><p class="lead">'+esc(p.description)+'</p><div class="actions">'+btn(p.cta||'Quero fortalecer minha OSC','/diagnostico','primary','arrow')+btn('Conhecer projetos sociais','/projetos','outline')+'</div></div><figure class="hero-visual">'+pic(p.image,'Equipe discutindo ideias ao redor de uma mesa de trabalho','fetchpriority="high"')+'<div class="hero-tag">'+tile('growth')+'<span>Do propósito ao impacto<small>Gestão · Inovação · Sustentabilidade</small></span></div><figcaption class="image-note">Imagem ilustrativa</figcaption></figure></div></section>'+impactGrid()+
    '<section class="section dark video-showcase" aria-label="Vídeo institucional do Instituto Wise"><div class="wrap">'+sectionHead('Conheça o Instituto Wise','Propósito em movimento.','Veja na prática como fortalecemos OSCs e impulsionamos iniciativas de impacto social.',btn('Solicitar diagnóstico','/diagnostico','primary','arrow'))+'<div class="video-frame"><div class="video-box" style="position:relative;padding-top:56.25%;"><iframe src="https://iframe.mediadelivery.net/embed/602706/5f95a2df-5259-484a-8129-0bcd0ad85cce?autoplay=true&loop=false&muted=true&preload=true&responsive=true" title="Vídeo institucional do Instituto Wise" loading="lazy" style="border:0;position:absolute;top:0;height:100%;width:100%;" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;fullscreen;" allowfullscreen="true"></iframe></div></div></div></section>'+
    '<section class="section"><div class="wrap">'+sectionHead('Como atuamos','Quatro pilares para ampliar o impacto','Trabalhamos com as organizações para que boas iniciativas tenham estrutura, recursos e condições de crescer.')+pillarGrid()+'</div></section>'+
    '<section class="section wash"><div class="wrap">'+sectionHead('Projetos sociais','Do planejamento à ação','Explore propostas de atuação e descubra como apoiar uma causa.',btn('Todos os projetos','/projetos','outline','arrow'))+(publicProjects().length?'<div class="grid-3">'+publicProjects().slice(0,3).map(projectCard).join('')+'</div>':empty('Projetos em preparação','As iniciativas serão exibidas aqui conforme forem publicadas.'))+'</div></section>'+
    '<section class="section dark"><div class="wrap split"><figure>'+pic(img('about'),'Pessoas colaborando em uma atividade de planejamento','loading="lazy"')+'<figcaption class="caption" style="color:#ddd7d3">Imagem ilustrativa</figcaption></figure><div>'+eye('Consultoria para OSCs')+'<h2>Sua organização tem potencial para impactar ainda mais.</h2><p class="lead">Ajudamos sua OSC a estruturar processos, fortalecer sua gestão e construir caminhos para crescer com sustentabilidade.</p>'+listCheck(['Planejamento e governança','Captação de recursos e comunicação','Tecnologia, liderança e mensuração de impacto'])+'<div class="actions">'+btn('Solicitar diagnóstico da minha OSC','/diagnostico','primary','arrow')+'</div></div></div></section>'+
    '<section class="section"><div class="wrap split"><div>'+eye('Empreendedorismo social')+'<h2>Da ideia ao negócio de impacto.</h2><p class="lead">Apoiamos pessoas e iniciativas a testar soluções com a comunidade, estruturar a operação e ampliar o alcance de negócios sociais.</p><div class="actions">'+btn('Inscrever uma iniciativa','/empreendedorismo/inscricao','primary','arrow')+link('Conhecer o programa','/empreendedorismo')+'</div></div><figure>'+pic(img('enterprise'),'Equipe trocando experiências à mesa','loading="lazy"')+'<figcaption class="caption">Imagem ilustrativa</figcaption></figure></div></section>'+
    ctaPanel('Apoie o Instituto','Seu apoio pode transformar uma iniciativa em impacto real.','Conheça as modalidades de doação institucional e apoio a projetos.',btn('Quero fazer a diferença','/doacoes','white','heart'))+
    '<section class="section wash"><div class="wrap split"><div>'+eye('Transparência')+'<h2>Acompanhe o trabalho do Instituto.</h2><p class="lead">Relatórios, documentos públicos e informações sobre a aplicação de recursos.</p><div class="actions">'+btn('Acessar transparência','/transparencia','outline','arrow')+'</div></div><div class="rows">'+['Relatórios e resultados','Documentos institucionais','Aplicação de recursos'].map(t=>'<a class="doc-row" href="/transparencia">'+tile('file')+'<strong>'+t+'</strong>'+icon('arrow')+'</a>').join('')+'</div></div></section>'+
    '<section class="section"><div class="wrap">'+sectionHead('Conteúdos','Conhecimento que fortalece organizações','Artigos e ideias para quem trabalha pelo impacto social.',btn('Todos os conteúdos','/conteudos','outline','arrow'))+'<div class="grid-3">'+publishedArticles().slice(0,3).map(articleCard).join('')+'</div></div></section>';
}
function about(p) {
  return pageHero(p.heading,p.description,{label:p.title,image:p.image,action:btn('Conheça nossos projetos','/projetos','primary','arrow')})+
    '<section class="section"><div class="wrap split"><div>'+eye('Nossa proposta')+'<h2>Transformamos propósito em impacto.</h2></div><div class="text-content"><p>O Instituto Wise conecta estratégia, conhecimento, empreendedorismo e gestão para ajudar organizações a profissionalizar suas operações e construir sustentabilidade financeira.</p><p>Atuamos com OSCs, empreendedores sociais, empresas, doadores e voluntários que desejam somar esforços e ampliar o impacto de iniciativas sociais.</p></div></div></section>'+
    '<section class="section wash"><div class="wrap">'+sectionHead('Nossos pilares','Como apoiamos o Terceiro Setor')+pillarGrid()+'</div></section>'+
    ctaPanel('Próximo passo','Conte sobre sua organização.','Comece pelo formulário de diagnóstico.',btn('Solicitar diagnóstico','/diagnostico','white','arrow'));
}
function listing(p) {
  const items=publicProjects();
  const options=(key)=>[...new Set(items.map(x=>x[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  return pageHero(p.heading,p.description,{label:p.title})+'<section class="section"><div class="wrap">'+sectionHead('Catálogo','Encontre um projeto')+
    '<form class="filters" id="project-filters">'+field('category','Categoria',{options:['Todas',...options('category')]})+field('region','Região',{options:['Todas',...options('region')]})+field('status','Situação',{options:['Todas',...options('status')]})+'</form><div id="project-results" aria-live="polite">'+projectResults(items)+'</div></div></section>';
}
function projectResults(items) {
  return items.length ? '<p class="pagination-note">'+items.length+' '+(items.length===1?'projeto encontrado':'projetos encontrados')+'</p><div class="grid-3">'+items.map(projectCard).join('')+'</div>' : empty('Nenhum projeto encontrado','Ajuste os filtros para ver outras iniciativas.');
}
function campaignBlock(c) {
  const confirmed = db.donations.filter(d=>d.campaignId===c.id&&d.status==='Confirmado');
  const sum=confirmed.reduce((v,d)=>v+Number(d.amount),0);
  const goal=Number(c.goal)||0;
  const percent=goal?Math.round(sum/goal*100):0;
  return '<div class="card padded stack"><span class="chip red">Campanha '+(c.type==='Recorrente'?'recorrente':'pontual')+'</span><h3>'+esc(c.title)+'</h3><p>'+esc(c.description)+'</p><p><strong>'+money(sum)+'</strong> confirmados em simulação'+(goal?' de '+money(goal):'')+'</p>'+
    (goal?'<div class="progress" role="progressbar" aria-valuenow="'+Math.min(100,percent)+'" aria-label="Progresso simulado da meta"><span style="width:'+Math.min(100,percent)+'%"></span></div><small>'+percent+'% da meta</small>':'')+
    '<p class="small">'+confirmed.length+' contribuição(ões) de teste'+(c.deadline?' · Até '+dateLabel(c.deadline):'')+'</p>'+
    btn('Apoiar campanha','/doacoes?campanha='+encodeURIComponent(c.id),'primary','heart')+'</div>';
}
function projectDetail(p) {
  const facts=[['Problema social',p.problem],['Objetivos',p.goals],['Público beneficiado',p.audience],['Metodologia',p.method],['Indicadores de impacto',p.indicators||'Aguardando dados verificados.'],['Parceiros e apoiadores',p.partners||'Informações a publicar.'],['Atualizações',p.updates||'Nenhuma atualização publicada.']];
  const gallery=String(p.gallery||'').split('\n').filter(u=>href(u,''));
  const docs=publicDocuments().filter(d=>d.projectId===p.id);
  const path=projectUrl(p);
  return pageHero(p.title,p.summary,{label:p.category||'Projeto',parent:'Projetos',parentLink:'/projetos',image:p.image,action:p.support?btn('Quero apoiar este projeto','/contato?assunto=Apoiar%20projeto&projeto='+encodeURIComponent(p.id),'primary','heart')+(btn('Fazer doação','/doacoes?projeto='+encodeURIComponent(p.id),'outline')):''})+
    '<section class="section"><div class="wrap detail-grid"><article>'+(p.demo?'<div style="margin-bottom:18px">'+notice('Projeto demonstrativo. Os dados e imagens desta página ilustram como a iniciativa será apresentada no site.')+'</div>':'')+
    facts.map(([t,v])=>'<div class="card padded"><h3>'+t+'</h3><p>'+esc(v||'Informação a publicar.')+'</p></div>').join('')+
    '<div class="card padded"><h3>Galeria</h3><div class="grid-2" style="margin-top:14px">'+(gallery.length?gallery.map(u=>pic(u,'Imagem da galeria','loading="lazy"')).join(''):pic(p.image,p.imageAlt||'Imagem ilustrativa','loading="lazy"'))+'</div>'+(href(p.video,'')?'<p>'+link('Assistir ao vídeo',p.video,'out')+'</p>':'')+'</div><div class="card padded"><h3>Documentos públicos</h3><div class="rows" style="margin-top:14px">'+(docs.length?docs.map(docRow).join(''):'<p>Nenhum documento publicado para este projeto.</p>')+'</div></div></article><aside>'+
    '<div class="card padded stack"><div class="card-meta">'+tag(p.status)+(p.demo?'<span class="chip">Demonstração</span>':'')+'</div><h3>Sobre a iniciativa</h3><p>'+icon('pin')+' '+esc(p.location||p.region||'Localidade a informar')+'</p><button class="btn btn-outline" data-share="'+esc(path)+'">'+icon('share')+' Copiar link</button><a class="link" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(p.title+' '+location.origin+path)+'">Compartilhar no WhatsApp '+icon('out')+'</a></div>'+
    activeCampaigns().filter(c=>c.projectId===p.id).map(campaignBlock).join('')+'</aside></div></section>';
}
function consulting(p) {
  return pageHero(p.heading,p.description,{label:p.title,image:p.image,action:btn(p.cta||'Solicitar diagnóstico','/diagnostico','primary','arrow')})+
    '<section class="section"><div class="wrap">'+sectionHead('Soluções','Apoio para cada etapa da sua OSC','O diagnóstico ajuda a definir quais frentes fazem sentido para a organização agora.')+'<div class="grid-2">'+services.map(s=>'<div class="doc-row"><strong>'+esc(s)+'</strong>'+icon('check')+'</div>').join('')+'</div></div></section>'+
    '<section class="section wash"><div class="wrap">'+sectionHead('Nossa metodologia','Da análise à escala')+'<div class="journey grid-3">'+journey.map(s=>'<article class="card"><h3>'+esc(s)+'</h3></article>').join('')+'</div></div></section>'+
    ctaPanel('Diagnóstico','Vamos entender o momento da sua organização?','Preencha o formulário para indicar suas prioridades.',btn('Iniciar diagnóstico','/diagnostico','white','arrow'));
}
function enterprise(p) {
  return pageHero(p.heading,p.description,{label:p.title,image:p.image,action:btn('Inscrever minha iniciativa','/empreendedorismo/inscricao','primary','arrow')})+
    '<section class="section"><div class="wrap">'+sectionHead('Caminhos de desenvolvimento','Da intenção à prática')+'<div class="grid-3">'+[['Criar','Identifique o problema social e escute as pessoas que convivem com ele.'],['Validar','Teste a solução em pequena escala e observe o que funciona para o público.'],['Expandir','Estruture parcerias, operação e métricas para crescer de forma sustentável.']].map(([t,d])=>'<article class="card pillar">'+tile('spark')+'<h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></div></section>';
}
function docRow(d) {
  return '<article class="doc-row"><div><strong>'+esc(d.title)+'</strong><p>'+esc(d.category||'Documento')+(d.date?' · '+dateLabel(d.date):'')+'</p></div>'+(href(d.url,'')?btn('Abrir',''+d.url,'outline btn-small','out'):'<span class="chip">Arquivo a publicar</span>')+'</article>';
}
function transparency(p) {
  const docs=publicDocuments();
  return pageHero(p.heading,p.description,{label:p.title})+impactGrid()+'<section class="section"><div class="wrap">'+sectionHead('Prestação de contas','Biblioteca pública','Documentos ficam disponíveis após revisão e publicação.')+
    (docs.length?'<div class="rows">'+docs.map(docRow).join('')+'</div>':empty('Documentos em preparação','Relatórios, balanços e documentos institucionais aprovados serão publicados aqui.','file'))+'</div></section>';
}
function blog(p) {
  const articles=publishedArticles();
  return pageHero(p.heading,p.description,{label:p.title})+'<section class="section"><div class="wrap">'+sectionHead('Biblioteca Wise','Artigos e orientações')+
    (articles.length?'<div class="grid-3">'+articles.map(articleCard).join('')+'</div>':empty('Nenhum artigo publicado','Novos conteúdos aparecerão aqui.','file'))+'</div></section>';
}
function article(a) {
  return pageHero(a.title,a.subtitle,{label:a.category||'Artigo',parent:'Conteúdos',parentLink:'/conteudos',image:a.image})+
    '<section class="section"><div class="wrap text-content"><p class="muted small">'+esc(a.author||'Instituto Wise')+(a.date?' · '+dateLabel(a.date):'')+'</p><div class="stack" style="margin-top:18px">'+paragraphs(a.body)+'</div><div class="actions">'+link('Voltar aos conteúdos','/conteudos','left')+'</div></div></section>';
}
const demoCopy = 'Ambiente de demonstração. Use dados fictícios. Os registros ficam neste navegador.';
const optionValue = (item) => Array.isArray(item) ? item : [item,item];
function field(name,label,opts={}) {
  const {type='text',options,value='',required=false,placeholder='',min='',max='',step='',note=''}=opts;
  const flags=(required?' required':'')+(placeholder?' placeholder="'+esc(placeholder)+'"':'');
  const input=options
    ? '<select name="'+esc(name)+'"'+flags+'>'+(required?'<option value="">Selecione</option>':'')+options.map(optionValue).map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'
    : type==='textarea' ? '<textarea name="'+esc(name)+'"'+flags+' maxlength="12000">'+esc(value)+'</textarea>'
    : '<input type="'+esc(type)+'" name="'+esc(name)+'" value="'+esc(value)+'"'+flags+(min!==''?' min="'+esc(min)+'"':'')+(max!==''?' max="'+esc(max)+'"':'')+(step!==''?' step="'+esc(step)+'"':'')+(['text','tel','email'].includes(type)?' maxlength="500"':'')+'>';
  return '<label class="field"><span>'+esc(label)+(required?' <span aria-hidden="true">*</span>':'')+'</span>'+input+(note?'<small>'+esc(note)+'</small>':'')+'</label>';
}
function check(name,html,required=false,checked=false) {
  return '<label class="check"><input type="checkbox" name="'+esc(name)+'"'+(required?' required':'')+(checked?' checked':'')+'><span>'+html+'</span></label>';
}
function radio(name,items,selected) {
  return '<div class="option-set">'+items.map(optionValue).map(([v,t])=>'<label class="option"><input type="radio" name="'+esc(name)+'" value="'+esc(v)+'"'+(String(v)===String(selected)?' checked':'')+'><span>'+esc(t)+'</span></label>').join('')+'</div>';
}
function sub(label='Enviar',symbol='arrow') {return '<button class="btn btn-primary" type="submit">'+esc(label)+icon(symbol)+'</button>';}
function two(...fields) {return '<div class="grid-2">'+fields.join('')+'</div>';}
function consent() {return check('consent','Concordo com o uso das informações fornecidas para responder à solicitação. <a href="/privacidade" target="_blank" rel="noopener">Privacidade e dados</a>.',true);}
const brazilStates = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
function formSection(content,aside) {return '<section class="section"><div class="wrap form-shell"><div class="card form-card">'+content+'</div><aside class="stack">'+aside+'</aside></div></section>';}
function diagnosis() {
  const f=(name,label,opts={})=>field(name,label,{required:true,...opts});
  const panels=[
    two(f('name','Nome do responsável'),f('role','Cargo ou função'),f('email','E-mail',{type:'email'}),f('phone','WhatsApp',{type:'tel'})),
    two(f('org','Nome da organização'),field('cnpj','CNPJ (opcional)'),f('city','Cidade'),f('state','Estado',{options:brazilStates}),f('area','Área de atuação social'),f('age','Tempo de existência',{options:['Até 1 ano','1 a 3 anos','4 a 10 anos','Mais de 10 anos']}),f('team','Colaboradores e voluntários',{options:['1 a 5','6 a 20','21 a 50','Mais de 50']}),f('budget','Orçamento anual aproximado',{options:['Até R$ 50 mil','R$ 50 a 250 mil','R$ 250 mil a R$ 1 milhão','Acima de R$ 1 milhão','Prefiro não informar']})),
    f('challenge','Principal desafio',{type:'textarea',placeholder:'Conte o que a organização quer resolver'})+two(f('service','Serviço de interesse',{options:services}),f('preference','Preferência de contato',{options:['WhatsApp','E-mail','Telefone']}))+consent()
  ];
  return pageHero('Solicite um diagnóstico para sua OSC.','Compartilhe o momento da organização e o que ela precisa desenvolver.',{label:'Diagnóstico',parent:'Consultoria',parentLink:'/consultoria'})+
    formSection('<ol class="steps" id="diagnosis-steps">'+['Seu contato','Sua organização','Prioridades'].map((s,i)=>'<li'+(i===0?' class="current" aria-current="step"':'')+'>'+('0'+(i+1))+' '+s+'</li>').join('')+'</ol><h2 id="step-title" tabindex="-1">Seu contato</h2><form id="diagnosis-form">'+panels.map((x,i)=>'<fieldset class="diag-step"'+(i?' hidden disabled':'')+'>'+x+'</fieldset>').join('')+'<div class="form-actions"><button class="btn btn-outline" type="button" id="step-back" hidden>'+icon('left')+' Voltar</button><button class="btn btn-primary" type="submit" id="step-next">Continuar '+icon('arrow')+'</button></div></form>',
      notice(demoCopy)+'<div class="card padded stack">'+tile('building')+'<h3>O que você vai preencher</h3><p>Contato, perfil da organização e principal desafio.</p><p class="small">O formulário leva você em três etapas até a confirmação do diagnóstico.</p></div>');
}
function thanks(q) {
  const kind=q.get('tipo'),ref=q.get('ref')||'';
  const messages={diagnostico:['Solicitação de diagnóstico registrada.','O teste criou um lead no Wise Admin. Você também pode simular um agendamento.'],apoio:['Interesse em apoiar registrado.','O formulário de teste criou um registro no módulo de parceiros.'],inscricao:['Inscrição de teste registrada.','O Wise Admin mostra a iniciativa no módulo de parceiros.'],agenda:['Agendamento de teste registrado.','A solicitação foi incluída na agenda demonstrativa do Wise Admin.'],contato:['Mensagem de teste registrada.','O Wise Admin recebeu o registro neste navegador.']};
  const [title,description]=messages[kind]||['Obrigado por visitar o Instituto Wise.','Conheça mais caminhos para participar e colaborar com o Instituto.'];
  return '<section class="section wash"><div class="wrap success-screen">'+tile('check')+eye('Confirmação')+'<h1>'+title+'</h1><p class="lead">'+description+'</p><div class="actions">'+(kind==='diagnostico'&&ref?btn('Simular agendamento','/agendar?ref='+encodeURIComponent(ref),'primary','calendar'):'')+btn('Voltar ao início','/','outline')+'</div></div></section>';
}
function contact(p,q,isApplication=false) {
  const subject=isApplication?'Empreendedorismo social':q.get('assunto')||'Contato institucional';
  const subjects=['Contato institucional','Parceria','Voluntariado','Apoiar projeto','Patrocínio','Empreendedorismo social'];
  const project=publicProjects().find(x=>x.id===q.get('projeto'));
  return pageHero(isApplication?'Inscreva sua iniciativa de impacto.':p.heading,isApplication?'Conte o que pretende mudar e em que estágio está sua proposta.':p.description,{label:isApplication?'Inscrição':'Contato',...(isApplication?{parent:'Empreendedorismo Social',parentLink:'/empreendedorismo'}:{})})+
    formSection('<h2>'+esc(isApplication?'Sobre a iniciativa':'Envie sua mensagem')+'</h2><form id="contact-form" data-kind="'+(isApplication?'inscricao':'contato')+'" data-project="'+esc(project?.id||'')+'">'+(isApplication?'<input type="hidden" name="subject" value="Empreendedorismo social">':field('subject','Assunto',{options:subjects,value:subjects.includes(subject)?subject:subjects[0]}))+
      (project?'<p class="summary-box"><strong>'+esc(project.title)+'</strong></p>':'')+two(field('name','Seu nome',{required:true}),field('email','Seu e-mail',{type:'email',required:true}),field('phone','WhatsApp',{type:'tel'}),field('org',isApplication?'Nome da iniciativa':'Organização'))+
      (isApplication?two(field('city','Cidade e estado',{required:true}),field('maturity','Estágio',{required:true,options:['Ideia','Validação','Operação','Expansão']})):'')+
      field('message',isApplication?'Problema social e solução proposta':'Como podemos ajudar?',{type:'textarea',required:true})+consent()+sub('Registrar interesse de teste')+'</form>',
      notice(demoCopy)+'<div class="card padded stack">'+tile(isApplication?'spark':'mail')+'<h3>'+esc(isApplication?'O que queremos conhecer':'Outros canais')+'</h3><p>'+esc(isApplication?'O público que você deseja atender, a solução proposta e o que ajudaria a tirar o projeto do papel.':'Para acompanhar novidades do Instituto, visite o perfil oficial.')+'</p>'+(!isApplication&&href(db.settings.instagram,'')?'<a class="link" href="'+esc(href(db.settings.instagram))+'" target="_blank" rel="noopener noreferrer">Instagram '+icon('out')+'</a>':'')+(!isApplication&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(db.settings.email)?'<p><a href="mailto:'+esc(db.settings.email)+'">'+esc(db.settings.email)+'</a></p>':'')+(!isApplication&&/^\+?\d{10,15}$/.test(db.settings.whatsapp)?'<p>'+link('WhatsApp','https://wa.me/'+db.settings.whatsapp.replace('+',''),'out')+'</p>':'')+'</div>');
}
function schedule(q) {
  const lead=db.leads.find(l=>l.id===q.get('ref'));
  return pageHero('Escolha uma data para conversar.','Indique sua preferência para simular uma solicitação de agendamento.',{label:'Agenda',parent:'Consultoria',parentLink:'/consultoria'})+
    (lead?formSection('<h2>Diagnóstico da OSC</h2><form id="schedule-form" data-lead="'+esc(lead.id)+'">'+two(field('date','Data preferida',{type:'date',min:new Date().toLocaleDateString('sv-SE',{timeZone:'America/Sao_Paulo'}),required:true}),field('time','Horário de Brasília',{options:['09:00','10:00','11:00','14:00','15:00','16:00'],required:true}))+sub('Simular agendamento')+'</form>',notice('A reserva é demonstrativa e fica no navegador. Nenhum convite será enviado.')):'<section class="section"><div class="wrap">'+empty('Solicitação não encontrada','Comece pelo formulário de diagnóstico.')+'<div class="actions">'+btn('Solicitar diagnóstico','/diagnostico')+'</div></div></section>');
}
function donation(p,q) {
  const projects=publicProjects().filter(x=>x.support);
  const campaign=activeCampaigns().find(x=>x.id===q.get('campanha'));
  const selected=campaign?.projectId||q.get('projeto')||'';
  const amounts=[...new Set(String(db.settings.amounts||'').split(/[;,]/).map(v=>Number(v.trim())).filter(v=>v>0&&v<=1000000))].slice(0,8);
  const choices=[...amounts.map(x=>[String(x),money(x)]),['custom','Outro valor']];
  const dests=[['','Instituto Wise'],...projects.map(x=>[x.id,x.title])];
  if (campaign?.projectId && !dests.some(x=>x[0]===campaign.projectId)) {
    const project=publicProjects().find(x=>x.id===campaign.projectId);
    if (project) dests.push([project.id,project.title]);
  }
  return pageHero(p.heading,p.description,{label:p.title})+
    formSection('<h2>Monte sua contribuição</h2><form id="donation-form" data-campaign="'+esc(campaign?.id||'')+'">'+
      (campaign?'<div class="summary-box"><p>Campanha selecionada</p><b>'+esc(campaign.title)+'</b></div>':'')+
      '<fieldset><legend class="legend">Frequência</legend>'+radio('frequency',['Única','Mensal'],campaign?.type==='Recorrente'?'Mensal':'Única')+'</fieldset>'+
      field('projectId','Destino',{options:dests,value:dests.some(x=>x[0]===selected)?selected:''})+
      '<fieldset><legend class="legend">Valor da contribuição</legend>'+radio('amount',choices,amounts.includes(50)?'50':choices[0][0])+'<div id="custom-amount"'+(amounts.length?' hidden':'')+'>'+field('custom','Valor personalizado (R$)',{type:'number',min:1,max:1000000,step:0.01,required:true})+'</div></fieldset>'+
      sub('Continuar para checkout de teste')+'</form>',
      notice('Nenhum pagamento será cobrado. Use apenas dados fictícios.')+'<div class="card padded stack">'+tile('heart')+'<h3>Outras formas de apoiar</h3><p>Empresas podem demonstrar interesse em patrocinar ou desenvolver uma parceria com o Instituto.</p>'+link('Falar sobre patrocínio','/contato?assunto=Patroc%C3%ADnio')+'</div>')+
    (activeCampaigns().length?'<section class="section wash"><div class="wrap">'+sectionHead('Captação','Campanhas em andamento')+'<div class="grid-3">'+activeCampaigns().map(campaignBlock).join('')+'</div></div></section>':'');
}
let checkoutDraft=null;
let lastDonation='';
function checkout() {
  if (!checkoutDraft) return pageHero('Seu checkout de teste.','Escolha primeiro o destino e o valor da contribuição.',{label:'Checkout',action:btn('Voltar à central de doações','/doacoes')});
  const draft=checkoutDraft;
  const target=db.projects.find(p=>p.id===draft.projectId)?.title||'Instituto Wise';
  return pageHero('Revise sua doação de teste.','Este checkout é uma demonstração e não movimenta dinheiro.',{label:'Checkout',parent:'Doações',parentLink:'/doacoes'})+
    formSection('<h2>Identificação e pagamento</h2><form id="checkout-form">'+
      two(field('type','Tipo de doador',{options:['Pessoa física','Pessoa jurídica']}),field('name','Nome ou razão social fictícios',{required:true}),field('email','E-mail fictício',{required:true,type:'email'}),field('method','Método simulado',{options:['Pix','Cartão de crédito','Boleto']}))+
      check('anonymous','Prefiro anonimato na exibição pública.')+check('updates','Aceito receber comunicações sobre projetos e campanhas (preferência de teste).')+consent()+
      '<fieldset style="margin-top:18px"><legend class="legend">Resultado da simulação</legend>'+radio('status',['Confirmado','Pendente'],'Confirmado')+'</fieldset>'+sub('Simular pagamento','lock')+'</form>',
      notice('Demonstração. Nenhuma cobrança, código Pix, boleto ou dado de cartão é gerado.')+'<div class="card padded stack"><h3>Resumo</h3><div class="summary-box"><p>'+esc(target)+' · '+esc(draft.frequency)+'</p><strong>'+money(draft.amount)+'</strong></div>'+link('Voltar e editar','/doacoes'+(draft.campaignId?'?campanha='+encodeURIComponent(draft.campaignId):draft.projectId?'?projeto='+encodeURIComponent(draft.projectId):''),'left')+'</div>');
}
function donationConfirmation() {
  const d=db.donations.find(x=>x.id===lastDonation);
  if (!d) return pageHero('Confirmação de doação.','Nenhuma doação de teste nesta sessão.',{label:'Doações',action:btn('Voltar à central de doações','/doacoes')});
  return '<section class="section wash"><div class="wrap success-screen">'+tile(d.status==='Confirmado'?'check':'clock')+eye('Resultado da simulação')+'<h1>'+esc(d.status==='Confirmado'?'Doação de teste confirmada.':'Doação de teste pendente.')+'</h1><p class="lead">'+money(d.amount)+' · '+esc(d.method)+' · '+esc(d.frequency)+'</p><p>Nenhum valor foi cobrado. O registro pode ser consultado no Wise Admin deste navegador.</p><div class="actions">'+btn('Voltar ao início','/','outline')+(d.status==='Confirmado'?'<button class="btn btn-primary" data-receipt="'+esc(d.id)+'">'+icon('download')+' Baixar comprovante de teste</button>':'')+'</div></div></section>';
}
function privacy() {
  return pageHero('Privacidade e dados.','Informações sobre o uso desta versão demonstrativa.',{label:'Privacidade'})+
    '<section class="section"><div class="wrap text-content stack"><h3>Dados de teste</h3><p>Os formulários, a agenda e o Wise Admin guardam os registros localmente no navegador para simular as jornadas. Utilize informações fictícias e evite inserir dados pessoais ou financeiros reais.</p><h3>Preferências e remoção</h3><p>Você pode revisar as preferências no rodapé. Para remover os registros, use a opção de limpar os dados do site no navegador.</p><h3>Serviços externos</h3><p>Links para redes sociais e canais de contato abrem serviços externos. Nesta versão, pagamentos, analytics, notificações e integrações externas estão desativados.</p></div></section>';
}
function credits() {
  const photos=[['3182754','fauxels'],['3182755','fauxels'],['3184339','fauxels'],['3182807','fauxels'],['3182823','fauxels'],['6590929','cottonbro studio']];
  return pageHero('Créditos das imagens.','As fotografias são ilustrativas e representam atividades de colaboração, gestão e voluntariado.',{label:'Créditos'})+
    '<section class="section"><div class="wrap text-content stack"><p>Logotipo institucional fornecido pelo Instituto Wise. Fotografias do Pexels.</p><ul>'+photos.map(([n,a])=>'<li><a href="https://www.pexels.com/photo/'+n+'/" target="_blank" rel="noopener">'+esc(a)+' · foto '+n+'</a></li>').join('')+'</ul></div></section>';
}
function notFound() {
  return pageHero('Conteúdo indisponível.','O endereço pode ter mudado ou a página ainda pode estar em preparação.',{label:'Página indisponível',action:btn('Voltar ao início','/')});
}
function publicPage(path,q) {
  const built={
    '/':home,'/quem-somos':about,'/projetos':listing,'/consultoria':consulting,'/empreendedorismo':enterprise,
    '/transparencia':transparency,'/conteudos':blog,'/doacoes':donation,'/contato':contact
  };
  const p=db.pages.find(x=>'/'+x.slug===path);
  if (Object.hasOwn(built,path)) {
    if (!p || (p.status!=='Publicado' && !(p.status==='Agendado'&&p.publishAt&&Date.parse(p.publishAt)<=Date.now()))) return ['Conteúdo indisponível',notFound()];
    const supplemental=p.body||p.cta&&href(p.ctaUrl,'')
      ? '<section class="section"><div class="wrap text-content">'+paragraphs(p.body)+(p.cta&&href(p.ctaUrl,'')?'<div class="actions">'+btn(p.cta,p.ctaUrl)+'</div>':'')+'</div></section>' : '';
    return [p.seoTitle||p.title,built[path](p,q)+supplemental,p.seoDescription||p.description];
  }
  if (path.startsWith('/projetos/')) {
    const item=publicProjects().find(x=>x.slug===path.split('/')[2]);
    return item?[item.title,projectDetail(item),item.summary]:['Projeto indisponível',notFound()];
  }
  if (path.startsWith('/conteudos/')) {
    const item=publishedArticles().find(x=>x.slug===path.split('/')[2]);
    return item?[item.seoTitle||item.title,article(item),item.seoDescription||item.subtitle]:['Artigo indisponível',notFound()];
  }
  if (path.startsWith('/campanhas/')) {
    const c=activeCampaigns().find(x=>x.slug===path.split('/')[2]);
    return c?[c.title,pageHero(c.title,c.description,{label:'Campanha'})+'<section class="section"><div class="wrap narrow">'+campaignBlock(c)+'</div></section>']:['Campanha indisponível',notFound()];
  }
  if (path==='/diagnostico') return ['Diagnóstico para OSCs',diagnosis()];
  if (path==='/agendar') return ['Agenda',schedule(q)];
  if (path==='/empreendedorismo/inscricao') return ['Inscrição de iniciativas',contact({},q,true)];
  if (path==='/checkout') return ['Checkout de teste',checkout()];
  if (path==='/doacoes/confirmacao') return ['Confirmação da doação',donationConfirmation()];
  if (path==='/obrigado') return ['Obrigado',thanks(q)];
  if (path==='/privacidade') return ['Privacidade',privacy()];
  if (path==='/creditos') return ['Créditos',credits()];
  if (p&&(p.status==='Publicado'||(p.status==='Agendado'&&p.publishAt&&Date.parse(p.publishAt)<=Date.now()))) {
    return [p.seoTitle||p.title,pageHero(p.heading||p.title,p.description,{label:p.title,image:p.image,action:p.cta&&href(p.ctaUrl,'')?btn(p.cta,p.ctaUrl):''})+'<section class="section"><div class="wrap text-content">'+paragraphs(p.body)+'</div></section>',p.seoDescription||p.description];
  }
  return ['Conteúdo indisponível',notFound()];
}

let toastTimer;
function notify(message) {
  const toast=document.querySelector('#toast');
  toast.textContent=message;
  toast.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{toast.hidden=true;},4300);
}
function navigate(path,{replace=false,focus=true}={}) {
  if (replace) history.replaceState({},'',path); else history.pushState({},'',path);
  render();
  if (focus) document.querySelector('#main')?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}
function render() {
  const path=location.pathname.replace(/\/$/,'')||'/';
  const q=new URLSearchParams(location.search);
  const redirect=!path.startsWith('/admin')&&db.redirects.find(r=>r.source===path&&r.status==='Ativo');
  if (redirect && href(redirect.target,'').startsWith('/') && redirect.target!==path && !db.redirects.some(r=>r.source===redirect.target&&r.status==='Ativo')) {
    navigate(redirect.target,{replace:true,focus:false}); return;
  }
  const admin=path==='/admin'||path.startsWith('/admin/');
  const [title,body,description]=admin?adminPage(path,q):publicPage(path,q);
  document.title=path==='/'&&title==='Início'?'Instituto Wise | Organizações mais fortes. Impacto social maior.':title+' | '+(admin?'Wise Admin':'Instituto Wise');
  document.querySelector('meta[name=description]').content=description||'Estratégia, gestão e sustentabilidade para ampliar o impacto social.';
  document.querySelector('#app').innerHTML=admin?body:header(path)+'<main id="main" tabindex="-1">'+body+'</main>'+footer();
  if (admin) bindAdmin(path,q); else {bindPublic();scheduleLeadPopup(path);}
}
function downloadText(filename,body,type='text/plain') {
  const url=URL.createObjectURL(new Blob([body],{type:type+';charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}
function receipt(idValue) {
  const d=db.donations.find(x=>x.id===idValue&&x.status==='Confirmado');
  if (!d) return;
  downloadText('wise-comprovante-teste.txt','INSTITUTO WISE · COMPROVANTE DE DEMONSTRAÇÃO\nNenhuma transação financeira foi realizada.\n\nReferência: '+d.id+'\nValor simulado: '+money(d.amount)+'\nMétodo: '+d.method+'\nData: '+dateLabel(d.date));
}
function bindPublic() {
  const menu=document.querySelector('#menu-button');
  menu?.addEventListener('click',()=>{
    const opened=menu.getAttribute('aria-expanded')==='true';
    menu.setAttribute('aria-expanded',String(!opened));
    menu.setAttribute('aria-label',opened?'Abrir navegação':'Fechar navegação');
    document.querySelector('#navigation').classList.toggle('open',!opened);
  });
  const filters=document.querySelector('#project-filters');
  filters?.addEventListener('change',()=>{
    const selected=[...new FormData(filters)];
    document.querySelector('#project-results').innerHTML=projectResults(publicProjects().filter(p=>selected.every(([k,v])=>v==='Todas'||p[k]===v)));
  });
  const diag=document.querySelector('#diagnosis-form');
  if (diag) {
    const panels=[...diag.querySelectorAll('.diag-step')],steps=[...document.querySelectorAll('#diagnosis-steps li')];
    const back=document.querySelector('#step-back'),next=document.querySelector('#step-next'),title=document.querySelector('#step-title');
    let current=0;
    function show() {
      panels.forEach((p,n)=>{p.hidden=n!==current;p.disabled=n!==current;});
      steps.forEach((p,n)=>{
        p.className=n===current?'current':n<current?'done':'';
        if(n===current)p.setAttribute('aria-current','step');else p.removeAttribute('aria-current');
      });
      title.textContent=['Seu contato','Sua organização','Prioridades'][current];
      back.hidden=current===0;
      next.innerHTML=(current===2?'Enviar diagnóstico de teste':'Continuar')+' '+icon('arrow');
      title.focus();
    }
    back.addEventListener('click',()=>{current--;show();});
    diag.addEventListener('submit',e=>{
      e.preventDefault();
      if (current<2) {current++;show();return;}
      panels.forEach(p=>{p.disabled=false;});
      const lead={...Object.fromEntries(new FormData(diag)),id:id(),stage:stages[0],date:new Date().toISOString(),maturity:'A avaliar',potential:'A avaliar',history:[]};
      db.leads.unshift(lead);addLog('Novo diagnóstico de teste recebido');saveData();
      navigate('/obrigado?tipo=diagnostico&ref='+encodeURIComponent(lead.id));
    });
  }
  const cform=document.querySelector('#contact-form');
  cform?.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(cform));
    db.partners.unshift({...data,id:id(),title:data.org||data.name,category:data.subject,projectId:cform.dataset.project,status:'Pendente',date:new Date().toISOString()});
    addLog('Novo interesse de teste · '+data.subject);saveData();
    navigate('/obrigado?tipo='+(cform.dataset.kind==='inscricao'?'inscricao':data.subject==='Apoiar projeto'?'apoio':'contato'));
  });
  const sched=document.querySelector('#schedule-form');
  sched?.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(sched)),lead=db.leads.find(l=>l.id===sched.dataset.lead);
    if (!lead) return;
    db.appointments.unshift({...data,id:id(),title:lead.org,leadId:lead.id,status:'Agendado'});
    lead.history.unshift({date:new Date().toISOString(),type:'Reunião',text:'Preferência para diagnóstico: '+dateLabel(data.date)+' às '+data.time});
    addLog('Agendamento demonstrativo registrado');saveData();navigate('/obrigado?tipo=agenda');
  });
  const give=document.querySelector('#donation-form');
  if (give) {
    const custom=document.querySelector('#custom-amount');
    const customField=give.elements.namedItem('custom');
    const update=()=>{const visible=give.elements.namedItem('amount').value==='custom';custom.hidden=!visible;customField.disabled=!visible;};
    update();give.addEventListener('change',update);
    give.addEventListener('submit',e=>{
      e.preventDefault();
      const data=Object.fromEntries(new FormData(give));
      const amount=Number(data.amount==='custom'?data.custom:data.amount);
      if (!(amount>0&&amount<=1000000)) return notify('Informe um valor entre R$ 1 e R$ 1.000.000.');
      const campaign=activeCampaigns().find(c=>c.id===give.dataset.campaign&&(c.projectId||'')===data.projectId);
      checkoutDraft={frequency:data.frequency,projectId:data.projectId,amount,campaignId:campaign?.id||''};
      navigate('/checkout');
    });
  }
  const payment=document.querySelector('#checkout-form');
  payment?.addEventListener('submit',e=>{
    e.preventDefault();
    if(!checkoutDraft)return;
    const data=Object.fromEntries(new FormData(payment)),email=data.email.toLowerCase().trim();
    let donor=db.donors.find(x=>x.email===email);
    if (!donor) {donor={id:id(),email,date:new Date().toISOString()};db.donors.unshift(donor);}
    Object.assign(donor,{title:data.name,type:data.type,updates:!!data.updates,anonymous:!!data.anonymous});
    const donation={...checkoutDraft,id:id(),donorId:donor.id,status:data.status,method:data.method,date:new Date().toISOString(),anonymous:!!data.anonymous};
    db.donations.unshift(donation);lastDonation=donation.id;checkoutDraft=null;
    addLog('Doação de teste · '+donation.status);saveData();navigate('/doacoes/confirmacao');
  });
}
const leadPopupDismissKey = 'wise-lead-popup-dismissed';
const leadPopupSubmittedKey = 'wise-lead-popup-submitted';
const leadWebhookUrl = 'https://n8nwebhook.mercattatech.com.br/webhook/mercatta-growth-web';
const leadWebhookOrigin = 'institutowisemadness';
let leadPopupScheduled = false;

async function sendLeadWebhook(payload) {
  try {
    const res = await fetch(leadWebhookUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return true;
  } catch (err) {
    if (err instanceof TypeError) {
      await fetch(leadWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(payload)
      });
      return true;
    }
    throw err;
  }
}

function shouldOpenLeadPopup(path) {
  if (path === '/admin' || path.startsWith('/admin/') || path === '/diagnostico' || path === '/obrigado') return false;
  try {
    if (localStorage.getItem(leadPopupSubmittedKey) || sessionStorage.getItem(leadPopupDismissKey)) return false;
  } catch {}
  return !document.querySelector('dialog[open]');
}

function openLeadPopup() {
  if (document.querySelector('#lead-popup')) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'dialog lead-dialog';
  dialog.id = 'lead-popup';
  dialog.setAttribute('aria-labelledby', 'lead-popup-title');
  dialog.innerHTML =
    '<div class="lead-dialog-head">' +
      '<button type="button" class="lead-dialog-close" data-close-popup aria-label="Fechar">' + icon('close') + '</button>' +
      eye('Diagnóstico gratuito para OSCs') +
      '<h2 id="lead-popup-title">Ganhe um diagnóstico para a sua OSC.</h2>' +
      '<p>Preencha seus dados principais para receber um diagnóstico personalizado em gestão, captação e impacto social.</p>' +
    '</div>' +
    '<div class="lead-dialog-body">' +
      '<form id="lead-popup-form">' +
        two(
          field('name', 'Nome', {required: true, placeholder: 'Seu nome completo'}),
          field('org', 'Instituição / OSC', {required: true, placeholder: 'Nome da organização'})
        ) +
        two(
          field('city', 'Cidade', {required: true, placeholder: 'Ex.: São Paulo'}),
          field('state', 'Estado', {required: true, options: brazilStates})
        ) +
        two(
          field('phone', 'WhatsApp', {type: 'tel', required: true, placeholder: '(00) 00000-0000'}),
          field('email', 'E-mail', {type: 'email', required: true, placeholder: 'contato@organizacao.org.br'})
        ) +
        consent() +
        '<div class="lead-dialog-actions">' +
          sub('Quero ganhar meu diagnóstico', 'arrow') +
          '<button type="button" class="lead-dialog-skip" data-close-popup>Agora não, continuar navegando</button>' +
        '</div>' +
      '</form>' +
    '</div>';
  document.body.append(dialog);

  let submitted = false;
  const markDismissed = () => {
    if (!submitted) {
      try { sessionStorage.setItem(leadPopupDismissKey, '1'); } catch {}
    }
  };
  const dismissPopup = () => {
    markDismissed();
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('[data-close-popup]')) {
      dismissPopup();
    }
  });
  dialog.addEventListener('cancel', () => {
    markDismissed();
  });
  dialog.addEventListener('close', () => {
    markDismissed();
    dialog.remove();
  }, {once: true});

  const form = dialog.querySelector('#lead-popup-form');
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    const data = Object.fromEntries(new FormData(form));
    const lead = {
      id: id(),
      origin: leadWebhookOrigin,
      name: data.name.trim(),
      org: data.org.trim(),
      city: data.city.trim(),
      state: data.state,
      phone: data.phone.trim(),
      email: data.email.trim(),
      service: 'Diagnóstico organizacional',
      preference: 'WhatsApp',
      challenge: 'Solicitação recebida pelo popup inicial para ganhar diagnóstico da OSC.',
      stage: stages[0],
      date: new Date().toISOString(),
      maturity: 'A avaliar',
      potential: 'A avaliar',
      history: [{
        date: new Date().toISOString(),
        type: 'Contato',
        text: 'Cadastro via popup de entrada para ganhar diagnóstico da OSC.'
      }]
    };
    const webhookPayload = {
      origem: leadWebhookOrigin,
      nome: lead.name,
      instituicao: lead.org,
      cidade: lead.city,
      estado: lead.state,
      whatsapp: lead.phone,
      email: lead.email,
      servico: lead.service,
      pagina: location.href,
      data: lead.date
    };
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }
    try {
      await sendLeadWebhook(webhookPayload);
    } catch {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml || ('Quero ganhar meu diagnóstico' + icon('arrow'));
      }
      notify('Não foi possível enviar seus dados agora. Tente novamente.');
      return;
    }
    db.leads.unshift(lead);
    addLog('Novo lead de diagnóstico via popup · ' + lead.org);
    saveData();
    submitted = true;
    try {
      localStorage.setItem(leadPopupSubmittedKey, '1');
      sessionStorage.setItem(leadPopupDismissKey, '1');
    } catch {}
    notify('Solicitação registrada! Em breve entraremos em contato sobre o diagnóstico.');
    const body = dialog.querySelector('.lead-dialog-body');
    if (body) {
      body.className = 'lead-dialog-body lead-dialog-success';
      body.innerHTML =
        tile('check') +
        eye('Cadastro recebido') +
        '<h3>Solicitação de diagnóstico registrada!</h3>' +
        '<p>Recebemos os dados de <strong>' + esc(lead.org) + '</strong>. Você já pode simular um horário de conversa ou continuar navegando pelo site.</p>' +
        '<div class="actions">' +
          '<a class="btn btn-primary" href="/agendar?ref=' + encodeURIComponent(lead.id) + '" data-close-popup>Agendar conversa ' + icon('calendar') + '</a>' +
          '<button type="button" class="btn btn-outline" data-close-popup>Explorar o site</button>' +
        '</div>';
    }
  });

  dialog.showModal();
}

function scheduleLeadPopup(path) {
  if (leadPopupScheduled || !shouldOpenLeadPopup(path)) return;
  leadPopupScheduled = true;
  setTimeout(() => {
    const currentPath = location.pathname.replace(/\/$/, '') || '/';
    if (shouldOpenLeadPopup(currentPath)) openLeadPopup();
  }, 450);
}

function cookieDialog() {
  const dialog=document.createElement('dialog');
  dialog.className='dialog';
  dialog.innerHTML='<form method="dialog" class="stack"><h2>Preferências de cookies</h2><p>Esta versão usa armazenamento local para manter seus testes e preferências. Analytics e marketing estão desativados.</p>'+notice('Somente recursos essenciais estão ativos.','info')+'<div class="actions"><button class="btn btn-primary" value="saved">Confirmar preferências</button><button class="btn btn-outline" value="closed">Fechar</button></div></form>';
  document.body.append(dialog);
  dialog.addEventListener('close',()=>{if(dialog.returnValue==='saved'){try{localStorage.setItem('wise-cookie-preferences','essential');}catch{}notify('Preferências salvas.');}dialog.remove();},{once:true});
  dialog.showModal();
}
document.addEventListener('click',async e=>{
  const clicked=e.target.closest('[data-cookie],[data-share],[data-receipt],a');
  if (!clicked) return;
  if (clicked.hasAttribute('data-cookie')) {cookieDialog();return;}
  if (clicked.dataset.receipt) {receipt(clicked.dataset.receipt);return;}
  if (clicked.dataset.share) {
    const url=location.origin+clicked.dataset.share;
    try {await navigator.clipboard.writeText(url);notify('Link copiado.');} catch {window.prompt('Copie o link do projeto',url);}
    return;
  }
  if (clicked.tagName!=='A'||clicked.target||clicked.hasAttribute('download')||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
  const raw=clicked.getAttribute('href');
  if (raw?.startsWith('/')&&!raw.startsWith('//')) {
    if (clicked.hasAttribute('data-close-popup')) clicked.closest('dialog')?.close();
    e.preventDefault();
    navigate(raw);
  }
});
window.addEventListener('popstate',()=>render());
document.addEventListener('DOMContentLoaded',render);
