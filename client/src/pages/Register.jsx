import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { useConfig } from '../contexts/ConfigContext'
import Icon from '../components/Icons'

export default function Register() {
  const { register: registerUser } = useAuth()
  const { config } = useConfig()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const loginRules = config.validation?.login || {
    minLength: 6,
    pattern: /^[a-zA-Z0-9]+$/,
    patternMessage: 'Только латинские буквы и цифры, минимум 6 символов'
  }
  const passwordMin = config.validation?.password?.minLength || 8

  const onSubmit = async (data) => {
    setIsLoading(true)
    const result = await registerUser(data)
    setIsLoading(false)

    if (result.success) {
      if (result.user && result.user.role === 'admin') {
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
            Регистрация в {config.title}
          </h2>
          <p className="mt-2 text-sm text-teal-100">
            Создайте учётную запись для бронирования помещений
          </p>
        </div>

        <form className="card !shadow-2xl !border-0 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="login" className="label">Логин</label>
              <input
                {...register('login', {
                  required: 'Введите логин',
                  minLength: { value: loginRules.minLength, message: `Минимум ${loginRules.minLength} символов` },
                  pattern: { value: loginRules.pattern, message: loginRules.patternMessage }
                })}
                type="text"
                className={`input ${errors.login ? 'input-error' : ''}`}
                placeholder="latin123"
                autoComplete="username"
              />
              {errors.login && <p className="mt-1 text-sm text-red-600">{errors.login.message}</p>}
            </div>

            <div>
              <label htmlFor="password" className="label">Пароль</label>
              <input
                {...register('password', {
                  required: 'Введите пароль',
                  minLength: { value: passwordMin, message: `Минимум ${passwordMin} символов` }
                })}
                type="password"
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder={`Минимум ${passwordMin} символов`}
                autoComplete="new-password"
              />
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            <div>
              <label htmlFor="fullName" className="label">ФИО</label>
              <input
                {...register('fullName', {
                  required: 'Введите ФИО',
                  pattern: { value: /^[а-яА-ЯёЁ\s]+$/, message: 'Только русские буквы' }
                })}
                type="text"
                className={`input ${errors.fullName ? 'input-error' : ''}`}
                placeholder="Иванов Иван Иванович"
              />
              {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="label">Контактный телефон</label>
              <input
                {...register('phone', {
                  required: 'Введите телефон',
                  pattern: {
                    value: /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
                    message: 'Формат: +7(XXX)-XXX-XX-XX'
                  }
                })}
                type="tel"
                className={`input ${errors.phone ? 'input-error' : ''}`}
                placeholder="+7(999)-123-45-67"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="label">E-mail</label>
              <input
                {...register('email', {
                  required: 'Введите email',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Неверный формат email'
                  }
                })}
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="example@mail.ru"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="w-full btn-primary">
            <Icon name="plus" className="w-4 h-4" />
            {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>

          <div className="text-center">
            <Link to="/login" className="text-sm font-semibold text-primary-600 hover:text-primary-700">
              {config.labels?.registerLink || 'Уже зарегистрированы? Войти'}
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
