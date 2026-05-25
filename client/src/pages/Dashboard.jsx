import { useAuth } from '../contexts/AuthContext'
import { useConfig } from '../contexts/ConfigContext'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import Icon from '../components/Icons'
import ImageSlider from '../components/ImageSlider'

export default function Dashboard() {
  const { user } = useAuth()
  const { config } = useConfig()

  return (
    <div className="space-y-6 animate-in max-w-3xl mx-auto">
      <div>
        <h1 className="page-title">
          {config.labels?.dashboardTitle || 'Личный кабинет'}
        </h1>
        <p className="page-subtitle">
          {user.fullName} · {config.description}
        </p>
      </div>

      {config.features?.slider && config.slider?.images?.length > 0 && (
        <ImageSlider
          images={config.slider.images}
          interval={config.slider.interval || 3000}
          className="hover-lift"
        />
      )}

      {user.role === 'admin' && (
        <div className="card border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Icon name="warning" className="w-5 h-5" />
              </div>
              <p className="text-sm text-amber-900">
                Вы вошли как администратор. Перейдите в панель управления для проверки заявок.
              </p>
            </div>
            <Link to="/admin/dashboard" className="btn-primary flex-shrink-0">
              <Icon name="shield" className="w-4 h-4" />
              Панель админа
            </Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card-accent hover-lift">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-soft">
              <Icon name="user" className="w-6 h-6" />
            </div>
            <dl>
              <dt className="text-sm font-medium text-primary-700">Профиль</dt>
              <dd className="text-lg font-bold text-slate-900">
                {user.role === 'admin' ? 'Администратор' : 'Пользователь'}
              </dd>
            </dl>
          </div>
        </div>

        <div className="card hover-lift">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Icon name="mail" className="w-6 h-6" />
            </div>
            <dl>
              <dt className="text-sm font-medium text-slate-500">Email</dt>
              <dd className="text-base font-bold text-slate-900 truncate">{user.email}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Icon name="bolt" className="w-5 h-5 text-primary-600" />
          Действия
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-3">
          <Link to="/applications" className="btn-ghost justify-center py-3 hover-lift">
            <Icon name="clipboard" className="w-5 h-5 text-primary-600" />
            {config.labels?.viewButton || 'Мои заявки'} — история и отзывы
          </Link>
          {user.role !== 'admin' && (
            <Link to="/applications/new" className="btn-primary justify-center py-3 hover-lift">
              <Icon name="plus" className="w-5 h-5" />
              {config.labels?.createButton || 'Оформить заявку'}
            </Link>
          )}
        </div>
      </div>

      {user.createdAt && (
        <p className="text-center text-xs text-slate-400">
          Зарегистрирован {format(new Date(user.createdAt), 'd MMMM yyyy', { locale: ru })}
        </p>
      )}
    </div>
  )
}
