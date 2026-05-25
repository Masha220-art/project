import { useState, useEffect } from 'react'
import { useConfig } from '../contexts/ConfigContext'
import { applicationService } from '../services/applications'
import toast from 'react-hot-toast'
import Icon from '../components/Icons'

export default function AdminDashboard() {
  const { config } = useConfig()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const data = await applicationService.getStats()
      setStats(data)
    } catch (error) {
      toast.error('Ошибка при загрузке статистики')
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary-200 border-t-primary-600"></div>
      </div>
    )
  }

  const statCards = [
    { name: 'Всего заявок', value: stats?.totalApplications || 0, icon: 'clipboard', color: 'from-teal-500 to-primary-600' },
    { name: 'Новые заявки', value: stats?.newApplications || 0, icon: 'plus', color: 'from-amber-400 to-orange-500' },
    { name: config.application?.statuses?.in_progress?.label || 'В работе', value: stats?.inProgressApplications || 0, icon: 'bolt', color: 'from-indigo-500 to-violet-600' },
    { name: config.application?.statuses?.completed?.label || 'Завершено', value: stats?.completedApplications || 0, icon: 'check', color: 'from-emerald-500 to-green-600' },
    { name: 'Пользователей', value: stats?.totalUsers || 0, icon: 'users', color: 'from-slate-600 to-slate-800' },
  ]

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="page-title">Панель администратора</h1>
        <p className="page-subtitle">
          Общая статистика системы {config.title}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => (
          <div key={stat.name} className="card hover:shadow-soft transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-soft`}>
                <Icon name={stat.icon} className="w-6 h-6" />
              </div>
              <dl>
                <dt className="text-sm font-medium text-slate-500 truncate">{stat.name}</dt>
                <dd className="text-2xl font-bold text-slate-900">{stat.value}</dd>
              </dl>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Icon name="info" className="w-5 h-5 text-primary-600" />
          Информация о системе
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Название</h4>
            <p className="mt-1 text-sm font-medium text-slate-900">{config.title}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Описание</h4>
            <p className="mt-1 text-sm text-slate-900">{config.description}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Тип заявок</h4>
            <p className="mt-1 text-sm font-medium text-slate-900">{config.labels?.applicationNamePlural || 'Заявки'}</p>
          </div>
          <div className="rounded-xl bg-primary-50 p-4 border border-primary-100">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-700">Функции</h4>
            <ul className="mt-2 space-y-1 text-sm text-primary-900">
              {config.features.reviews && <li className="flex items-center gap-2"><Icon name="star" className="w-4 h-4" /> Система отзывов</li>}
              {config.features.deleteApplications && <li className="flex items-center gap-2"><Icon name="trash" className="w-4 h-4" /> Удаление заявок</li>}
              {config.features.mobileDesign && <li className="flex items-center gap-2"><Icon name="check" className="w-4 h-4" /> Мобильная версия</li>}
              {config.features.slider && <li className="flex items-center gap-2"><Icon name="check" className="w-4 h-4" /> Слайдер в личном кабинете</li>}
              {config.features.adminFeatures?.includes('sort') && <li className="flex items-center gap-2"><Icon name="check" className="w-4 h-4" /> Сортировка заявок</li>}
              {config.features.archiveView && <li className="flex items-center gap-2"><Icon name="clipboard" className="w-4 h-4" /> Просмотр архива</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
