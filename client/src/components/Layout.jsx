import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useConfig } from '../contexts/ConfigContext'
import clsx from 'clsx'
import Icon from './Icons'

const NavLink = ({ to, active, icon, children }) => (
  <Link to={to} className={active ? 'nav-link-active' : 'nav-link-inactive'}>
    <Icon name={icon} className="w-4 h-4" />
    {children}
  </Link>
)

const MobileNavLink = ({ to, active, icon, children }) => (
  <Link
    to={to}
    className={clsx(
      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium transition-colors',
      active ? 'bg-primary-100 text-primary-800' : 'text-slate-700 hover:bg-slate-100'
    )}
  >
    <Icon name={icon} className="w-5 h-5" />
    {children}
  </Link>
)

export default function Layout() {
  const { user, logout } = useAuth()
  const { config } = useConfig()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname.startsWith(path)

  return (
    <div className="min-h-screen page-bg">
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-soft text-lg">
                {config.theme.logo || <Icon name="building" className="w-5 h-5" />}
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">{config.title}</h1>
                {config.description && (
                  <p className="text-xs text-slate-500 hidden sm:block line-clamp-1 max-w-xs">
                    {config.description}
                  </p>
                )}
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-1">
              {user.role === 'admin' ? (
                <>
                  <NavLink to="/admin/dashboard" active={isActive('/admin/dashboard')} icon="chart">
                    Панель управления
                  </NavLink>
                  <NavLink to="/admin/applications" active={isActive('/admin/applications')} icon="clipboard">
                    Все заявки
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/dashboard" active={isActive('/dashboard')} icon="home">
                    {config.labels?.dashboardTitle || 'Главная'}
                  </NavLink>
                  <NavLink to="/applications" active={isActive('/applications') && !isActive('/applications/new')} icon="clipboard">
                    {config.labels?.viewButton || 'Мои заявки'}
                  </NavLink>
                  <NavLink to="/applications/new" active={isActive('/applications/new')} icon="plus">
                    {config.labels?.createButton || 'Новая заявка'}
                  </NavLink>
                </>
              )}
            </nav>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex badge bg-slate-100 text-slate-700">
                <Icon name="user" className="w-3.5 h-3.5" />
                {user.fullName}
              </span>
              <span className="hidden lg:inline text-xs text-slate-500">
                {user.role === 'admin' ? 'Админ' : 'Пользователь'}
              </span>
              <button
                onClick={handleLogout}
                className="btn-ghost !py-2 !px-3 text-sm"
                type="button"
              >
                <Icon name="logout" className="w-4 h-4" />
                <span className="hidden sm:inline">Выйти</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav className="md:hidden bg-white/95 border-b border-slate-200 px-4 py-2">
        <div className="flex flex-col gap-1">
          {user.role === 'admin' ? (
            <>
              <MobileNavLink to="/admin/dashboard" active={isActive('/admin/dashboard')} icon="chart">
                Панель управления
              </MobileNavLink>
              <MobileNavLink to="/admin/applications" active={isActive('/admin/applications')} icon="clipboard">
                Все заявки
              </MobileNavLink>
            </>
          ) : (
            <>
              <MobileNavLink to="/dashboard" active={isActive('/dashboard')} icon="home">
                {config.labels?.dashboardTitle || 'Главная'}
              </MobileNavLink>
              <MobileNavLink to="/applications" active={isActive('/applications') && !isActive('/applications/new')} icon="clipboard">
                {config.labels?.viewButton || 'Мои заявки'}
              </MobileNavLink>
              <MobileNavLink to="/applications/new" active={isActive('/applications/new')} icon="plus">
                {config.labels?.createButton || 'Новая заявка'}
              </MobileNavLink>
            </>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
