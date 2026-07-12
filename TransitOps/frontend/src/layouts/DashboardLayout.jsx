import {
  NavLink,
  Outlet,
  useNavigate,
} from 'react-router-dom';

import {
  LayoutDashboard,
  Bus,
  Users,
  Map,
  Wrench,
  Fuel,
  ChartNoAxesCombined,
  LogOut,
} from 'lucide-react';

const links = [
  ['/', 'Dashboard', LayoutDashboard],
  ['/vehicles', 'Fleet', Bus],
  ['/drivers', 'Drivers', Users],
  ['/trips', 'Trips', Map],
  ['/maintenance', 'Maintenance', Wrench],
  ['/fuel', 'Fuel & Expenses', Fuel],
  ['/reports', 'Reports', ChartNoAxesCombined],
];

export default function DashboardLayout({ user }) {
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-slate-950 p-4 md:w-64">
        <div className="mb-8 px-3 text-xl font-bold text-white">
          Transit
          <span className="text-blue-400">
            Ops
          </span>
        </div>

        <nav className="space-y-1">
          {links.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="nav-link"
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b bg-white px-5 py-4">
          <div>
            <p className="font-semibold">
              {user.name}
            </p>

            <p className="text-xs text-slate-500">
              {user.role.replaceAll('_', ' ')}
            </p>
          </div>

          <button
            className="btn-secondary"
            onClick={logout}
          >
            <LogOut size={16} />
            Logout
          </button>
        </header>

        <div className="p-4 md:p-7">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
