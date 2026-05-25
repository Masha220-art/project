import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { useConfig } from '../contexts/ConfigContext'
import Icon from '../components/Icons'

export default function Login() {
  const { login } = useAuth()
  const { config } = useConfig()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setIsLoading(true)
    const result = await login(data)
    setIsLoading(false)

    if (result.success) {
      if (result.user?.role === 'admin') {
        navigate('/admin/dashboard')
      } else {
        navigate('/dashboard')
      }
    }
  }

  return (
    <div className="auth-bg">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center text-white">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 shadow-lg">
            <span className="text-4xl">{config.theme.logo}</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight">
            {config.title}
          </h2>
          <p className="mt-2 text-sm text-teal-100">
            Войдите в свою учётную запись
          </p>
        </div>

        <form className="card !shadow-2xl !border-0 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="login" className="label">Логин</label>
              <input
                {...register('login', { required: 'Введите логин' })}
                type="text"
                className={`input ${errors.login ? 'input-error' : ''}`}
                placeholder="Введите логин"
                autoComplete="username"
              />
              {errors.login && (
                <p className="mt-1 text-sm text-red-600">{errors.login.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="label">Пароль</label>
              <input
                {...register('password', { required: 'Введите пароль' })}
                type="password"
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder="Введите пароль"
                autoComplete="current-password"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="w-full btn-primary">
            <Icon name="user" className="w-4 h-4" />
            {isLoading ? 'Вход...' : 'Войти'}
          </button>

          <div className="text-center">
            <Link to="/register" className="text-sm font-semibold text-primary-600 hover:text-primary-700">
              {config.labels?.loginLink || 'Еще не зарегистрированы? Регистрация'}
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-primary-50 border border-primary-100">
            <p className="text-sm text-primary-800 flex gap-2">
              <Icon name="shield" className="w-5 h-5 flex-shrink-0 text-primary-600" />
              <span>
                <strong>Администратор:</strong><br />
                Логин: {config.admin.login}<br />
                Пароль: {config.admin.password}
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
