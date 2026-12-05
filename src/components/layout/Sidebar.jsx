import { NavLink } from 'react-router-dom';
import { LogOut, ShieldCheck } from 'lucide-react';
import { navigation } from '../../data/navigation.js';
export default function Sidebar({ open, onNavigate }) {
  const logout = () => { if (window.confirm('Log out of the Barangay Management System?')) window.alert('You are logged out of this local prototype.'); };
  return <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}><div className="brand"><div className="brand-mark">SI</div><div><h2>Barangay San Isidro</h2><p>Management System</p></div></div><div className="nav-caption">MAIN MENU</div><nav className="nav-list">{navigation.map(({ label, path, icon: Icon }) => <NavLink key={path} to={path} end={path === '/'} onClick={onNavigate} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span></NavLink>)}</nav><div className="sidebar-bottom"><div className="secure-card"><ShieldCheck size={18} /><div><b>Local & secure</b><small>Your data stays on this device</small></div></div><button className="nav-link logout-link" onClick={logout}><LogOut size={18} /><span>Logout</span></button><div className="sidebar-version">Barangay San Isidro · 2026</div></div></aside>;
}
