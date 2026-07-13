import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle, ArrowRight, BarChart3, CakeSlice, Camera, Check, CheckCircle2,
  ChevronDown, ChevronRight, ClipboardCheck, Clock3, Factory, FileCheck2, Gauge,
  Layers3, Menu, Play, ShieldCheck, Store,
  Snowflake, TrendingUp, X,
} from 'lucide-react'
import './landing.css'

const LEAD_DESTINATION = 'https://wa.me/5591991566772?text='

const benefits = [
  {
    icon: ClipboardCheck,
    label: 'EFICIÊNCIA OPERACIONAL',
    title: 'Reduza falhas, esquecimentos e retrabalho.',
    text: 'Transforme processos críticos em rotinas claras por setor, etapa, unidade e turno. A equipe sabe o que fazer e a operação perde menos tempo corrigindo o que poderia ter sido evitado.',
  },
  {
    icon: Camera,
    label: 'QUALIDADE QUE SE COMPROVA',
    title: 'Proteja o padrão que sustenta a sua marca.',
    text: 'Fotos, observações, horário e responsável comprovam a execução. Você identifica desvios com contexto e preserva a qualidade antes que a falha chegue ao produto ou ao cliente.',
  },
  {
    icon: TrendingUp,
    label: 'CRESCIMENTO COM CONTROLE',
    title: 'Cresça sem multiplicar o caos.',
    text: 'Replique o mesmo padrão entre equipes, turnos e unidades. Acompanhe atrasos, não conformidades e desempenho em uma visão executiva preparada para orientar decisões.',
  },
]

const audiences = [
  { icon: Store, title: 'Restaurantes e redes', text: 'Reduza variações entre turnos e unidades em abertura, cozinha, salão, atendimento e fechamento.' },
  { icon: CakeSlice, title: 'Padarias e confeitarias', text: 'Proteja produtividade e qualidade acompanhando produção, validade, exposição e higiene.' },
  { icon: Snowflake, title: 'Sorveterias, açaí e sobremesas', text: 'Evite desvios em temperatura, estoque, montagem e atendimento com execução comprovada.' },
  { icon: Factory, title: 'Produção de alimentos', text: 'Ganhe rastreabilidade nas etapas produtivas, controles de qualidade, estoque e expedição.' },
]

const comparisonRows = [
  ['Você descobre o desvio depois que ele já gerou perda de produto, retrabalho ou reclamação.', 'Atrasos e não conformidades ficam visíveis enquanto ainda existe tempo para corrigir a rota.'],
  ['Cada turno executa de um jeito e o resultado muda conforme quem está trabalhando.', 'Modelos e agendamentos levam o mesmo padrão para cada equipe, unidade e etapa da produção.'],
  ['A gestão cobra por mensagens, recebe respostas soltas e continua sem uma visão confiável.', 'O painel consolida o andamento por rotina, setor, responsável e unidade em um só lugar.'],
  ['A tarefa aparece como concluída, mas ninguém consegue comprovar como foi executada.', 'Foto, observação, data e responsável criam um histórico rastreável para decidir com segurança.'],
]

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`mc-brand ${light ? 'mc-brand-light' : ''}`} href="#top" aria-label="Manga Check — início">
      <span className="mc-brand-mark"><ClipboardCheck size={21} strokeWidth={2.4} /></span>
      <span><strong>Manga Check</strong><small>Padronização operacional</small></span>
    </a>
  )
}

function DashboardPreview() {
  const tasks = [
    ['07:00', 'Abertura da Cozinha', 'Cozinha · Ana Beatriz', '100%', 'done'],
    ['08:00', 'Abertura do Salão', 'Salão · Lorenzo', '100%', 'done'],
    ['12:00', 'Controle de Temperatura', 'Cozinha · Nívea', '65%', 'progress'],
    ['22:30', 'Fechamento do Salão e Caixa', 'Salão · Márcia', '0%', 'late'],
  ]

  return (
    <div className="mc-dashboard" aria-label="Prévia do painel executivo Manga Check">
      <aside className="mc-dash-sidebar">
        <div className="mc-mini-brand"><ClipboardCheck size={16} /><span>Manga Check</span></div>
        <div className="mc-side-active"><BarChart3 size={14} /><span>Painel executivo</span></div>
        <div><FileCheck2 size={14} /><span>Meus checklists</span></div>
        <div><AlertTriangle size={14} /><span>Não conformidades</span></div>
        <small>CONFIGURAÇÃO</small>
        <div><Layers3 size={14} /><span>Modelos</span></div>
        <div><Clock3 size={14} /><span>Agendamentos</span></div>
      </aside>
      <div className="mc-dash-main">
        <div className="mc-dash-top">
          <div><span>VISÃO GERAL</span><h3>Boa tarde, Francisco</h3><p>Restaurante Sabor do Pará</p></div>
          <div className="mc-score"><Gauge size={15} /><span><small>SCORE GERAL</small><b>90%</b></span></div>
        </div>
        <div className="mc-kpis">
          <div className="dark"><span>AGENDADOS</span><strong>80</strong><small>no período</small></div>
          <div><span>NÃO INICIADO</span><strong>9</strong><small>11% do total</small></div>
          <div className="amber"><span>EM ANDAMENTO</span><strong>3</strong><small>4% do total</small></div>
          <div className="red"><span>ATRASADO</span><strong>13</strong><small>requer atenção</small></div>
        </div>
        <div className="mc-dash-content">
          <div className="mc-task-panel">
            <div className="mc-panel-title"><span><b>Checklists do dia</b><small>3 de 5 concluídos</small></span><em>Ver todos <ChevronRight size={12} /></em></div>
            {tasks.map(([time, title, detail, value, state]) => (
              <div className="mc-task" key={title}>
                <b>{time}</b><span><strong>{title}</strong><small>{detail}</small></span>
                <i><em className={state} style={{ width: value }} /></i><small>{value}</small>
                <span className={`mc-task-state ${state}`}>{state === 'done' ? <Check size={11} /> : state === 'late' ? '!' : ''}</span>
              </div>
            ))}
          </div>
          <div className="mc-rate-panel">
            <b>Taxa de conclusão</b><small>Finalização no período</small>
            <div className="mc-donut"><span><strong>69%</strong><small>concluído</small></span></div>
            <p><span><i className="green" /> Finalizados</span><b>55</b></p>
            <p><span><i /> Pendentes</span><b>25</b></p>
          </div>
        </div>
      </div>
      <div className="mc-float-card mc-float-one"><CheckCircle2 size={19} /><span><b>Checklist concluído</b><small>Abertura da cozinha · agora</small></span></div>
      <div className="mc-float-card mc-float-two"><TrendingUp size={19} /><span><b>+12% de pontualidade</b><small>Comparado ao mês anterior</small></span></div>
    </div>
  )
}

function PhonePreview() {
  return (
    <div className="mc-phone-scene">
      <div className="mc-phone-note top"><CheckCircle2 size={18} /><span><b>Evidência registrada</b><small>Foto vinculada ao item</small></span></div>
      <div className="mc-phone">
        <div className="mc-phone-notch" />
        <div className="mc-phone-screen">
          <div className="mc-mobile-head"><span>09:41</span><b>Manga Check</b><span>•••</span></div>
          <div className="mc-mobile-title"><span>CHECKLIST EM ANDAMENTO</span><h4>Abertura da Cozinha</h4><p>Cozinha · Unidade Centro</p></div>
          <div className="mc-mobile-progress"><span><b>Progresso</b><em>5 de 8</em></span><i><em /></i></div>
          <div className="mc-mobile-item done"><span><Check size={14} /></span><div><b>Higienização das bancadas</b><small>Conforme · com foto</small></div><Camera size={15} /></div>
          <div className="mc-mobile-item done"><span><Check size={14} /></span><div><b>Temperatura dos freezers</b><small>Conforme · -18 °C</small></div><ChevronRight size={15} /></div>
          <div className="mc-mobile-item current"><span>6</span><div><b>Validade dos insumos</b><small>Selecione uma resposta</small></div><ChevronRight size={15} /></div>
          <div className="mc-mobile-item"><span>7</span><div><b>Organização do estoque</b><small>Aguardando</small></div><ChevronRight size={15} /></div>
          <button><Camera size={16} /> Adicionar evidência</button>
        </div>
      </div>
      <div className="mc-phone-note bottom"><ShieldCheck size={18} /><span><b>Registro protegido</b><small>Data, hora e responsável</small></span></div>
    </div>
  )
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      'NOVA SOLICITAÇÃO — MANGA CHECK', '',
      `Nome: ${data.get('nome')}`,
      `Empresa: ${data.get('empresa')}`,
      `Cargo: ${data.get('cargo')}`,
      `Cidade/UF: ${data.get('localizacao')}`,
      `Telefone: ${data.get('telefone')}`,
      `E-mail: ${data.get('email')}`,
      `Tipo de operação: ${data.get('tipo')}`,
      `Número de unidades: ${data.get('unidades')}`,
      `Principal desafio: ${data.get('desafio')}`,
      '', 'Solicitação: agendar uma demonstração personalizada do Manga Check.',
    ].join('\n')
    setSubmitted(true)
    window.open(LEAD_DESTINATION + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="mc-site" id="top">
      <header className="mc-header">
        <div className="mc-container mc-nav">
          <Brand />
          <nav className={menuOpen ? 'open' : ''}>
            <a href="#plataforma" onClick={() => setMenuOpen(false)}>Plataforma</a>
            <a href="#beneficios" onClick={() => setMenuOpen(false)}>Benefícios</a>
            <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
            <a href="#segmentos" onClick={() => setMenuOpen(false)}>Para quem é</a>
          </nav>
          <div className="mc-nav-actions">
            <Link to="/app" className="mc-login">Entrar</Link>
            <a className="mc-button mc-button-sm" href="#contato">Agendar demonstração <ArrowRight size={16} /></a>
            <button className="mc-menu" aria-label="Abrir menu" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="mc-hero">
          <div className="mc-hero-grid" />
          <div className="mc-container mc-hero-layout">
            <div className="mc-hero-copy">
              <div className="mc-kicker"><span /> INTELIGÊNCIA OPERACIONAL PARA QUEM PRODUZ E SERVE ALIMENTOS</div>
              <h1>Menos perdas.<br />Mais padrão.<br /><em>Mais margem para crescer.</em></h1>
              <p>O Manga Check transforma rotinas em execução comprovada para você reduzir falhas, proteger a qualidade e identificar onde agir antes que o desvio chegue ao caixa ou ao cliente.</p>
              <div className="mc-hero-actions">
                <a href="#contato" className="mc-button">Quero ver uma demonstração <ArrowRight size={18} /></a>
                <a href="#plataforma" className="mc-text-button"><span><Play size={14} fill="currentColor" /></span> Conhecer a plataforma</a>
              </div>
              <div className="mc-demo-note"><Check size={15} /> Demonstração personalizada, objetiva e sem compromisso</div>
              <div className="mc-hero-proof">
                <div><CheckCircle2 size={17} /><span><b>Menos falhas e retrabalho</b><small>Desvios visíveis em tempo de agir</small></span></div>
                <div><ShieldCheck size={17} /><span><b>Qualidade consistente</b><small>Execução comprovada em cada etapa</small></span></div>
              </div>
            </div>
            <div className="mc-hero-visual">
              <div className="mc-hero-photo">
                <img src="/images/manga-check-gestao-operacional.webp" alt="Gestora acompanhando uma operação profissional de alimentos com o Manga Check" />
                <div className="mc-photo-status"><span><i /> OPERAÇÃO ACOMPANHADA</span><b>Visão em tempo real</b></div>
              </div>
              <div className="mc-hero-dashboard"><DashboardPreview /></div>
            </div>
          </div>
          <div className="mc-container mc-trust-bar">
            <span>RESULTADO OPERACIONAL QUE SE SUSTENTA</span>
            <div><b><ClipboardCheck size={18} /> Menos falhas</b><b><Gauge size={18} /> Mais eficiência</b><b><ShieldCheck size={18} /> Qualidade consistente</b><b><TrendingUp size={18} /> Escala previsível</b></div>
          </div>
        </section>

        <section className="mc-problem">
          <div className="mc-container mc-problem-grid">
            <div><span className="mc-section-number">01 — O CUSTO INVISÍVEL</span><h2>Todo desvio não visto<br /><em>cobra um preço.</em></h2></div>
            <div className="mc-problem-copy"><p>Uma temperatura não conferida, uma etapa pulada ou um padrão que muda entre turnos pode virar desperdício, retrabalho e perda de confiança.</p><p>O Manga Check encurta a distância entre o desvio, a descoberta e a ação.</p></div>
            <div className="mc-problem-list">
              <span><i>01</i> Desperdício que aparece no custo sem revelar a causa</span>
              <span><i>02</i> Retrabalho que consome tempo e produtividade da equipe</span>
              <span><i>03</i> Qualidade que varia entre pessoas, turnos e unidades</span>
            </div>
          </div>
        </section>

        <section className="mc-operation-proof" aria-label="Manga Check na rotina da operação">
          <div className="mc-container mc-operation-proof-grid">
            <div className="mc-operation-photo">
              <img src="/images/manga-check-equipe-producao.webp" alt="Equipe de produção de alimentos conferindo uma rotina pelo celular" loading="lazy" />
              <div className="mc-operation-photo-tag"><CheckCircle2 size={18} /><span><b>Padrão na rotina</b><small>Simples para a equipe executar</small></span></div>
            </div>
            <div className="mc-operation-copy">
              <span className="mc-section-number">DO PROCESSO AO RESULTADO</span>
              <h2>Seu processo só gera resultado<br /><em>quando é executado.</em></h2>
              <p>O Manga Check conecta quem define o padrão, quem executa e quem toma decisões. A rotina sai do papel, ganha evidência e se transforma em informação útil para a gestão.</p>
              <div className="mc-operation-points">
                <span><Check size={16} /> O padrão certo chega à equipe no momento da execução</span>
                <span><Check size={16} /> A evidência mostra o que aconteceu, sem achismo</span>
                <span><Check size={16} /> A liderança concentra energia nos desvios que importam</span>
              </div>
              <a href="#contato" className="mc-inline-cta">Ver como funciona na minha operação <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="mc-platform" id="plataforma">
          <div className="mc-container">
            <div className="mc-heading mc-heading-light"><div><span className="mc-eyebrow">DECISÃO ANTES DO PREJUÍZO</span><h2>Veja onde o resultado está escapando.<br /><em>E aja a tempo.</em></h2></div><p>Da tarefa no celular à visão executiva: acompanhe o que está no padrão, o que atrasou e onde a gestão precisa atuar.</p></div>
            <DashboardPreview />
            <div className="mc-platform-tags"><span><CheckCircle2 size={16} /> Status em tempo real</span><span><CheckCircle2 size={16} /> Score de execução</span><span><CheckCircle2 size={16} /> Relatórios em PDF</span><span><CheckCircle2 size={16} /> Visão por setor e equipe</span></div>
          </div>
        </section>

        <section className="mc-benefits" id="beneficios">
          <div className="mc-container">
            <div className="mc-heading"><div><span className="mc-eyebrow">PADRÃO QUE APARECE NO RESULTADO</span><h2>Mais controle na operação.<br /><em>Mais confiança para crescer.</em></h2></div><p>Não é sobre marcar tarefas. É sobre reduzir a variação que compromete eficiência, qualidade e margem.</p></div>
            <div className="mc-benefit-list">
              {benefits.map(({ icon: Icon, label, title, text }, index) => (
                <article key={title}>
                  <span className="mc-benefit-index">0{index + 1}</span>
                  <div className="mc-benefit-icon"><Icon size={24} /></div>
                  <div><span>{label}</span><h3>{title}</h3><p>{text}</p></div>
                  <a href="#contato" aria-label={`Saiba mais sobre ${title}`}><ArrowRight size={18} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mc-turnaround">
          <div className="mc-container">
            <div className="mc-turnaround-head">
              <span className="mc-section-number">02 — A MUDANÇA DE GESTÃO</span>
              <h2>Desvio pequeno vira custo rápido.<br /><em>Visibilidade muda o resultado.</em></h2>
              <p>Quanto antes a gestão enxerga a exceção, maior a chance de proteger produto, tempo, qualidade e margem.</p>
            </div>
            <div className="mc-compare">
              <div className="mc-compare-title muted"><X size={17} /> Sem o Manga Check</div>
              <div className="mc-compare-title positive"><Check size={17} /> Com o Manga Check</div>
              {comparisonRows.map(([without, withProduct]) => (
                <div className="mc-compare-row" key={without}>
                  <div><span><X size={14} /></span><p>{without}</p></div>
                  <div><span><Check size={14} /></span><p>{withProduct}</p></div>
                </div>
              ))}
            </div>
            <div className="mc-compare-cta"><p><b>O resultado:</b> menos surpresa, menos desperdício de energia e mais previsibilidade para crescer.</p><a href="#contato">Quero encontrar meus gargalos <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="mc-mobile-section" id="como-funciona">
          <div className="mc-container mc-mobile-layout">
            <PhonePreview />
            <div className="mc-mobile-copy">
              <span className="mc-section-number">03 — ADOÇÃO SEM COMPLICAÇÃO</span>
              <h2>Simples para quem faz.<br /><em>Valioso para quem decide.</em></h2>
              <p>A equipe executa pelo celular, item por item, e registra a evidência. A liderança recebe uma visão organizada para agir sem transformar gestão em cobrança constante.</p>
              <div className="mc-steps">
                <div><span>1</span><div><b>Configure</b><p>Transforme seus padrões em modelos por área, turno e unidade.</p></div></div>
                <div><span>2</span><div><b>Agende</b><p>Defina horários, recorrências e responsáveis pela execução.</p></div></div>
                <div><span>3</span><div><b>Acompanhe</b><p>Veja atrasos, evidências e não conformidades em tempo real.</p></div></div>
                <div><span>4</span><div><b>Melhore</b><p>Use indicadores para corrigir gargalos e elevar o padrão.</p></div></div>
              </div>
              <a href="#contato" className="mc-button mc-button-dark">Quero ver na prática <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="mc-audience" id="segmentos">
          <div className="mc-container">
            <div className="mc-heading"><div><span className="mc-eyebrow">UMA PLATAFORMA, DIFERENTES OPERAÇÕES</span><h2>O formato muda.<br />A necessidade de <em>padrão, não.</em></h2></div><p>Do atendimento à linha de produção, organize processos repetíveis e acompanhe o que sustenta o resultado de cada operação.</p></div>
            <div className="mc-audience-grid">
              {audiences.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={27} /><h3>{title}</h3><p>{text}</p><span><Check size={14} /> Rotinas personalizáveis</span></article>)}
            </div>
          </div>
        </section>

        <section className="mc-cta-band">
          <div className="mc-container"><div><span>QUANTO CUSTA DESCOBRIR O PROBLEMA TARDE DEMAIS?</span><h2>Transforme rotina operacional<br />em <em>resultado previsível.</em></h2></div><a href="#contato" className="mc-button mc-button-white">Quero encontrar meus gargalos <ArrowRight size={18} /></a></div>
        </section>

        <section className="mc-contact" id="contato">
          <div className="mc-container mc-contact-layout">
            <div className="mc-contact-copy">
              <span className="mc-eyebrow">DEMONSTRAÇÃO ORIENTADA A RESULTADO</span>
              <h2>Veja onde o Manga Check pode gerar<br /><em>mais impacto.</em></h2>
              <p>Vamos partir dos gargalos da sua operação — perdas, atrasos, variação de padrão ou falta de visibilidade — e mostrar como o Manga Check se aplica ao seu cenário.</p>
              <div className="mc-contact-benefits">
                <span><CheckCircle2 size={18} /> Diagnóstico dos processos que mais impactam o resultado</span>
                <span><CheckCircle2 size={18} /> Simulação prática aplicada à sua rotina</span>
                <span><CheckCircle2 size={18} /> Próximos passos claros, sem compromisso</span>
              </div>
              <div className="mc-privacy"><ShieldCheck size={19} /><span>Seus dados serão usados exclusivamente para este contato comercial.</span></div>
            </div>
            <form className="mc-lead-form" onSubmit={submitLead}>
              <div className="mc-form-head"><span>FALE COM UM ESPECIALISTA</span><h3>Agende uma análise da sua operação</h3><p>Conte-nos o cenário. A demonstração será preparada para os seus principais gargalos.</p></div>
              <div className="mc-form-grid">
                <label><span>Nome completo *</span><input name="nome" required placeholder="Como podemos chamar você?" autoComplete="name" /></label>
                <label><span>Empresa ou operação *</span><input name="empresa" required placeholder="Nome do negócio" autoComplete="organization" /></label>
                <label><span>Cargo ou função *</span><select name="cargo" required defaultValue=""><option value="" disabled>Selecione</option><option>Proprietário(a) / Sócio(a)</option><option>Diretor(a) / Gerente geral</option><option>Gerente de operações</option><option>Qualidade / Segurança alimentar</option><option>Outro</option></select></label>
                <label><span>Cidade e estado *</span><input name="localizacao" required placeholder="Ex.: Belém, PA" /></label>
                <label><span>Telefone / WhatsApp *</span><input name="telefone" required type="tel" placeholder="(00) 00000-0000" autoComplete="tel" /></label>
                <label><span>E-mail corporativo *</span><input name="email" required type="email" placeholder="voce@empresa.com" autoComplete="email" /></label>
                <label><span>Tipo de operação *</span><select name="tipo" required defaultValue=""><option value="" disabled>Selecione</option><option>Restaurante / Rede</option><option>Padaria / Confeitaria</option><option>Sorveteria / Açaí / Sobremesas</option><option>Bar / Café / Lanchonete</option><option>Dark kitchen / Cozinha central</option><option>Produção / Indústria de alimentos</option><option>Outro negócio de alimentos</option></select></label>
                <label><span>Número de unidades *</span><select name="unidades" required defaultValue=""><option value="" disabled>Selecione</option><option>1 unidade</option><option>2 a 5 unidades</option><option>6 a 15 unidades</option><option>Mais de 15 unidades</option></select></label>
                <label className="mc-full"><span>Qual é o principal desafio hoje?</span><textarea name="desafio" placeholder="Ex.: garantir o padrão entre turnos, acompanhar atrasos ou reduzir falhas na produção" /></label>
              </div>
              <label className="mc-consent"><input type="checkbox" required /><span>Concordo em receber contato sobre o Manga Check e com o uso dos dados para esta finalidade.</span></label>
              <button className="mc-submit" type="submit">Quero analisar minha operação <ArrowRight size={18} /></button>
              {submitted && <div className="mc-success"><CheckCircle2 size={17} /> Solicitação preparada. Continue o atendimento na nova janela.</div>}
            </form>
          </div>
        </section>

        <section className="mc-faq">
          <div className="mc-container"><div><span className="mc-eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de começar.</h2></div><div className="mc-faq-list">
            {[
              ['O Manga Check funciona no celular?', 'Sim. A equipe executa os checklists pelo celular, enquanto a gestão acompanha pelo painel.'],
              ['É possível adaptar os checklists à minha operação?', 'Sim. Os modelos podem ser personalizados por rotina, setor, etapa produtiva, horário, responsável e unidade.'],
              ['Consigo acompanhar mais de uma unidade?', 'Sim. A plataforma foi estruturada para operações independentes e também para redes multiunidade.'],
              ['Serve para produção de alimentos?', 'Sim. Rotinas de produção, higiene, temperatura, estoque, qualidade e expedição podem ser organizadas e acompanhadas na plataforma.'],
              ['Como funciona a implantação?', 'A configuração inicial é orientada para transformar seus processos atuais em rotinas digitais de forma objetiva.'],
            ].map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}
          </div></div>
        </section>
      </main>

      <footer className="mc-footer">
        <div className="mc-container"><div><Brand light /><p>Padrão operacional que protege o resultado.</p><span className="mc-consulting-signature">Uma solução <b>Manga Consulting</b></span></div><div><b>Produto</b><a href="#plataforma">Plataforma</a><a href="#beneficios">Benefícios</a><a href="#como-funciona">Como funciona</a></div><div><b>Contato</b><a href="#contato">Agendar demonstração</a><Link to="/app">Acessar plataforma</Link></div></div>
        <div className="mc-container mc-footer-bottom"><span>© {new Date().getFullYear()} Manga Check. Todos os direitos reservados.</span><span>Inteligência operacional para quem produz e serve alimentos.</span></div>
      </footer>
    </div>
  )
}
