import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useConfig } from '../contexts/ConfigContext'
import { applicationService } from '../services/applications'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import toast from 'react-hot-toast'
import clsx from 'clsx'
import Icon from '../components/Icons'

export default function Applications() {
  const { config } = useConfig()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedApp, setSelectedApp] = useState(null)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [rating, setRating] = useState(5)
  const [review, setReview] = useState('')

  useEffect(() => {
    loadApplications()
  }, [])

  const loadApplications = async () => {
    try {
      const data = await applicationService.getAll()
      setApplications(data)
    } catch (error) {
      toast.error('Ошибка при загрузке заявок')
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту заявку?')) {
      try {
        await applicationService.delete(id)
        toast.success('Заявка удалена')
        loadApplications()
      } catch (error) {
        toast.error('Ошибка при удалении заявки')
      }
    }
  }

  const handleReview = async () => {
    try {
      await applicationService.update(selectedApp.id, { rating, review })
      toast.success('Отзыв добавлен')
      setShowReviewModal(false)
      setSelectedApp(null)
      setRating(5)
      setReview('')
      loadApplications()
    } catch (error) {
      toast.error('Ошибка при добавлении отзыва')
    }
  }

  const formatFieldValue = (key, value) => {
    const field = config.application.fields.find((f) => f.name === key)
    if (field?.type === 'select' && field.options) {
      return field.options.find((o) => o.value === value)?.label || value
    }
    return value
  }

  const canReview = (app) => {
    if (!config.features?.reviews || app.rating) return false
    if (config.features.reviewOnlyAfterAdminChange) {
      return app.status !== 'new'
    }
    if (config.features.reviewOnlyAfterComplete) {
      return app.status === 'completed'
    }
    return app.status === 'completed'
  }

  const getStatusColor = (status) => {
    const statusConfig = config.application.statuses[status]
    const colors = {
      blue: 'bg-blue-100 text-blue-800',
      yellow: 'bg-yellow-100 text-yellow-800',
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800'
    }
    return colors[statusConfig?.color] || colors.blue
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary-200 border-t-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in">
      <div className="sm:flex sm:items-center sm:justify-between">
        <h1 className="page-title">
          {config.labels?.applicationNamePlural || config.labels?.viewButton || 'Мои заявки'}
        </h1>
        <Link
          to="/applications/new"
          className="mt-3 sm:mt-0 btn-primary"
        >
          <Icon name="plus" className="w-5 h-5" />
          {config.labels?.createButton || 'Создать заявку'}
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-14 card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Icon name="clipboard" className="w-7 h-7" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900">Нет заявок</h3>
          <p className="mt-1 text-sm text-slate-500">Начните с создания новой заявки.</p>
          <div className="mt-6">
            <Link to="/applications/new" className="btn-primary">
              {config.labels?.createButton || 'Создать заявку'}
            </Link>
          </div>
        </div>
      ) : (
        <div className="card !p-0 overflow-hidden">
          <ul className="divide-y divide-slate-100">
            {applications.map((app) => (
              <li key={app.id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-600 truncate">
                          {config.labels?.applicationName || 'Заявка'} #{app.id}
                        </p>
                        <div className="ml-2 flex-shrink-0">
                          <span className={clsx(
                            'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                            getStatusColor(app.status)
                          )}>
                            {config.application.statuses[app.status]?.label}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            <Icon name="calendar" className="w-4 h-4 text-slate-400 mr-1.5" />
                            {format(new Date(app.createdAt), 'd MMMM yyyy', { locale: ru })}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-sm bg-slate-50 rounded-xl p-3">
                        {Object.entries(app.data).map(([key, value]) => {
                          const field = config.application.fields.find((f) => f.name === key)
                          return (
                            <div key={key}>
                              <span className="font-medium text-slate-500">{field?.label || key}:</span>{' '}
                              <span className="text-slate-900">{formatFieldValue(key, value)}</span>
                            </div>
                          )
                        })}
                      </div>
                      {/* Отзыв */}
                      {app.rating && (
                        <div className="mt-2 bg-gray-50 rounded p-2">
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-gray-900">Ваша оценка:</span>
                            <div className="ml-2 flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className={clsx(
                                    'h-4 w-4',
                                    i < app.rating ? 'text-yellow-400' : 'text-gray-300'
                                  )}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                          {app.review && (
                            <p className="mt-1 text-sm text-gray-600">{app.review}</p>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="ml-5 flex-shrink-0 flex space-x-2">
                      {canReview(app) && (
                        <button
                          onClick={() => {
                            setSelectedApp(app)
                            setShowReviewModal(true)
                          }}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          Оставить отзыв
                        </button>
                      )}
                      {config.features.deleteApplications && app.status === 'new' && (
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Удалить
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Модальное окно для отзыва */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="card max-w-md w-full animate-in">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Оставить отзыв
            </h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Оценка
              </label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => setRating(value)}
                    className="focus:outline-none"
                  >
                    <svg
                      className={clsx(
                        'h-8 w-8 transition-colors',
                        value <= rating ? 'text-yellow-400' : 'text-gray-300'
                      )}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="review" className="block text-sm font-medium text-gray-700 mb-2">
                Комментарий
              </label>
              <textarea
                id="review"
                rows={4}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="input"
                placeholder="Поделитесь своими впечатлениями..."
              />
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowReviewModal(false)
                  setSelectedApp(null)
                  setRating(5)
                  setReview('')
                }}
                className="btn-secondary"
              >
                Отмена
              </button>
              <button
                onClick={handleReview}
                className="btn-primary"
              >
                Отправить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
