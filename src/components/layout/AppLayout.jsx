import { useState } from 'react';
import { Bell, Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import { navigation } from '../../data/navigation.js';
import { useData } from '../../context/DataContext.jsx';

export default function AppLayout() {
  const [open, setOpen] = useState(false); const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { data } = useData(); const location = useLocation();
  const page = navigation.find((item) => item.path === location.pathname)?.label || (location.pathname === '/reports' ? 'Reports' : 'Settings');
  const pending = data.documents.filter((item) => item.status === 'Pending').length;
  return <div className="app-shell"><Sidebar open={open} onNavigate={() => setOpen(false)} />{open && <button className="mobile-scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
    <main className="main-area"><header className="topbar"><button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20} /> : <Menu size={20} />}</button><div className="topbar-title"><span>Barangay San Isidro</span><h1>{page}</h1></div><div className="topbar-right"><div className="notification-wrap"><button className="icon-button notification-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><Bell size={19} />{pending > 0 && <span className="notification-dot" />}</button>{notificationsOpen && <div className="notification-popover"><strong>Notifications</strong><p>{pending ? `${pending} document request${pending > 1 ? 's' : ''} awaiting review.` : 'You’re all caught up.'}</p><small>Updates are based on your local records.</small></div>}</div><div className="profile"><div className="avatar">AD</div><div><b>Admin Desk</b><small>Administrator</small></div></div></div></header><div className="page-content"><div className="mobile-brand"><span className="brand-mark">SI</span><div><b>Barangay San Isidro</b><small>Management System</small></div></div><OutletView /></div><footer className="footer">Barangay San Isidro Management System <span>·</span> Local prototype</footer></main></div>;
}
function OutletView() { const { Outlet } = requireRouter(); return <Outlet />; }
function requireRouter() { return { Outlet: requireOutlet }; }
import { Outlet as requireOutlet } from 'react-router-dom';
