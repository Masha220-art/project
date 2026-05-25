// Вариант 2: Конференции.РФ — бронирование помещений для конференций
export default {
  name: 'Variant2',
  title: 'Конференции.РФ',
  description: 'Портал бронирования помещений для проведения всероссийских конференций',
  theme: {
    primary: 'teal',
    logo: '🏛️'
  },
  admin: {
    login: 'Admin26',
    password: 'Demo20'
  },
  validation: {
    login: {
      minLength: 6,
      pattern: /^[a-zA-Z0-9]+$/,
      patternMessage: 'Латинские буквы и цифры, минимум 6 символов'
    },
    password: {
      minLength: 8,
      minMessage: 'Минимум 8 символов'
    }
  },
  application: {
    type: 'conference_booking',
    fields: [
      {
        name: 'room',
        label: 'Помещение',
        type: 'select',
        required: true,
        options: [
          { value: 'auditorium', label: 'Аудитория' },
          { value: 'coworking', label: 'Коворкинг' },
          { value: 'cinema', label: 'Кинозал' }
        ]
      },
      {
        name: 'startDate',
        label: 'Дата начала конференции',
        type: 'dateRu',
        required: true,
        placeholder: 'ДД.ММ.ГГГГ',
        validation: {
          pattern: /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(20[2-9][0-9])$/,
          message: 'Формат: ДД.ММ.ГГГГ'
        }
      },
      {
        name: 'paymentMethod',
        label: 'Способ оплаты',
        type: 'select',
        required: true,
        options: [
          { value: 'card', label: 'Банковская карта' },
          { value: 'transfer', label: 'Банковский перевод' },
          { value: 'cash', label: 'Наличные при заселении' }
        ]
      }
    ],
    statuses: {
      new: { label: 'Новая', color: 'blue' },
      in_progress: { label: 'Мероприятие назначено', color: 'yellow' },
      completed: { label: 'Мероприятие завершено', color: 'green' }
    }
  },
  features: {
    reviews: true,
    reviewOnlyAfterAdminChange: true,
    deleteApplications: false,
    mobileDesign: true,
    slider: true,
    adminFeatures: ['filter', 'pagination', 'popups', 'sort']
  },
  slider: {
    interval: 3000,
    images: [
      '/slider/slide1.svg',
      '/slider/slide2.svg',
      '/slider/slide3.svg',
      '/slider/slide4.svg'
    ]
  },
  labels: {
    applicationName: 'Заявка на бронирование',
    applicationNamePlural: 'Заявки на бронирование',
    createButton: 'Оформить заявку',
    viewButton: 'Мои заявки',
    dashboardTitle: 'Личный кабинет',
    loginLink: 'Еще не зарегистрированы? Регистрация',
    registerLink: 'Уже зарегистрированы? Войти'
  }
}
