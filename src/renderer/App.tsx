import { useMemo, useState } from 'react'
import { dataIcon, icon, type IconName } from './icons'
import { mockProjects, mockReferences, mockSlides, templates } from './data'
import type { CarouselProject, Page, Slide } from './types'

const navItems: Array<{ id: Page; label: string; icon: IconName }> = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'create', label: 'Novo carrossel', icon: 'sparkle' },
  { id: 'references', label: 'Referências', icon: 'bookmark' },
  { id: 'projects', label: 'Projetos', icon: 'folder' },
  { id: 'templates', label: 'Templates', icon: 'layers' },
  { id: 'settings', label: 'Configurações', icon: 'settings' }
]

function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [projects, setProjects] = useState<CarouselProject[]>(mockProjects)
  const [activeProject, setActiveProject] = useState<CarouselProject>(mockProjects[0])
  const [toast, setToast] = useState('')
  const [connected, setConnected] = useState(false)

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2800)
  }

  const createProject = () => {
    const newProject: CarouselProject = { id: `project-${Date.now()}`, name: 'Novo carrossel sem título', topic: 'Comece a definir seu tema', updatedAt: 'Agora', slideCount: mockSlides.length, slides: mockSlides.map((slide) => ({ ...slide })) }
    setProjects((items) => [newProject, ...items])
    setActiveProject(newProject)
    setPage('create')
  }

  const updateSlides = (slides: Slide[]) => {
    const updated = { ...activeProject, slides, slideCount: slides.length, updatedAt: 'Agora' }
    setActiveProject(updated)
    setProjects((items) => items.map((item) => item.id === updated.id ? updated : item))
  }

  const openProject = (project: CarouselProject) => {
    setActiveProject(project)
    setPage('create')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">✦</div>
          <div><div className="brand-name">Carousel</div><div className="brand-subtitle">STUDIO</div></div>
        </div>

        <div className="workspace-switcher"><div className="avatar avatar-purple">CS</div><div className="workspace-copy"><strong>Meu workspace</strong><span>Plano pessoal</span></div><span className="chevron">⌄</span></div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav">
          {navItems.map((item) => <button className={`nav-item ${page === item.id ? 'active' : ''}`} key={item.id} onClick={() => item.id === 'create' ? createProject() : setPage(item.id)}>{icon(item.icon)}<span>{item.label}</span>{item.id === 'references' && <span className="nav-count">4</span>}</button>)}
        </nav>

        <div className="sidebar-bottom"><div className="storage-row"><span>Armazenamento</span><span>24%</span></div><div className="storage-bar"><span /></div><button className="help-link" onClick={() => showToast('Central de ajuda em breve')}>{icon('help')} Central de ajuda <span>↗</span></button></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumbs"><span>Carousel Studio</span><span className="slash">/</span><strong>{navItems.find((item) => item.id === page)?.label}</strong></div><div className="topbar-actions"><button className="icon-button" onClick={() => showToast('Nenhuma notificação nova')} aria-label="Notificações">{icon('bell')}<i /></button><div className="profile-chip"><div className="avatar avatar-coral">MC</div><span>Marina Costa</span><span className="chevron">⌄</span></div></div></header>
        <div className="page-wrap">
          {page === 'dashboard' && <Dashboard connected={connected} onConnect={() => { setConnected(true); showToast('Modo mock conectado com sucesso') }} onCreate={createProject} onReferences={() => setPage('references')} onOpenProject={openProject} projects={projects} />}
          {page === 'create' && <Editor project={activeProject} onUpdate={updateSlides} onBack={() => setPage('dashboard')} onToast={showToast} />}
          {page === 'references' && <References onToast={showToast} />}
          {page === 'projects' && <Projects projects={projects} onOpen={openProject} onCreate={createProject} />}
          {page === 'templates' && <Templates onToast={showToast} />}
          {page === 'settings' && <Settings connected={connected} onConnect={() => { setConnected(true); showToast('Modo mock conectado com sucesso') }} />}
        </div>
        {toast && <div className="toast"><span className="toast-check">✓</span>{toast}</div>}
      </main>
    </div>
  )
}

function Dashboard({ connected, onConnect, onCreate, onReferences, onOpenProject, projects }: { connected: boolean; onConnect: () => void; onCreate: () => void; onReferences: () => void; onOpenProject: (project: CarouselProject) => void; projects: CarouselProject[] }) {
  return <div className="dashboard-page fade-in"><div className="hero-row"><div><div className="eyebrow"><span className="eyebrow-dot" /> TERÇA-FEIRA, 26 DE AGOSTO</div><h1>Bom dia, Marina <span className="wave">✧</span></h1><p className="lede">Transforme boas ideias em carrosséis que ficam na memória.</p></div><button className="primary-button" onClick={onCreate}>{icon('plus')} Novo carrossel</button></div>
    <div className="insight-banner"><div className="insight-icon">✦</div><div><strong>Seu próximo carrossel começa aqui.</strong><span>Use o modo mock para explorar o editor ou conecte uma conta profissional para pesquisar referências.</span></div><button className="text-button" onClick={onReferences}>Explorar referências {icon('arrow')}</button></div>
    <section className="section-block"><div className="section-heading"><div><h2>Visão geral</h2><span>Seu espaço criativo em um só lugar.</span></div><button className="period-select">Últimos 30 dias <span>⌄</span></button></div><div className="metric-grid"><Metric label="Carrosséis criados" value="12" change="+18%" iconName="layers" tone="purple" /><Metric label="Exportados" value="08" change="+12%" iconName="download" tone="teal" /><Metric label="Referências salvas" value="24" change="+32%" iconName="bookmark" tone="coral" /><Metric label="Conta conectada" value={connected ? 'Ativa' : 'Mock'} change={connected ? 'Instagram' : 'Modo teste'} iconName="instagram" tone="gold" compact /></div></section>
    <section className="section-block"><div className="section-heading"><div><h2>Projetos recentes</h2><span>Continue de onde parou.</span></div><button className="text-button" onClick={() => onOpenProject(projects[0])}>Ver todos {icon('arrow')}</button></div><div className="project-grid">{projects.slice(0, 2).map((project) => <ProjectCard key={project.id} project={project} onClick={() => onOpenProject(project)} />)}<button className="new-project-card" onClick={onCreate}><span className="new-project-icon">+</span><strong>Começar algo novo</strong><span>Crie um carrossel do zero</span></button></div></section>
    <section className="section-block"><div className="section-heading"><div><h2>Referências recentes</h2><span>Inspiração organizada, criação original.</span></div><button className="text-button" onClick={onReferences}>Ver referências {icon('arrow')}</button></div><div className="reference-strip">{mockReferences.slice(0, 3).map((ref) => <ReferenceMini key={ref.id} reference={ref} />)}</div></section>
  </div>
}

function Metric({ label, value, change, iconName, tone, compact }: { label: string; value: string; change: string; iconName: IconName; tone: string; compact?: boolean }) { return <div className="metric-card"><div className={`metric-icon ${tone}`}>{icon(iconName)}</div><div className="metric-copy"><span>{label}</span><strong className={compact ? 'metric-small' : ''}>{value}</strong><small className={tone === 'gold' ? 'neutral' : ''}>{tone !== 'gold' && '↗ '}{change}</small></div></div> }

function ProjectCard({ project, onClick }: { project: CarouselProject; onClick: () => void }) { return <button className="project-card" onClick={onClick}><div className="project-preview"><div className="mini-slide mini-a">{project.slides[0]?.title}</div><div className="mini-slide mini-b">{project.slides[1]?.title}</div><div className="mini-slide mini-c">{project.slides[2]?.title}</div><span className="slide-count">{project.slideCount} slides</span></div><div className="project-card-copy"><strong>{project.name}</strong><span>{project.topic}</span><small>{project.updatedAt} <i>·</i> {project.slideCount} slides</small></div></button> }

function ReferenceMini({ reference }: { reference: typeof mockReferences[number] }) { return <div className="reference-mini"><div className="reference-art" style={{ background: reference.gradient }}><span className="reference-type">{reference.type === 'CAROUSEL_ALBUM' ? '▧' : reference.type === 'VIDEO' ? '▶' : '□'}</span><span className="reference-art-text">{reference.username.slice(1, 8)}</span></div><div><strong>{reference.username}</strong><span>{reference.likes} curtidas</span></div></div> }

function Editor({ project, onUpdate, onBack, onToast }: { project: CarouselProject; onUpdate: (slides: Slide[]) => void; onBack: () => void; onToast: (message: string) => void }) {
  const [selectedId, setSelectedId] = useState(project.slides[0]?.id)
  const selected = project.slides.find((slide) => slide.id === selectedId) ?? project.slides[0]
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content')
  const [zoom, setZoom] = useState(0.43)
  const updateSelected = (patch: Partial<Slide>) => onUpdate(project.slides.map((slide) => slide.id === selected?.id ? { ...slide, ...patch } : slide))
  const addSlide = () => { const newSlide: Slide = { id: `slide-${Date.now()}`, order: project.slides.length + 1, role: 'content', eyebrow: `0${project.slides.length + 1} — NOVA IDEIA`, title: 'Uma nova ideia começa aqui', body: 'Escreva uma mensagem curta, clara e original para este slide.', background: 'linear-gradient(145deg, #302952 0%, #181622 100%)', accent: '#c4b7ff' }; onUpdate([...project.slides, newSlide]); setSelectedId(newSlide.id) }
  const removeSelected = () => { if (project.slides.length <= 2) { onToast('Um carrossel precisa ter pelo menos 2 slides'); return } const slides = project.slides.filter((slide) => slide.id !== selected?.id).map((slide, index) => ({ ...slide, order: index + 1 })); onUpdate(slides); setSelectedId(slides[0].id) }
  return <div className="editor-page fade-in"><div className="editor-topline"><button className="back-button" onClick={onBack}>{icon('back')} Voltar aos projetos</button><div className="editor-actions"><span className="saved-status">● Salvo agora</span><button className="secondary-button" onClick={() => onToast('Projeto salvo localmente')}>{icon('save')} Salvar</button><button className="primary-button small" onClick={() => onToast('Exportação disponível na próxima etapa')}>{icon('download')} Exportar</button></div></div><div className="editor-heading"><div><div className="eyebrow">EDITOR DE CARROSSEL</div><h1>{project.name}</h1><p>Conteúdo original <span>·</span> {project.slides.length} slides <span>·</span> Atualizado agora</p></div><button className="more-button">•••</button></div>
    <div className="editor-workspace"><div className="slides-panel"><div className="panel-heading"><strong>Slides</strong><span>{project.slides.length}/10</span></div><div className="slide-list">{project.slides.map((slide, index) => <button className={`slide-thumb ${selected?.id === slide.id ? 'selected' : ''}`} key={slide.id} onClick={() => setSelectedId(slide.id)}><span className="thumb-number">{String(index + 1).padStart(2, '0')}</span><div className="thumb-canvas" style={{ background: slide.background, color: slide.accent }}><small>{slide.eyebrow}</small><b>{slide.title}</b></div></button>)}</div><button className="add-slide" onClick={addSlide}>{icon('plus')} Adicionar slide</button></div>
      <div className="canvas-area"><div className="canvas-toolbar"><div className="canvas-toolbar-left"><button className="toolbar-button">{icon('undo')}</button><button className="toolbar-button disabled">{icon('redo')}</button><span className="toolbar-divider" /><button className="toolbar-button">{icon('desktop')}</button><span className="toolbar-label">Prévia mobile</span></div><div className="zoom-control"><button onClick={() => setZoom(Math.max(.3, zoom - .05))}>−</button><span>{Math.round(zoom * 100)}%</span><button onClick={() => setZoom(Math.min(.6, zoom + .05))}>+</button></div></div><div className="canvas-stage"><div className="slide-canvas" style={{ background: selected?.background, color: selected?.accent, transform: `scale(${zoom})` }}><div className="canvas-noise" /><div className="canvas-content"><span className="canvas-eyebrow">{selected?.eyebrow}</span><h2>{selected?.title}</h2><p>{selected?.body}</p></div><span className="canvas-index">{String(selected?.order).padStart(2, '0')} / {String(project.slides.length).padStart(2, '0')}</span><span className="canvas-brand">CAROUSEL<span>STUDIO</span></span></div></div><div className="canvas-hint">Arraste elementos para posicionar <span>·</span> Use a barra lateral para editar</div></div>
      <div className="properties-panel"><div className="properties-tabs"><button className={activeTab === 'content' ? 'active' : ''} onClick={() => setActiveTab('content')}>{icon('type')} Conteúdo</button><button className={activeTab === 'design' ? 'active' : ''} onClick={() => setActiveTab('design')}>{icon('palette')} Design</button></div>{activeTab === 'content' && selected && <div className="properties-content"><label>Etiqueta <input value={selected.eyebrow ?? ''} onChange={(event) => updateSelected({ eyebrow: event.target.value })} /></label><label>Título <textarea className="title-input" value={selected.title} onChange={(event) => updateSelected({ title: event.target.value })} /></label><label>Texto de apoio <textarea value={selected.body} onChange={(event) => updateSelected({ body: event.target.value })} /></label><div className="field-row"><label>Alinhamento <select defaultValue="left"><option value="left">Esquerda</option><option value="center">Centro</option></select></label><label>Tamanho <select defaultValue="Grande"><option>Grande</option><option>Médio</option><option>Pequeno</option></select></label></div><div className="property-divider" /><button className="delete-button" onClick={removeSelected}>{icon('trash')} Remover slide</button></div>}{activeTab === 'design' && selected && <div className="properties-content"><label>Fundo <div className="color-field"><span className="color-dot" style={{ background: selected.background }} /><input value={selected.background} onChange={(event) => updateSelected({ background: event.target.value })} /></div></label><label>Cor de destaque <div className="color-field"><span className="color-dot" style={{ background: selected.accent }} /><input value={selected.accent} onChange={(event) => updateSelected({ accent: event.target.value })} /></div></label><div className="design-note"><div>{icon('sparkle')}</div><strong>Design guiado</strong><span>Todos os templates usam contraste e margens seguras para leitura no celular.</span></div></div>}</div>
    </div>
  </div>
}

function References({ onToast }: { onToast: (message: string) => void }) { const [query, setQuery] = useState(''); const [searched, setSearched] = useState(false); return <div className="references-page fade-in"><div className="page-intro"><div><div className="eyebrow"><span className="eyebrow-dot" /> MODO MOCK ATIVO</div><h1>Referências</h1><p>Pesquise perfis profissionais e organize repertório para criar algo só seu.</p></div><button className="secondary-button" onClick={() => onToast('As referências já estão atualizadas')}>{icon('refresh')} Atualizar</button></div><div className="search-box"><div className="search-icon">⌕</div><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Digite um nome de usuário, ex: @studio.norte" onKeyDown={(event) => event.key === 'Enter' && setSearched(true)} /><button className="primary-button small" onClick={() => setSearched(true)}>Pesquisar {icon('arrow')}</button></div>{searched && <div className="search-result"><div className="avatar avatar-sand">SN</div><div><strong>@{query.replace('@', '') || 'studio.norte'}</strong><span>Perfil profissional · 42 publicações disponíveis</span></div><span className="available">Disponível pela API mock</span></div>}<div className="section-heading references-heading"><div><h2>Publicações salvas</h2><span>4 referências · fonte oficial simulada</span></div><div className="filter-pills"><button className="active">Todas</button><button>Imagem</button><button>Carrossel</button></div></div><div className="reference-grid">{mockReferences.map((ref) => <div className="reference-card" key={ref.id}><div className="reference-large-art" style={{ background: ref.gradient }}><span className="reference-type">{ref.type === 'CAROUSEL_ALBUM' ? '▧ Carrossel' : ref.type === 'VIDEO' ? '▶ Vídeo' : '□ Imagem'}</span><strong>{ref.username.slice(1)}</strong><span className="reference-caption">{ref.caption}</span></div><div className="reference-card-footer"><div><strong>{ref.username}</strong><span>{ref.likes} curtidas</span></div><button className="save-reference" onClick={() => onToast('Referência salva no seu workspace')}>{icon('bookmark')}</button></div><button className="open-instagram" onClick={() => onToast('Abrir no Instagram — link preservado no modo real')}>Abrir no Instagram ↗</button></div>)}</div></div> }

function Projects({ projects, onOpen, onCreate }: { projects: CarouselProject[]; onOpen: (project: CarouselProject) => void; onCreate: () => void }) { return <div className="projects-page fade-in"><div className="page-intro"><div><div className="eyebrow">SEU WORKSPACE</div><h1>Projetos</h1><p>Todos os seus carrosséis, em um só lugar.</p></div><button className="primary-button" onClick={onCreate}>{icon('plus')} Novo carrossel</button></div><div className="project-grid project-grid-large">{projects.map((project) => <ProjectCard key={project.id} project={project} onClick={() => onOpen(project)} />)}<button className="new-project-card" onClick={onCreate}><span className="new-project-icon">+</span><strong>Começar algo novo</strong><span>Crie um carrossel do zero</span></button></div></div> }

function Templates({ onToast }: { onToast: (message: string) => void }) { return <div className="templates-page fade-in"><div className="page-intro"><div><div className="eyebrow">SISTEMA VISUAL</div><h1>Templates</h1><p>Escolha um ponto de partida. A identidade final ainda é sua.</p></div><button className="secondary-button" onClick={() => onToast('Editor de templates personalizados em breve')}>{icon('plus')} Criar template</button></div><div className="template-grid">{templates.map((template) => <button className="template-card" key={template.name} onClick={() => onToast(`${template.name} selecionado para o próximo carrossel`)}><div className={`template-preview ${template.className}`}><span className="template-preview-label">CAROUSEL<br /><b>STUDIO</b></span><strong>{template.name.slice(0, 3).toUpperCase()}</strong><i style={{ background: template.color }} /></div><div className="template-card-copy"><strong>{template.name}</strong><span>{template.description}</span><small>Usar template {icon('arrow')}</small></div></button>)}</div></div> }

function Settings({ connected, onConnect }: { connected: boolean; onConnect: () => void }) { return <div className="settings-page fade-in"><div className="page-intro"><div><div className="eyebrow">PREFERÊNCIAS</div><h1>Configurações</h1><p>Controle sua conta, integrações e experiência no Carousel Studio.</p></div></div><div className="settings-layout"><div className="settings-menu"><button className="active">{icon('user')} Perfil e conta</button><button>{icon('instagram')} Instagram</button><button>{icon('sparkle')} Geração de texto</button><button>{icon('shield')} Privacidade e dados</button></div><div className="settings-card"><section><div className="settings-card-heading"><div><h2>Conta profissional</h2><p>Conecte uma conta Business ou Creator para consultar referências e publicar seus carrosséis.</p></div><span className={`status-pill ${connected ? 'connected' : ''}`}><i />{connected ? 'Conectada' : 'Não conectada'}</span></div><div className="account-connect"><div className="instagram-symbol">◎</div><div><strong>{connected ? '@marinacosta.cria' : 'Instagram profissional'}</strong><span>{connected ? 'Modo mock · permissões simuladas' : 'Business ou Creator · via OAuth oficial da Meta'}</span></div><button className="secondary-button" onClick={onConnect}>{connected ? 'Reconectar' : 'Conectar Instagram'}</button></div></section><section className="settings-section"><div className="settings-card-heading"><div><h2>Modo de desenvolvimento</h2><p>Use dados simulados enquanto as credenciais da Meta não estiverem configuradas.</p></div><span className="mode-badge">MOCK</span></div><div className="toggle-row"><div><strong>Usar dados mock</strong><span>Permite explorar o produto sem chamadas externas.</span></div><div className="toggle on"><i /></div></div></section></div></div></div> }

export default App
