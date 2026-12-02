'use strict';

const adminGroups=[
  ['Geral',[['','Visão geral','grid']]],
  ['Conteúdo',[['paginas','Páginas e CMS','file'],['projetos','Projetos sociais','layers'],['blog','Blog e calendário','file'],['transparencia','Transparência','file']]],
  ['Relacionamento',[['crm','CRM de OSCs','building'],['pipeline','Pipeline comercial','growth'],['agenda','Agenda e diagnósticos','calendar'],['parceiros','Parceiros e voluntários','users']]],
  ['Captação',[['campanhas','Campanhas','spark'],['doacoes','Doações','heart'],['doadores','Doadores','users']]],
  ['Sistema',[['usuarios','Usuários e permissões','lock'],['integracoes','Integrações','link'],['configuracoes','Configurações','settings']]]
];
const roleSections={
  'Gestor de projetos':['projetos','campanhas','transparencia','parceiros'],
  'Consultor':['crm','pipeline','agenda'],
  'Financeiro':['campanhas','doacoes','doadores','transparencia'],
  'Marketing/Conteúdo':['paginas','blog','transparencia','parceiros'],
  'Leitura e auditoria':['paginas','projetos','blog','transparencia','campanhas','configuracoes']
};
function readRole() {
  try {return sessionStorage.getItem('wise-demo-role')||'';} catch {return '';}
}
let currentRole=readRole();
function setRole(role) {currentRole=role;try{sessionStorage.setItem('wise-demo-role',role);}catch{}}
function canVisit(section) {
  if (!currentRole) return false;
  if (!section||currentRole==='Superadministrador') return true;
  if (currentRole==='Gestor institucional') return !['usuarios','integracoes'].includes(section);
  return (roleSections[currentRole]||[]).includes(section);
}
function canEdit(section) {return canVisit(section)&&currentRole!=='Leitura e auditoria';}
const adminUrl=(section='')=>'/admin'+(section?'/'+section:'');
const adbtn=(text,section,style='primary',symbol='')=>btn(text,adminUrl(section),style,symbol);
const typeField=(type,required=false)=>({type,required});
const required={required:true};
const choices=(options,required=false)=>({options,required});
const multiline=typeField('textarea');
const recordStatus=choices(['Rascunho','Publicado','Agendado','Despublicado'],true);
const projectStatus=choices(['Rascunho','Ativo','Concluído','Arquivado'],true);
const dateType=typeField('date');
const numType={type:'number',min:0,step:'0.01'};

const modules={
  paginas:{key:'pages',name:'Páginas e CMS',one:'página',description:'Edite títulos, imagens, chamadas e SEO. Guarde versões e pré-visualize antes de publicar.',columns:[['Página','title'],['Endereço',x=>'/'+x.slug],['Situação','status']],defaults:{status:'Rascunho'},fields:[
    ['title','Nome da página',required],['slug','Endereço da página'],['heading','Título principal',required],['description','Descrição / subtítulo',multiline],['body','Corpo do conteúdo',multiline],['image','Imagem de capa (URL ou caminho)'],['cta','Texto do botão'],['ctaUrl','Destino do botão'],['seoTitle','Título para SEO'],['seoDescription','Descrição para SEO',multiline],['status','Situação',recordStatus],['publishAt','Agendar publicação',typeField('datetime-local')]
  ]},
  projetos:{key:'projects',name:'Projetos sociais',one:'projeto',description:'Cadastre iniciativas, publique páginas individuais e acompanhe a captação de teste.',columns:[['Projeto','title'],['Categoria','category'],['Região','region'],['Situação','status']],defaults:{status:'Rascunho',support:true,demo:true},fields:[
    ['title','Nome do projeto',required],['slug','Endereço da página'],['category','Categoria',required],['region','Região',choices(['Norte','Nordeste','Centro-Oeste','Sudeste','Sul','Brasil'],true)],['location','Localidade'],['status','Situação',projectStatus],['summary','Resumo do impacto',{type:'textarea',required:true}],['problem','Problema social',multiline],['goals','Objetivos',multiline],['audience','Público beneficiado',multiline],['method','Metodologia',multiline],['indicators','Metas e indicadores verificados',multiline],['budget','Orçamento previsto (R$)',numType],['owner','Responsável'],['image','Imagem de capa (URL ou caminho)'],['imageAlt','Descrição da imagem'],['gallery','Imagens da galeria (uma URL por linha)',multiline],['video','Link para vídeo'],['partners','Parceiros e apoiadores',multiline],['updates','Atualizações do projeto',multiline],['support','Permitir apoio', {check:true}],['demo','Identificar como projeto demonstrativo',{check:true}]
  ]},
  campanhas:{key:'campaigns',name:'Campanhas',one:'campanha',description:'Organize campanhas e metas. O valor arrecadado considera apenas doações de teste confirmadas.',columns:[['Campanha','title'],['Meta',x=>money(x.goal)],['Confirmado',x=>money(db.donations.filter(d=>d.campaignId===x.id&&d.status==='Confirmado').reduce((s,d)=>s+Number(d.amount),0))],['Prazo',x=>dateLabel(x.deadline)],['Situação','status']],defaults:{status:'Rascunho',type:'Pontual'},fields:[
    ['title','Título da campanha',required],['slug','Endereço público'],['description','Descrição',multiline],['image','Imagem (URL)'],['goal','Meta financeira (R$)',{...numType,required:true}],['deadline','Prazo',dateType],['projectId','Projeto vinculado',{options:()=>[['','Institucional'],...db.projects.map(x=>[x.id,x.title])]}],['type','Modalidade',choices(['Pontual','Recorrente'])],['status','Situação',projectStatus]
  ]},
  doacoes:{key:'donations',name:'Doações',one:'doação',description:'Consulte as contribuições simuladas no checkout e revise seus status.',allowNew:false,columns:[['Doador',x=>db.donors.find(d=>d.id===x.donorId)?.title||'—'],['Valor',x=>money(x.amount)],['Método','method'],['Frequência','frequency'],['Data',x=>dateLabel(x.date)],['Situação','status']],fields:[['status','Situação do pagamento de teste',choices(paymentStatuses,true)]]},
  doadores:{key:'donors',name:'Doadores',one:'doador',description:'Acompanhe perfis, preferências de comunicação e histórico de doações de teste.',allowNew:false,columns:[['Nome','title'],['Tipo','type'],['Comunicação',x=>x.updates?'Aceita':'Não aceita'],['Contribuições',x=>db.donations.filter(d=>d.donorId===x.id).length]],fields:[['title','Nome fictício',required],['email','E-mail fictício',typeField('email',true)],['type','Tipo',choices(['Pessoa física','Pessoa jurídica'])],['updates','Aceita comunicação',{check:true}],['anonymous','Anonimato público',{check:true}],['note','Histórico e interações',multiline]]},
  agenda:{key:'appointments',name:'Agenda e diagnósticos',one:'agendamento',description:'Revise horários solicitados e acompanhe a agenda demonstrativa de diagnósticos.',columns:[['Organização','title'],['Data',x=>dateLabel(x.date)],['Horário','time'],['Situação','status']],defaults:{status:'Agendado'},fields:[
    ['title','Organização',required],['date','Data',typeField('date',true)],['time','Horário de Brasília',typeField('time',true)],['leadId','Lead vinculado',{options:()=>[['','Sem vínculo'],...db.leads.map(x=>[x.id,x.org])]}],['status','Situação',choices(['Agendado','Concluído','Cancelado'],true)],['note','Observações',multiline]
  ]},
  blog:{key:'articles',name:'Blog e calendário editorial',one:'artigo',description:'Produza conteúdos, organize o calendário e acompanhe o status editorial.',columns:[['Artigo','title'],['Categoria','category'],['Autor','author'],['Data',x=>dateLabel(x.date)],['Situação','status']],defaults:{status:'Rascunho',author:'Instituto Wise'},fields:[
    ['title','Título do artigo',required],['slug','Endereço do artigo'],['subtitle','Subtítulo'],['author','Autor'],['category','Categoria'],['image','Imagem (URL ou caminho)'],['body','Conteúdo',{type:'textarea',required:true}],['keywords','Palavras-chave'],['seoTitle','Título para SEO'],['seoDescription','Descrição para SEO',multiline],['date','Data editorial',dateType],['status','Situação',recordStatus]
  ]},
  transparencia:{key:'documents',name:'Transparência e relatórios',one:'documento',description:'Gerencie documentos institucionais e de projetos. O fluxo de revisão precede a publicação.',columns:[['Documento','title'],['Categoria','category'],['Data',x=>dateLabel(x.date)],['Situação','status']],defaults:{status:'Rascunho'},fields:[
    ['title','Título do documento',required],['category','Categoria',choices(['Relatório anual','Balanço','Resultados de projeto','Documento institucional','Indicadores sociais','Relatório de execução','Aplicação de recursos'],true)],['url','Endereço HTTPS do arquivo'],['projectId','Projeto vinculado',{options:()=>[['','Institucional'],...db.projects.map(x=>[x.id,x.title])]}],['date','Data do documento',dateType],['status','Situação',choices(['Rascunho','Em revisão','Aprovado','Publicado','Despublicado'],true)],['description','Observações de revisão',multiline]
  ]},
  parceiros:{key:'partners',name:'Parceiros e voluntários',one:'registro',description:'Organize contatos fictícios de empresas, voluntários, patrocinadores e empreendedores sociais.',columns:[['Nome / organização','title'],['Categoria','category'],['Contato','email'],['Situação','status']],defaults:{status:'Pendente'},fields:[
    ['title','Nome ou organização',required],['category','Categoria',choices(['Contato institucional','Parceria','Voluntariado','Apoiar projeto','Patrocínio','Empreendedorismo social'],true)],['name','Pessoa de contato'],['email','E-mail',typeField('email')],['phone','WhatsApp',typeField('tel')],['city','Cidade e estado'],['maturity','Estágio da iniciativa'],['projectId','Projeto vinculado',{options:()=>[['','Sem vínculo'],...db.projects.map(x=>[x.id,x.title])]}],['message','Mensagem',multiline],['status','Situação',choices(['Pendente','Ativo','Concluído','Arquivado'],true)]
  ]},
  usuarios:{key:'users',name:'Usuários e permissões',one:'perfil',description:'Demonstre os papéis e suas atribuições. Perfis cadastrados aqui não concedem acesso real ao site.',columns:[['Perfil','title'],['Papel','role'],['Escopo',x=>db.projects.find(p=>p.id===x.projectId)?.title||'Geral'],['Situação','status']],defaults:{status:'Ativo'},fields:[
    ['title','Nome fictício',required],['email','E-mail fictício',typeField('email')],['role','Papel',choices(roles,true)],['projectId','Escopo de projeto',{options:()=>[['','Geral'],...db.projects.map(x=>[x.id,x.title])]}],['status','Situação',choices(['Ativo','Pendente','Arquivado'],true)]
  ]},
  integracoes:{key:'integrations',name:'Integrações',one:'integração',description:'Planeje conexões e webhooks. As configurações são referências de demonstração e não disparam requisições.',allowNew:false,columns:[['Serviço','title'],['Estado','status'],['Último teste',x=>dateLabel(x.lastTest)],['Resultado',x=>x.result||'Sem execução']],fields:[
    ['status','Estado',choices(['Não conectado','Planejado','Configuração pendente'],true)],['endpoint','Endpoint de exemplo (sem chaves)'],['note','Mapeamento ou observações',multiline]
  ]}
};

function loginPage() {
  return '<main class="login" id="main" tabindex="-1"><div class="login-brand"><div>'+brand()+eye('Plataforma Instituto Wise')+'<h1>Wise<br> Admin<span>.</span></h1><p>Projetos, conteúdo, relacionamento e captação em um só painel.</p><div class="actions">'+btn('Voltar ao site','/','outline','left')+'</div></div></div><div class="login-body"><div class="card form-card"><span class="chip red">Acesso demonstrativo</span><h2 style="margin-top:13px">Entre no Wise Admin</h2><p>Escolha um perfil para testar o painel e suas permissões.</p><form id="admin-login">'+field('role','Perfil de demonstração',{options:roles,value:roles[0]})+sub('Entrar na demonstração','lock')+'</form><div style="margin-top:16px">'+notice(demoCopy,'info')+'</div></div></div></main>';
}
function adminFrame(section,title,description,body,action='') {
  const menu=adminGroups.map(([group,items])=>{
    const list=items.filter(([key])=>canVisit(key));
    return list.length?'<div class="side-group"><span>'+group+'</span>'+list.map(([key,label,symbol])=>'<a href="'+adminUrl(key)+'"'+(key===section?' aria-current="page"':'')+'>'+icon(symbol)+esc(label)+'</a>').join('')+'</div>':'';
  }).join('');
  return '<div class="admin-frame"><aside class="admin-side" id="admin-sidebar">'+brand()+'<button id="close-admin-menu" class="btn btn-small" aria-label="Fechar módulos">'+icon('close')+'</button><div class="side-label">WISE ADMIN <span>DEMO</span></div><nav aria-label="Módulos do Wise Admin">'+menu+'</nav><a class="side-public" href="/">'+icon('out')+' Ver site institucional</a></aside><div class="admin-shell"><header class="admin-top"><div><button id="admin-menu" class="btn btn-outline btn-small" aria-expanded="false" aria-controls="admin-sidebar" aria-label="Abrir módulos">'+icon('menu')+'</button><span class="muted small">Espaço de trabalho</span> <b>Instituto Wise</b></div><div><span class="chip red">'+esc(currentRole)+'</span><button class="btn btn-outline btn-small" id="logout">Sair</button></div></header><main id="main" class="admin-main" tabindex="-1"><div class="admin-heading"><div>'+eye('Wise Admin · Demonstração')+'<h1>'+esc(title)+'</h1><p>'+esc(description)+'</p></div>'+action+'</div><div class="admin-demo">'+notice(demoCopy,'info')+'</div>'+body+'</main></div></div>';
}
function dashboard(q) {
  const period=Number(q.get('periodo'))||0, project=q.get('projeto')||'';
  const dateMin=Date.now()-period*86400000;
  const matches=(x)=>!period||Date.parse(x.date)>=dateMin;
  const projects=db.projects.filter(p=>!project||project===p.id);
  const donations=db.donations.filter(d=>d.status==='Confirmado'&&(!project||d.projectId===project)&&matches(d));
  const leads=project?[]:db.leads.filter(matches);
  const appts=project?[]:db.appointments.filter(x=>x.status==='Agendado'&&matches(x));
  const pending=(project?[]:db.partners.filter(p=>p.status==='Pendente'&&matches(p))).length+(project?[]:leads.filter(l=>l.stage===stages[0])).length;
  const finances=canVisit('doacoes'),commercial=canVisit('crm');
  const sum=(items)=>items.reduce((acc,d)=>acc+Number(d.amount),0);
  const clients=leads.filter(l=>['Cliente','Acompanhamento'].includes(l.stage)).length;
  const metrics=[
    ['Total de projetos',projects.length,'layers'],['Projetos ativos',projects.filter(p=>p.status==='Ativo').length,'spark'],
    ['Doações confirmadas',finances?money(sum(donations)):'—','heart'],['Doações mensais',finances?money(sum(donations.filter(d=>d.frequency==='Mensal'))):'—','growth'],
    ['Leads de consultoria',commercial?leads.length:'—','building'],['Diagnósticos agendados',commercial?appts.length:'—','calendar'],
    ['OSCs em atendimento',commercial?clients:'—','users'],['Conversão de leads',commercial&&leads.length?Math.round(clients/leads.length*100)+'%':'—','growth'],
    ['Atividades pendentes',commercial||canVisit('parceiros')?pending:'—','bell']
  ];
  const now=new Date();
  const months=Array.from({length:6},(_,i)=>{
    const d=new Date(now.getFullYear(),now.getMonth()-5+i,1);
    const y=d.getFullYear(),m=d.getMonth();
    const value=sum(donations.filter(x=>{const date=new Date(x.date);return date.getFullYear()===y&&date.getMonth()===m;}));
    return {label:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.',''),value};
  });
  const max=Math.max(1,...months.map(x=>x.value));
  const projectOptions=[['','Todos os projetos'],...db.projects.map(x=>[x.id,x.title])];
  const plot=finances?'<div class="bar-chart" aria-label="Captação simulada nos últimos seis meses">'+months.map(m=>'<div class="bar-item" aria-label="'+esc(m.label+' '+money(m.value))+'"><div class="bar-space"><span title="'+esc(money(m.value))+'" style="--bar-height:'+Math.max(2,m.value/max*100)+'%"></span></div><small>'+esc(m.label)+'</small></div>').join('')+'</div>':'<p class="small muted">Este perfil não consulta valores financeiros.</p>';
  const recent=currentRole==='Superadministrador'||currentRole==='Gestor institucional'?db.audit.slice(0,5):[];
  return adminFrame('','Visão geral','Acompanhe a operação do Instituto e os registros criados neste navegador.',
    '<form class="filters admin-filters" id="dashboard-filters">'+field('periodo','Período',{options:[['0','Todo o período'],['7','Últimos 7 dias'],['30','Últimos 30 dias'],['90','Últimos 90 dias']],value:String(period)})+field('projeto','Projeto',{options:projectOptions,value:project})+'</form>'+
    '<div class="metric-grid">'+metrics.map(([label,v,symbol])=>'<article class="card metric">'+tile(symbol)+'<span>'+esc(label)+'</span><strong class="mono">'+esc(v)+'</strong></article>').join('')+'</div><div class="grid-2 admin-panels"><section class="card padded stack"><h3>Evolução da captação</h3><p class="small muted">Valores de teste confirmados por mês.</p>'+plot+'</section><section class="card padded stack"><h3>Atividade recente</h3>'+(recent.length?'<ul class="activity">'+recent.map(x=>'<li>'+icon('clock')+'<div><b>'+esc(x.title)+'</b><small>'+dateLabel(x.date)+'</small></div></li>').join('')+'</ul>':'<p class="small muted">Nenhuma atividade recente para este perfil.</p>')+'</section></div>',
    canEdit('projetos')?adbtn('Novo projeto','projetos/novo','primary','plus'):'');
}

function adminTable(columns,records,section) {
  if (!records.length) return empty('Ainda não há registros','Os dados de teste aparecerão aqui conforme forem criados.','file');
  return '<div class="table-wrap"><table><thead><tr>'+columns.map(([t])=>'<th scope="col">'+esc(t)+'</th>').join('')+'<th scope="col">Ação</th></tr></thead><tbody>'+
    records.map(r=>'<tr data-search="'+esc(Object.values(r).filter(x=>typeof x==='string').join(' ').toLowerCase())+'">'+columns.map(([label,key],n)=>{
      const value=typeof key==='function'?key(r):r[key];
      return '<td'+(n===0?' class="table-name"':'')+'>'+(key==='status'?tag(value):esc(value??'—'))+'</td>';
    }).join('')+'<td>'+adbtn(canEdit(section)?'Abrir':'Ver',section+'/'+encodeURIComponent(r.id),'outline btn-small','right')+'</td></tr>').join('')+
    '</tbody></table><p id="table-empty" class="padded muted small" hidden>Nenhum registro corresponde à busca.</p></div>';
}
function moduleList(section,m) {
  const records=db[m.key];
  const editable=canEdit(section);
  const extra=section==='paginas'&&canVisit('configuracoes')?'<div class="actions" style="margin:0 0 17px">'+adbtn('Indicadores de impacto','configuracoes?aba=indicadores','outline btn-small','growth')+(canVisit('configuracoes')?adbtn('Menus e redirecionamentos','configuracoes','outline btn-small','settings'):'')+'</div>':'';
  const calendar=section==='blog'?'<div class="card padded stack" style="margin-top:18px"><h3>Calendário editorial</h3>'+(records.some(x=>x.date)?'<div class="rows">'+[...records].filter(x=>x.date).sort((a,b)=>a.date.localeCompare(b.date)).map(x=>'<div class="doc-row"><div><strong>'+esc(x.title)+'</strong><p>'+dateLabel(x.date)+'</p></div>'+tag(x.status)+'</div>').join('')+'</div>':'<p>Defina datas nos artigos para visualizar as próximas publicações.</p>')+'</div>':'';
  return adminFrame(section,m.name,m.description,extra+'<section class="card admin-table-card"><div class="table-toolbar">'+field('search','Buscar registro',{placeholder:'Digite para buscar…'})+'<button class="btn btn-outline btn-small" data-export="'+esc(section)+'">'+icon('download')+' Exportar CSV</button></div>'+adminTable(m.columns,records,section)+'</section>'+calendar,editable&&m.allowNew!==false?adbtn('Adicionar '+m.one,section+'/novo','primary','plus'):'');
}
function resolvedFields(m,record) {
  return m.fields.map(([name,label,opts={}])=>{
    const value=record[name]??'';
    if(opts.check)return check(name,esc(label),false,!!value);
    return field(name,label,{...opts,options:typeof opts.options==='function'?opts.options():opts.options,value});
  }).map((markup,n)=>'<div class="'+(m.fields[n][2]?.type==='textarea'?'form-wide':'')+'">'+markup+'</div>').join('');
}
function recordExtras(section,record) {
  if (section==='doacoes') {
    const donor=db.donors.find(d=>d.id===record.donorId),p=db.projects.find(p=>p.id===record.projectId);
    return '<div class="card padded stack"><h3>Resumo da doação</h3><p><strong>'+money(record.amount)+'</strong> · '+esc(record.method)+' · '+esc(record.frequency)+'</p><p>'+esc(donor?.title||'Doador fictício')+' · '+esc(p?.title||'Instituto Wise')+'</p><p class="small">'+dateLabel(record.date)+' · '+esc(record.anonymous?'Com anonimato público':'Identificada')+'</p>'+tag(record.status)+(record.status==='Confirmado'?'<div><button class="btn btn-outline" data-receipt="'+esc(record.id)+'">'+icon('download')+' Comprovante de teste</button></div>':'')+'</div>';
  }
  if (section==='doadores') {
    const donations=db.donations.filter(d=>d.donorId===record.id);
    return '<div class="card padded stack"><h3>Contribuições de teste</h3>'+(donations.length?'<div class="rows">'+donations.map(d=>'<div class="doc-row"><div><strong>'+money(d.amount)+'</strong><p>'+esc(d.frequency)+' · '+dateLabel(d.date)+'</p></div>'+tag(d.status)+'</div>').join('')+'</div>':'<p>Nenhuma contribuição vinculada.</p>')+'</div>';
  }
  if (section==='integracoes') {
    const logs=record.logs||[];
    return '<div class="card padded stack"><h3>Histórico de teste</h3><p>O teste verifica somente a configuração demonstrativa. Nenhuma requisição é enviada.</p>'+(canEdit(section)?'<button class="btn btn-outline" id="integration-test" data-record="'+esc(record.id)+'">'+icon('link')+' Simular verificação</button>':'')+(logs.length?'<ul class="activity">'+logs.map(x=>'<li>'+icon('clock')+'<div><b>'+esc(x.text)+'</b><small>'+dateLabel(x.date)+'</small></div></li>').join('')+'</ul>':'<p class="small muted">Nenhuma verificação registrada.</p>')+'</div>';
  }
  if(section==='projetos'&&record.id) {
    const c=db.campaigns.filter(x=>x.projectId===record.id),confirmed=db.donations.filter(x=>x.projectId===record.id&&x.status==='Confirmado');
    const amount=canVisit('doacoes')?money(confirmed.reduce((a,x)=>a+Number(x.amount),0)):'—';
    return '<div class="card padded stack"><h3>Métricas do projeto</h3><p>'+c.length+' campanha(s) vinculada(s).</p><p>Captação de teste confirmada · '+amount+'</p><p>'+db.documents.filter(d=>d.projectId===record.id).length+' documento(s) vinculado(s).</p></div>';
  }
  return '';
}
function editor(section,m,recordId) {
  const isNew=recordId==='novo';
  if(isNew&&(!canEdit(section)||m.allowNew===false))return denied(section);
  const record=isNew?{...m.defaults}:db[m.key].find(r=>r.id===recordId);
  if(!record)return missing(section);
  const editable=canEdit(section);
  const previewable=['paginas','projetos','blog'].includes(section);
  const previous=(db.versions[record.id]||[]).slice(0,6);
  const history=previewable?'<section class="card padded stack"><h3>Versões anteriores</h3>'+(previous.length?'<ul class="activity">'+previous.map((v,i)=>'<li>'+icon('clock')+'<div><b>'+esc(v.record.title)+'</b><small>'+dateLabel(v.date)+' · '+esc(v.record.status)+'</small></div>'+(editable?'<button class="btn btn-outline btn-small" data-restore="'+i+'">Restaurar</button>':'')+'</li>').join('')+'</ul>':'<p>As alterações salvas ficam disponíveis para restauração.</p>')+'</section>':'';
  const publicPath=section==='paginas'?'/'+record.slug:section==='projetos'?'/projetos/'+record.slug:section==='blog'?'/conteudos/'+record.slug:section==='campanhas'?'/campanhas/'+record.slug:'';
  const canOpen=!isNew&&publicPath&&(['Publicado','Ativo','Concluído'].includes(record.status));
  const note=section==='transparencia'&&editable?notice('Mova o documento para Em revisão, depois para Aprovado. A publicação é liberada após a aprovação.','info'):section==='paginas'&&!isNew&&seed.pages.some(x=>x.id===record.id)?notice('Este é um modelo institucional. O endereço é fixo. O corpo adicional e o CTA personalizado aparecem abaixo das seções originais.','info'):'';
  return adminFrame(section,isNew?'Cadastro de '+m.one:record.title||'Detalhe de '+m.one,m.description,
    '<div class="editor-grid"><section class="card form-card">'+note+'<form id="record-form" data-section="'+section+'" data-record="'+esc(recordId)+'"><fieldset '+(!editable?'disabled':'')+' class="editor-fields">'+resolvedFields(m,record)+'</fieldset>'+
    (editable?'<div class="actions">'+sub('Salvar alterações','check')+(previewable?'<button type="button" class="btn btn-outline" id="preview-record">'+icon('out')+' Pré-visualizar</button>':'')+'</div>':'')+'</form></section><aside class="stack">'+
    (canOpen?'<div class="card padded stack"><h3>Endereço público</h3>'+link('Abrir no site',publicPath,'out')+'</div>':'')+recordExtras(section,record)+history+'</aside></div>',adbtn('Voltar à lista',section,'outline','left'));
}
function denied(section) {
  return adminFrame(section,'Acesso negado','O perfil demonstrativo selecionado não tem acesso a esta operação.',empty('Permissão necessária','Saia e escolha outro perfil para testar este módulo.','lock'),adbtn('Voltar à visão geral','','outline','left'));
}
function missing(section) {
  return adminFrame(section,'Registro indisponível','O registro não está disponível neste navegador.',empty('Registro não encontrado','Volte à lista para consultar os registros disponíveis.'),adbtn('Voltar à lista',section,'outline','left'));
}
function crm(section) {
  const pipeline=section==='pipeline';
  const switcher=adbtn(pipeline?'Ver lista de leads':'Abrir pipeline',pipeline?'crm':'pipeline','outline','out');
  const toolbar='<div class="table-toolbar">'+field('search','Buscar organização',{placeholder:'Nome, etapa ou serviço…'})+'<button class="btn btn-outline btn-small" data-export="crm">'+icon('download')+' Exportar CSV</button></div>';
  const kanban='<div class="kanban">'+stages.map(stage=>{
    const items=db.leads.filter(l=>l.stage===stage);
    return '<section class="kanban-column"><h3>'+esc(stage)+' <span class="chip">'+items.length+'</span></h3>'+items.map(l=>'<article class="kanban-lead" data-search="'+esc([l.org,l.service,l.stage,l.name].join(' ').toLowerCase())+'"><a href="/admin/crm/'+esc(l.id)+'"><b>'+esc(l.org)+'</b><small>'+esc(l.service||'Consultoria')+'</small></a>'+(canEdit('pipeline')?'<label class="field"><span>Etapa</span><select data-move="'+esc(l.id)+'" aria-label="Alterar etapa de '+esc(l.org)+'">'+stages.map(s=>'<option'+(s===stage?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>':'')+'</article>').join('')+(!items.length?'<p class="small muted">Nenhum lead nesta etapa.</p>':'')+'</section>';
  }).join('')+'</div><p id="table-empty" class="padded muted small" hidden>Nenhum lead corresponde à busca.</p>';
  const columns=[['Organização','org'],['Responsável da OSC','name'],['Serviço','service'],['Etapa','stage'],['Recebido',x=>dateLabel(x.date)]];
  return adminFrame(section,pipeline?'Pipeline comercial':'CRM de OSCs',pipeline?'Atualize a etapa do relacionamento e acompanhe a jornada comercial.':'Veja os diagnósticos recebidos, o perfil da OSC e o histórico de relacionamento.',
    '<section class="card admin-table-card">'+toolbar+(pipeline?kanban:adminTable(columns,db.leads,'crm'))+'</section>',switcher);
}
function leadPage(recordId) {
  const l=db.leads.find(x=>x.id===recordId);
  if(!l)return missing('crm');
  const details=[['Contato',l.name],['Cargo',l.role],['E-mail',l.email],['WhatsApp',l.phone],['Localidade',[l.city,l.state].filter(Boolean).join(' / ')],['CNPJ',l.cnpj],['Área de atuação',l.area],['Tempo de existência',l.age],['Equipe',l.team],['Faixa de orçamento',l.budget],['Serviço',l.service],['Preferência de contato',l.preference]];
  return adminFrame('crm',l.org,'Ficha da OSC · Diagnóstico de teste recebido em '+dateLabel(l.date),
    '<div class="editor-grid"><div class="stack"><section class="card padded stack"><div class="card-meta">'+tag(l.stage)+'</div><h3>Perfil da organização</h3><dl class="facts">'+details.map(([t,v])=>'<div><dt>'+t+'</dt><dd>'+esc(v||'—')+'</dd></div>').join('')+'</dl><h3>Principal desafio</h3><p>'+esc(l.challenge)+'</p></section><section class="card padded stack"><h3>Histórico de relacionamento</h3>'+
      (l.history.length?'<ul class="activity">'+l.history.map(h=>'<li>'+icon('clock')+'<div><b>'+esc(h.type)+'</b><p>'+esc(h.text)+'</p><small>'+dateLabel(h.date)+'</small></div></li>').join('')+'</ul>':'<p>Nenhuma interação registrada.</p>')+'</section></div>'+
      '<div class="stack"><section class="card form-card"><h3>Qualificação</h3><form id="lead-form" data-id="'+esc(l.id)+'">'+field('stage','Etapa',{options:stages,value:l.stage})+field('owner','Responsável comercial',{value:l.owner})+field('maturity','Maturidade',{options:['A avaliar','Inicial','Em desenvolvimento','Estruturada'],value:l.maturity})+field('potential','Potencial',{options:['A avaliar','Baixo','Médio','Alto'],value:l.potential})+sub('Salvar qualificação','check')+'</form></section>'+
      '<section class="card form-card"><h3>Registrar atividade</h3><form id="activity-form" data-id="'+esc(l.id)+'">'+field('type','Tipo',{options:['Contato','Reunião','Proposta','Tarefa','Lembrete','Nota']})+field('text','Descrição',{type:'textarea',required:true})+field('due','Data prevista (opcional)',dateType)+sub('Adicionar ao histórico','plus')+'</form></section></div></div>',adbtn('Voltar ao CRM','crm','outline','left'));
}
function settings(q) {
  const editable=canEdit('configuracoes');
  const tabs=[['geral','Geral'],['indicadores','Indicadores'],['redirecionamentos','Redirecionamentos'],['auditoria','Auditoria']];
  const key=tabs.some(x=>x[0]===q.get('aba'))?q.get('aba'):'geral';
  const tabBar='<nav class="admin-tabs" aria-label="Seções de configurações">'+tabs.map(([k,t])=>'<a class="btn btn-'+(k===key?'dark':'outline')+' btn-small" href="/admin/configuracoes?aba='+k+'"'+(k===key?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav>';
  let body='';
  if(key==='geral')body='<section class="card form-card"><h3>Instituição e navegação</h3><form id="settings-form"><fieldset '+(!editable?'disabled':'')+'>'+two(field('instagram','URL do Instagram',{value:db.settings.instagram}),field('email','E-mail institucional',{type:'email',value:db.settings.email}),field('whatsapp','WhatsApp com DDI',{type:'tel',value:db.settings.whatsapp}),field('amounts','Valores sugeridos (R$)',{value:db.settings.amounts,note:'Separe os números por vírgula. Use ponto para centavos.'}))+field('nav','Menu principal',{type:'textarea',value:db.settings.nav,note:'Uma linha por link no formato Nome|/endereco.'})+'</fieldset>'+(editable?sub('Salvar configurações','check'):'')+'</form></section>';
  if(key==='indicadores')body='<section class="card form-card"><h3>Indicadores públicos</h3><p>Preencha somente com dados verificados. Campos vazios exibem um aviso de atualização.</p><form id="indicator-form"><fieldset '+(!editable?'disabled':'')+'>'+db.indicators.map(x=>two(field(x.id,x.title,{value:x.value}),field(x.id+'-note','Fonte ou período',{value:x.note}))).join('')+'</fieldset>'+(editable?sub('Salvar indicadores','check'):'')+'</form></section>';
  if(key==='redirecionamentos')body='<section class="card form-card"><h3>Redirecionamentos internos</h3><p>Direcione endereços anteriores para páginas atuais desta demonstração.</p>'+(editable?'<form id="redirect-form">'+two(field('source','Endereço de origem',{required:true,placeholder:'/endereco-antigo'}),field('target','Endereço de destino',{required:true,placeholder:'/projetos'}))+sub('Adicionar regra','plus')+'</form>':'')+'<div class="rows" style="margin-top:18px">'+(db.redirects.length?db.redirects.map(r=>'<div class="doc-row"><div><strong>'+esc(r.source)+'</strong><p>'+esc(r.target)+'</p></div>'+tag(r.status)+(editable?'<button class="btn btn-outline btn-small" data-toggle-redirect="'+esc(r.id)+'">'+(r.status==='Ativo'?'Desativar':'Ativar')+'</button>':'')+'</div>').join(''):'<p>Nenhuma regra criada.</p>')+'</div></section>';
  if(key==='auditoria')body='<section class="card padded stack"><h3>Trilha de alterações de teste</h3>'+(db.audit.length?'<ul class="activity">'+db.audit.slice(0,60).map(x=>'<li>'+icon('clock')+'<div><b>'+esc(x.title)+'</b><small>'+dateLabel(x.date)+'</small></div></li>').join('')+'</ul>':'<p>Nenhuma alteração registrada.</p>')+'</section>';
  return adminFrame('configuracoes','Configurações gerais','Personalize o menu, os valores sugeridos, os indicadores e os canais do Instituto.',tabBar+body);
}
function adminPage(path,q) {
  const [, ,section='',recordId]=path.split('/');
  if(!currentRole)return ['Login',loginPage()];
  if(!canVisit(section))return ['Acesso negado',denied(section)];
  if(!section)return ['Visão geral',dashboard(q)];
  if(section==='configuracoes')return ['Configurações',settings(q)];
  if(section==='crm'||section==='pipeline')return [section==='crm'?'CRM de OSCs':'Pipeline',recordId&&section==='crm'?leadPage(recordId):crm(section)];
  const m=modules[section];
  if(!m)return ['Registro indisponível',missing('')];
  return [m.name,recordId?editor(section,m,recordId):moduleList(section,m)];
}
function formRecord(form,m) {
  const original=db[m.key].find(r=>r.id===form.dataset.record);
  const values=Object.fromEntries(new FormData(form));
  for (const [key,,opts] of m.fields) {
    if (opts?.check) values[key]=form.elements.namedItem(key).checked;
    else if (typeof values[key]==='string') values[key]=values[key].trim();
  }
  const r={...m.defaults,...original,...values};
  if(m.fields.some(f=>f[0]==='slug')) {
    const fixed=m.key==='pages'&&original&&seed.pages.some(p=>p.id===original.id);
    r.slug=fixed?original.slug:slug(r.slug||r.title);
  }
  return {r,original};
}
function recordError(section,m,r,original) {
  if(m.fields.some(([k,,opts])=>opts?.required&&!String(r[k]??'').trim()))return 'Preencha os campos obrigatórios.';
  if(m.fields.some(f=>f[0]==='slug')) {
    const isHome=original?.id==='home';
    if ((!r.slug&&!isHome)||db[m.key].some(x=>x.id!==r.id&&x.slug===r.slug))return 'Escolha um endereço válido e diferente dos demais.';
    if(section==='paginas'&&!original&&['admin','projetos','conteudos','campanhas','diagnostico','checkout','obrigado','agendar','privacidade','creditos'].includes(r.slug))return 'Este endereço está reservado.';
  }
  for(const key of ['image','video','url','ctaUrl','endpoint']) {
    if(r[key]&&!href(r[key],''))return 'Use um endereço HTTPS ou um caminho interno válido.';
  }
  if(section==='transparencia') {
    if(r.status==='Aprovado'&&!['Em revisão','Aprovado','Publicado'].includes(original?.status))return 'O documento deve passar por revisão antes da aprovação.';
    if(r.status==='Publicado'&&!['Aprovado','Publicado'].includes(original?.status))return 'Aprove o documento antes de publicar.';
    if(r.status==='Publicado'&&!r.url)return 'Informe o endereço do documento para publicá-lo.';
  }
  if(r.status==='Agendado'&&((section==='paginas'&&!r.publishAt)||(section==='blog'&&!r.date)))return 'Informe a data da publicação agendada.';
  return '';
}
function snapshot(record) {
  if(!record)return;
  const previous=db.versions[record.id]||[];
  db.versions[record.id]=[{date:new Date().toISOString(),record:structuredClone(record)},...previous].slice(0,12);
}
function previewRecord(section,r) {
  const dialog=document.createElement('dialog');
  dialog.className='dialog preview-dialog';
  const isProject=section==='projetos',isArticle=section==='blog';
  let content;
  if (isProject) content=projectDetail({...r,status:r.status||'Rascunho'});
  else if (isArticle) content=article(r);
  else {
    const savedPage=db.pages.findIndex(p=>p.id===r.id);
    if(savedPage>=0&&seed.pages.some(p=>p.id===r.id)) {
      const saved=db.pages[savedPage];
      db.pages[savedPage]={...r,status:'Publicado'};
      try {content=publicPage('/'+r.slug,new URLSearchParams())[1];}
      finally {db.pages[savedPage]=saved;}
    } else content=pageHero(r.heading||r.title||'Título da página',r.description,{label:r.title||'Página',image:r.image,action:r.cta&&r.ctaUrl?btn(r.cta,r.ctaUrl):''})+'<section class="section"><div class="wrap text-content">'+paragraphs(r.body)+'</div></section>';
  }
  dialog.innerHTML='<div class="preview-tools"><b>Pré-visualização</b><div><button type="button" class="btn btn-outline btn-small" data-viewport="desktop">Desktop</button> <button type="button" class="btn btn-outline btn-small" data-viewport="mobile">Mobile</button> <button type="button" class="btn btn-dark btn-small" id="close-preview">Fechar</button></div></div><div class="preview-screen">'+content+'</div>';
  document.body.append(dialog);
  dialog.addEventListener('click',e=>{
    if(e.target.closest('#close-preview'))dialog.close();
    const v=e.target.closest('[data-viewport]');
    if(v)dialog.classList.toggle('mobile-preview',v.dataset.viewport==='mobile');
    if(e.target.closest('a, [data-share]')){e.preventDefault();e.stopPropagation();}
  });
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}
function exportRecords(section) {
  const m=modules[section];
  const columns=section==='crm'?[['Organização','org'],['Responsável','name'],['Serviço','service'],['Etapa','stage'],['E-mail','email']]:m?.columns;
  if(!columns||!canVisit(section))return;
  const rows=section==='crm'?db.leads:db[m.key];
  const quote=(v)=>{
    let t=String(v??'');
    if (/^[=+@\-\t\r]/.test(t))t="'"+t;
    return '"'+t.replaceAll('"','""')+'"';
  };
  const lines=[columns.map(x=>x[0]),...rows.map(r=>columns.map(([,k])=>typeof k==='function'?k(r):r[k]))];
  downloadText('wise-teste-'+section+'.csv','\uFEFF'+lines.map(row=>row.map(quote).join(';')).join('\r\n'),'text/csv');
}
function moveLead(lead,stage) {
  if(!stages.includes(stage)||lead.stage===stage)return;
  lead.history.unshift({type:'Alteração de etapa',text:lead.stage+' → '+stage,date:new Date().toISOString()});
  lead.stage=stage;
  addLog('Etapa de lead de teste atualizada');
}
function bindAdmin(path,q) {
  const [, ,section='',recordId]=path.split('/');
  const form=document.querySelector('#admin-login');
  form?.addEventListener('submit',e=>{
    e.preventDefault();
    const role=new FormData(form).get('role');
    if(!roles.includes(role))return;
    setRole(role);navigate(path,{replace:true});
  });
  document.querySelector('#logout')?.addEventListener('click',()=>{setRole('');navigate('/admin');});
  const menu=document.querySelector('#admin-menu');
  const closeMenu=document.querySelector('#close-admin-menu');
  function toggleAdminMenu(open) {
    if (!menu) return;
    menu.setAttribute('aria-expanded',String(open));
    document.querySelector('#admin-sidebar').classList.toggle('open',open);
    if(open)closeMenu?.focus();else menu.focus();
  }
  menu?.addEventListener('click',()=>toggleAdminMenu(menu.getAttribute('aria-expanded')!=='true'));
  closeMenu?.addEventListener('click',()=>toggleAdminMenu(false));
  document.querySelector('#admin-sidebar')?.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true')toggleAdminMenu(false);});
  const search=document.querySelector('.table-toolbar input[name=search]');
  search?.addEventListener('input',()=>{
    const word=search.value.toLowerCase().trim();
    const items=[...document.querySelectorAll('[data-search]')];
    for(const item of items)item.hidden=!item.dataset.search.includes(word);
    const noResults=document.querySelector('#table-empty');
    if(noResults)noResults.hidden=!items.length||items.some(x=>!x.hidden);
  });
  document.querySelectorAll('[data-export]').forEach(b=>b.addEventListener('click',()=>exportRecords(b.dataset.export)));
  const dash=document.querySelector('#dashboard-filters');
  dash?.addEventListener('change',()=>navigate('/admin?'+new URLSearchParams(new FormData(dash)),{replace:true,focus:false}));
  document.querySelectorAll('[data-move]').forEach(select=>select.addEventListener('change',()=>{
    const lead=db.leads.find(x=>x.id===select.dataset.move);
    if(!lead||!canEdit('pipeline'))return;
    moveLead(lead,select.value);saveData();render();notify('Etapa atualizada.');
  }));
  const leadForm=document.querySelector('#lead-form');
  leadForm?.addEventListener('submit',e=>{
    e.preventDefault();
    const lead=db.leads.find(x=>x.id===leadForm.dataset.id);
    if(!lead||!canEdit('crm'))return;
    const {stage,...values}=Object.fromEntries(new FormData(leadForm));
    moveLead(lead,stage);Object.assign(lead,values);saveData();render();notify('Qualificação salva.');
  });
  const activityForm=document.querySelector('#activity-form');
  activityForm?.addEventListener('submit',e=>{
    e.preventDefault();
    const lead=db.leads.find(x=>x.id===activityForm.dataset.id);
    if(!lead||!canEdit('crm'))return;
    const {type,text,due}=Object.fromEntries(new FormData(activityForm));
    lead.history.unshift({type,text:text.trim()+(due?' · Previsto para '+dateLabel(due):''),date:new Date().toISOString()});
    addLog('Atividade de teste registrada no CRM');saveData();render();notify('Atividade registrada.');
  });
  const edit=document.querySelector('#record-form');
  if (edit&&canEdit(section)) {
    const m=modules[section];
    if(section==='paginas'&&seed.pages.some(p=>p.id===recordId))edit.elements.namedItem('slug').readOnly=true;
    document.querySelector('#preview-record')?.addEventListener('click',()=>previewRecord(section,formRecord(edit,m).r));
    edit.addEventListener('submit',e=>{
      e.preventDefault();
      const {r,original}=formRecord(edit,m);
      const error=recordError(section,m,r,original);
      if(error)return notify(error);
      if(['paginas','projetos','blog'].includes(section))snapshot(original);
      if(original)Object.assign(original,r);else {r.id=id();db[m.key].unshift(r);}
      addLog((original?'Atualização':'Novo registro')+' · '+m.name);
      saveData();navigate(adminUrl(section+'/'+encodeURIComponent(r.id)),{replace:!!original});notify('Alterações salvas neste navegador.');
    });
    document.querySelectorAll('[data-restore]').forEach(b=>b.addEventListener('click',()=>{
      const original=db[m.key].find(x=>x.id===recordId);
      const previous=db.versions[recordId]?.[Number(b.dataset.restore)]?.record;
      if(!original||!previous)return;
      const error=recordError(section,m,previous,original);
      if(error)return notify(error);
      snapshot(original);
      db[m.key][db[m.key].indexOf(original)]=structuredClone(previous);
      addLog('Versão restaurada · '+m.name);saveData();render();notify('Versão restaurada.');
    }));
  }
  const integration=document.querySelector('#integration-test');
  integration?.addEventListener('click',()=>{
    const record=db.integrations.find(x=>x.id===integration.dataset.record);
    if(!record||!canEdit('integracoes'))return;
    record.lastTest=new Date().toISOString();
    record.result=record.endpoint?'Endpoint de exemplo registrado':'Endpoint de exemplo ausente';
    record.logs=[{date:record.lastTest,text:record.result},...(record.logs||[])].slice(0,20);
    addLog('Verificação simulada · '+record.title);saveData();render();notify('Verificação simulada registrada.');
  });
  if(section!=='configuracoes'||!canEdit(section))return;
  const cfg=document.querySelector('#settings-form');
  cfg?.addEventListener('submit',e=>{
    e.preventDefault();
    const values=Object.fromEntries(new FormData(cfg));
    if(values.instagram&&!href(values.instagram,''))return notify('Use uma URL HTTPS para o Instagram.');
    if(values.whatsapp&&!/^\+?\d{10,15}$/.test(values.whatsapp))return notify('Use apenas números e, opcionalmente, + no WhatsApp.');
    if(values.nav.split('\n').filter(x=>x.trim()).some(l=>{const [t,u]=l.split('|').map(x=>x.trim());return !t||!href(u,'');}))return notify('Use o formato Nome|/endereco para cada item do menu.');
    Object.assign(db.settings,values);addLog('Configurações gerais atualizadas');saveData();render();notify('Configurações salvas.');
  });
  const indicators=document.querySelector('#indicator-form');
  indicators?.addEventListener('submit',e=>{
    e.preventDefault();const data=new FormData(indicators);
    for(const x of db.indicators){x.value=data.get(x.id).trim();x.note=data.get(x.id+'-note').trim();}
    addLog('Indicadores públicos atualizados');saveData();render();notify('Indicadores salvos.');
  });
  const redirect=document.querySelector('#redirect-form');
  redirect?.addEventListener('submit',e=>{
    e.preventDefault();
    const {source,target}=Object.fromEntries(new FormData(redirect));
    const valid=(p)=>/^\/[a-z0-9][a-z0-9/-]*$/.test(p)&&!p.startsWith('/admin')&&!p.endsWith('/')&&!p.includes('//');
    if(!valid(source)||!(target==='/'||valid(target))||source===target||db.redirects.some(r=>r.source===source||r.source===target||r.target===source))return notify('Use caminhos internos distintos, sem regras encadeadas.');
    db.redirects.unshift({id:id(),source,target,status:'Ativo'});addLog('Redirecionamento registrado');saveData();render();notify('Redirecionamento salvo.');
  });
  document.querySelectorAll('[data-toggle-redirect]').forEach(b=>b.addEventListener('click',()=>{
    const r=db.redirects.find(x=>x.id===b.dataset.toggleRedirect);
    if(!r)return;
    r.status=r.status==='Ativo'?'Desativado':'Ativo';addLog('Situação de redirecionamento atualizada');saveData();render();notify('Regra atualizada.');
  }));
}
