import { useMemo, useState } from 'react'
import {
  AlertTriangle, ArrowUpRight, Bell, CalendarDays, ChevronDown, CircleDollarSign,
  ClipboardList, Clock3, Dog, Home, LayoutDashboard, Menu, Package, PawPrint,
  Plus, Search, Settings, ShoppingBag, ShoppingCart, Users, X,
} from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

type Module = 'Visão geral' | 'Clientes e pets' | 'Agenda' | 'Vendas e PDV' | 'Estoque' | 'Financeiro'
type Client = { id: string; name: string; pets: number; phone: string; status: string; last: string }

const chartData = [
  { day: 'Seg', value: 4200 }, { day: 'Ter', value: 5700 }, { day: 'Qua', value: 4900 },
  { day: 'Qui', value: 6800 }, { day: 'Sex', value: 8100 }, { day: 'Sáb', value: 9600 }, { day: 'Dom', value: 7400 },
]

const appointments = [
  { time: '09:30', pet: 'Mel', tutor: 'Mariana Costa', service: 'Banho e tosa', professional: 'Camila', status: 'Em atendimento', color: 'blue' },
  { time: '10:15', pet: 'Thor', tutor: 'Rafael Lima', service: 'Banho', professional: 'João', status: 'Confirmado', color: 'green' },
  { time: '11:00', pet: 'Luna', tutor: 'Ana Beatriz', service: 'Tosa higiênica', professional: 'Camila', status: 'Agendado', color: 'yellow' },
  { time: '13:30', pet: 'Nina', tutor: 'Pedro Santos', service: 'Hidratação', professional: 'Bruno', status: 'Agendado', color: 'yellow' },
]

const clients: Client[] = [
  { id: 'CLI-0024', name: 'Mariana Costa', pets: 2, phone: '(11) 99842-1102', status: 'Ativo', last: 'Hoje, 09:30' },
  { id: 'CLI-0023', name: 'Rafael Lima', pets: 1, phone: '(11) 99128-4401', status: 'Ativo', last: 'Hoje, 08:20' },
  { id: 'CLI-0022', name: 'Ana Beatriz', pets: 3, phone: '(11) 99730-2108', status: 'Ativo', last: 'Ontem, 16:40' },
  { id: 'CLI-0021', name: 'Pedro Santos', pets: 1, phone: '(11) 98877-3301', status: 'Inativo', last: '02 dez, 14:15' },
]

const stock = [
  { code: 'PROD-0042', name: 'Ração Premier Adultos', category: 'Rações', quantity: 8, minimum: 15 },
  { code: 'PROD-0018', name: 'Shampoo Neutro 5L', category: 'Higiene', quantity: 4, minimum: 10 },
  { code: 'PROD-0071', name: 'Petisco Crok Crok', category: 'Petiscos', quantity: 22, minimum: 20 },
]

const menu: { label: Module; icon: typeof Home }[] = [
  { label: 'Visão geral', icon: LayoutDashboard }, { label: 'Clientes e pets', icon: PawPrint },
  { label: 'Agenda', icon: CalendarDays }, { label: 'Vendas e PDV', icon: ShoppingCart },
  { label: 'Estoque', icon: Package }, { label: 'Financeiro', icon: CircleDollarSign },
]

function App() {
  const [active, setActive] = useState<Module>('Visão geral')
  const [collapsed, setCollapsed] = useState(false)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const filteredClients = useMemo(() => clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase())), [search])

  return <div className="app-shell">
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand"><span className="brand-mark"><PawPrint size={22} /></span><span>Pet<span>Flow</span></span></div>
      <div className="brand-subtitle">Gestão inteligente, cuidado completo.</div>
      <nav><p className="nav-label">MENU PRINCIPAL</p>{menu.map(({ label, icon: Icon }) => <button key={label} className={active === label ? 'nav-item active' : 'nav-item'} onClick={() => setActive(label)} title={label}><Icon size={18} /><span>{label}</span>{label === 'Agenda' && <b className="nav-badge">4</b>}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><Settings size={18} /><span>Configurações</span></button><div className="help-card"><div className="help-icon">?</div><div><strong>Precisa de ajuda?</strong><small>Fale com o suporte</small></div></div><div className="profile"><div className="avatar">MS</div><div><strong>Marina Silva</strong><small>Administrador</small></div><ChevronDown size={16} /></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><button className="icon-button menu-button" onClick={() => setCollapsed(!collapsed)}><Menu size={20} /></button><div className="breadcrumb"><span>PetFlow</span><b>/</b><strong>{active}</strong></div><div className="top-actions"><div className="top-search"><Search size={17} /><input placeholder="Buscar no sistema..." value={search} onChange={e => setSearch(e.target.value)} /></div><button className="icon-button notification"><Bell size={19} /><i /></button><div className="top-avatar">MS</div></div></header>
      <div className="page-content">{active === 'Visão geral' ? <Dashboard onAction={() => setShowModal(true)} /> : <ModulePage active={active} search={search} clients={filteredClients} onAction={() => setShowModal(true)} />}</div>
    </main>
    {showModal && <Modal onClose={() => setShowModal(false)} />}
  </div>
}

function Dashboard({ onAction }: { onAction: () => void }) {
  return <><div className="page-heading"><div><p className="eyebrow">SEGUNDA-FEIRA, 07 DE DEZEMBRO DE 2026</p><h1>Bom dia, Marina <span>👋</span></h1><p className="muted">Aqui está o resumo do que está acontecendo no seu pet shop hoje.</p></div><button className="primary-button" onClick={onAction}><Plus size={18} /> Novo cadastro</button></div>
    <div className="stat-grid"><Stat icon={<CircleDollarSign />} label="Faturamento do mês" value="R$ 48.290,00" trend="+12,5%" note="vs. mês anterior" color="teal" /><Stat icon={<Users />} label="Clientes cadastrados" value="1.284" trend="+8,2%" note="últimos 30 dias" color="blue" /><Stat icon={<CalendarDays />} label="Agendamentos hoje" value="18" trend="4" note="em atendimento" color="orange" /><Stat icon={<Dog />} label="Pets atendidos" value="42" trend="+15,3%" note="este mês" color="purple" /></div>
    <div className="content-grid"><section className="panel revenue-panel"><div className="panel-header"><div><h2>Faturamento</h2><p>Visão geral das receitas nos últimos 7 dias</p></div><select><option>Esta semana</option><option>Este mês</option></select></div><div className="revenue-value">R$ 48.290,00 <span><ArrowUpRight size={15} /> 12,5%</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height={230}><AreaChart data={chartData}><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14B8A6" stopOpacity={0.25}/><stop offset="100%" stopColor="#14B8A6" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `R$${v/1000}k`}/><Tooltip formatter={(v) => [`R$ ${Number(v).toLocaleString('pt-BR')}`, 'Faturamento']} contentStyle={{ border: '0', borderRadius: 12, boxShadow: '0 8px 24px #0f172a18' }}/><Area type="monotone" dataKey="value" stroke="#0F766E" strokeWidth={3} fill="url(#fill)" /></AreaChart></ResponsiveContainer></div></section>
      <section className="panel quick-panel"><div className="panel-header"><div><h2>Atalhos rápidos</h2><p>Acesse as ações mais usadas</p></div></div><div className="quick-grid"><Quick icon={<Users />} title="Novo cliente" text="Cadastrar tutor" onClick={onAction}/><Quick icon={<PawPrint />} title="Novo pet" text="Adicionar animal" onClick={onAction}/><Quick icon={<CalendarDays />} title="Agendamento" text="Marcar atendimento" onClick={onAction}/><Quick icon={<ShoppingCart />} title="Nova venda" text="Abrir PDV" onClick={onAction}/></div><div className="alert-box"><AlertTriangle size={19}/><div><strong>Estoque baixo</strong><span>3 produtos precisam de reposição</span></div><button onClick={onAction}>Ver produtos</button></div></section></div>
    <section className="panel appointments-panel"><div className="panel-header"><div><h2>Próximos agendamentos</h2><p>Atendimentos programados para hoje</p></div><button className="link-button" onClick={onAction}>Ver agenda <ArrowUpRight size={15}/></button></div><div className="table-wrap"><table><thead><tr><th>HORÁRIO</th><th>PET / TUTOR</th><th>SERVIÇO</th><th>PROFISSIONAL</th><th>STATUS</th><th /></tr></thead><tbody>{appointments.map(a => <tr key={a.time}><td><div className="time"><Clock3 size={15}/>{a.time}</div></td><td><div className="pet-cell"><div className="pet-avatar">🐶</div><div><strong>{a.pet}</strong><small>{a.tutor}</small></div></div></td><td>{a.service}</td><td>{a.professional}</td><td><span className={`status ${a.color}`}>{a.status}</span></td><td><button className="more-button">•••</button></td></tr>)}</tbody></table></div></section>
  </>
}

function Stat({ icon, label, value, trend, note, color }: { icon: React.ReactNode; label: string; value: string; trend: string; note: string; color: string }) { return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-footer"><span className={color === 'orange' ? 'neutral' : 'positive'}>{color === 'orange' ? '' : '↗ '}{trend}</span> {note}</div></div> }
function Quick({ icon, title, text, onClick }: { icon: React.ReactNode; title: string; text: string; onClick: () => void }) { return <button className="quick-item" onClick={onClick}><span>{icon}</span><strong>{title}</strong><small>{text}</small></button> }

function ModulePage({ active, search, clients, onAction }: { active: Module; search: string; clients: Client[]; onAction: () => void }) {
  const isClients = active === 'Clientes e pets', isStock = active === 'Estoque'
  return <><div className="page-heading"><div><p className="eyebrow">MÓDULO OPERACIONAL</p><h1>{active}</h1><p className="muted">Gerencie as informações e acompanhe os indicadores deste módulo.</p></div><button className="primary-button" onClick={onAction}><Plus size={18}/> {isClients ? 'Novo cliente' : isStock ? 'Entrada de estoque' : 'Nova operação'}</button></div><div className="stat-grid"><Stat icon={<ShoppingBag />} label={isClients ? 'Clientes ativos' : isStock ? 'Itens em estoque' : 'Operações no mês'} value={isClients ? '1.248' : isStock ? '386' : 'R$ 32.840'} trend="+9,4%" note="vs. período anterior" color="teal"/><Stat icon={<PawPrint />} label={isClients ? 'Pets cadastrados' : isStock ? 'Estoque baixo' : 'Concluídos'} value={isClients ? '1.936' : isStock ? '12' : '284'} trend="+6,8%" note="últimos 30 dias" color="blue"/><Stat icon={<ClipboardList />} label="Pendências" value={isClients ? '24' : isStock ? '8' : '16'} trend="Atenção" note="requer acompanhamento" color="orange"/><Stat icon={<CircleDollarSign />} label="Resultado estimado" value="R$ 8.420" trend="+15,3%" note="este mês" color="purple"/></div>{isClients ? <section className="panel table-panel"><div className="panel-header"><div><h2>Clientes recentes</h2><p>Cadastros e relacionamento com tutores</p></div><div className="table-tools"><div className="local-search"><Search size={16}/><input placeholder="Buscar cliente..." value={search} readOnly /></div><button className="filter-button">Filtros <ChevronDown size={15}/></button></div></div><div className="table-wrap"><table><thead><tr><th>CÓDIGO</th><th>CLIENTE</th><th>CONTATO</th><th>PETS</th><th>ÚLTIMO ATENDIMENTO</th><th>STATUS</th></tr></thead><tbody>{clients.map(c => <tr key={c.id}><td className="code">{c.id}</td><td><div className="pet-cell"><div className="pet-avatar client-avatar">{c.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div><div><strong>{c.name}</strong><small>Tutor responsável</small></div></div></td><td>{c.phone}</td><td>{c.pets} {c.pets === 1 ? 'pet' : 'pets'}</td><td>{c.last}</td><td><span className={`status ${c.status === 'Ativo' ? 'green' : 'gray'}`}>{c.status}</span></td></tr>)}</tbody></table></div></section> : isStock ? <section className="panel table-panel"><div className="panel-header"><div><h2>Produtos que precisam de atenção</h2><p>Acompanhe níveis mínimos e validade dos produtos</p></div><button className="link-button" onClick={onAction}>Ver inventário <ArrowUpRight size={15}/></button></div><div className="table-wrap"><table><thead><tr><th>CÓDIGO</th><th>PRODUTO</th><th>CATEGORIA</th><th>ESTOQUE ATUAL</th><th>MÍNIMO</th><th>STATUS</th></tr></thead><tbody>{stock.map(item => <tr key={item.code}><td className="code">{item.code}</td><td><strong>{item.name}</strong></td><td>{item.category}</td><td>{item.quantity} un.</td><td>{item.minimum} un.</td><td><span className={`status ${item.quantity < item.minimum ? 'red' : 'green'}`}>{item.quantity < item.minimum ? 'Reposição necessária' : 'Adequado'}</span></td></tr>)}</tbody></table></div></section> : <section className="empty-module panel"><div className="empty-icon"><LayoutDashboard size={30}/></div><h2>{active} pronto para operar</h2><p>Este módulo está conectado aos dados demonstrativos do PetFlow. Use o botão acima para registrar uma nova operação.</p><button className="primary-button" onClick={onAction}><Plus size={18}/> Criar registro</button></section>}</>
}

function Modal({ onClose }: { onClose: () => void }) { return <div className="modal-backdrop" onClick={onClose}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-head"><div><h2>Novo cadastro</h2><p>Escolha o tipo de registro que deseja criar.</p></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div><div className="modal-options"><button onClick={onClose}><Users size={20}/><span><strong>Novo cliente</strong><small>Cadastre um tutor responsável</small></span><ArrowUpRight size={16}/></button><button onClick={onClose}><PawPrint size={20}/><span><strong>Novo pet</strong><small>Adicione um animal ao cadastro</small></span><ArrowUpRight size={16}/></button><button onClick={onClose}><CalendarDays size={20}/><span><strong>Novo agendamento</strong><small>Marque um atendimento</small></span><ArrowUpRight size={16}/></button></div></div></div> }

export default App
