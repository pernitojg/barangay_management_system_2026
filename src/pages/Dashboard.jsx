import { ArrowDownRight, ArrowUpRight, UsersRound, House, FileClock, MessageSquareWarning, ArrowRight, CalendarDays, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';

const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
export default function Dashboard() {
  const { data, activities } = useData(); const pendingDocs = data.documents.filter((r) => r.status === 'Pending').length;
  const cards = [
    { label: 'Registered residents', value: data.residents.length.toLocaleString(), detail: 'Resident records', icon: UsersRound, tone: 'wine', link: '/residents' },
    { label: 'Total households', value: data.households.length.toLocaleString(), detail: 'Registered households', icon: House, tone: 'gold', link: '/households' },
    { label: 'Pending requests', value: pendingDocs, detail: 'Awaiting review', icon: FileClock, tone: 'blue', link: '/documents' },
    { label: 'Total complaints', value: data.complaints.length, detail: `${data.complaints.filter((r) => r.status === 'Resolved').length} resolved to date`, icon: MessageSquareWarning, tone: 'green', link: '/complaints' },
  ];
  const counts = months.map((month, i) => i === 5 ? data.residents.length : [3, 5, 4, 7, 6][i]); const max = Math.max(...counts, 1);
  return <><div className="welcome-banner"><div><div className="eyebrow light">SATURDAY, APRIL 11, 2026</div><h2>Good morning, Admin <span>☀</span></h2><p>Here’s what’s happening in Barangay San Isidro today.</p></div><div className="banner-seal"><span>SI</span><small>BARANGAY<br />SAN ISIDRO</small></div></div>
    <section className="stat-grid">{cards.map(({ label, value, detail, icon: Icon, tone, link }) => <Link className="stat-card" to={link} key={label}><div className={`stat-icon ${tone}`}><Icon size={19} /></div><span className="stat-trend"><ArrowUpRight size={14} /> Live</span><p>{label}</p><strong>{value}</strong><small>{detail}</small></Link>)}</section>
    <div className="dashboard-grid"><section className="panel chart-panel"><div className="section-heading"><div><h3>Resident registrations</h3><p>Monthly registration overview</p></div><button className="period-button"><CalendarDays size={15} /> Last 6 months</button></div><div className="chart-legend"><span /> New registrations</div><div className="chart"><div className="chart-y"><span>10</span><span>8</span><span>6</span><span>4</span><span>2</span><span>0</span></div><div className="chart-plot">{[10, 8, 6, 4, 2, 0].map((n) => <div className="gridline" style={{ bottom: `${n * 10}%` }} key={n} />)}<div className="bars">{counts.map((n, i) => <div className="bar-group" key={months[i]}><div className="bar" style={{ height: `${Math.max(n / max * 84, 5)}%` }} title={`${n} residents`}><span>{n}</span></div><small>{months[i]}</small></div>)}</div></div></div></section>
      <section className="panel activities-panel"><div className="section-heading"><div><h3>Recent activity</h3><p>Latest updates in your system</p></div><Activity size={17} className="muted-icon" /></div><div className="activity-list">{activities.slice(0, 5).map((activity, index) => <div className="activity-item" key={activity.id}><span className={`activity-dot dot-${index % 4}`} /><div><p>{activity.text}</p><small>{timeAgo(activity.date)}</small></div></div>)}</div></section>
    </div><section className="panel recent-panel"><div className="section-heading"><div><h3>Recent document requests</h3><p>Latest applications submitted to the barangay</p></div><Link className="text-link" to="/documents">View all requests <ArrowRight size={15} /></Link></div><div className="table-wrap"><table><thead><tr><th>Request</th><th>Resident</th><th>Document type</th><th>Date submitted</th><th>Status</th></tr></thead><tbody>{data.documents.slice(0, 4).map((req) => <tr key={req.id}><td><b>{req.requestNo}</b></td><td>{req.resident}</td><td>{req.type}</td><td>{req.date}</td><td><StatusBadge status={req.status} /></td></tr>)}</tbody></table>{!data.documents.length && <div className="empty-inline">No document requests yet.</div>}</div></section>
  </>;
}
function timeAgo(value) { const mins = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000)); if (mins < 1) return 'Just now'; if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'} ago`; const hours = Math.floor(mins / 60); if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`; return `${Math.floor(hours / 24)} day(s) ago`; }
