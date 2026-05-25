# ER-диаграмма — Конференции.РФ

## Описание сущностей

### User (Пользователь)
| Поле | Тип | Описание |
|------|-----|----------|
| id | INTEGER PK | Идентификатор |
| login | STRING UNIQUE | Логин (латиница и цифры, ≥6) |
| password | STRING | Хэш пароля (≥8 символов) |
| fullName | STRING | ФИО |
| phone | STRING | Телефон +7(XXX)-XXX-XX-XX |
| email | STRING | E-mail |
| role | ENUM | user / admin |
| createdAt, updatedAt | TIMESTAMP | Служебные поля |

### Application (Заявка на бронирование)
| Поле | Тип | Описание |
|------|-----|----------|
| id | INTEGER PK | Идентификатор |
| userId | INTEGER FK → User | Автор заявки |
| status | ENUM | new / in_progress / completed |
| type | STRING | conference_booking |
| data | JSONB | room, startDate, paymentMethod |
| adminComment | TEXT | Комментарий администратора |
| rating | INTEGER | Оценка отзыва (1–5) |
| review | TEXT | Текст отзыва |
| createdAt, updatedAt | TIMESTAMP | Служебные поля |

## Диаграмма связей

```mermaid
erDiagram
    User ||--o{ Application : creates
    User {
        int id PK
        string login UK
        string password
        string fullName
        string phone
        string email
        enum role
    }
    Application {
        int id PK
        int userId FK
        enum status
        string type
        jsonb data
        text adminComment
        int rating
        text review
    }
```

## Статусы заявки
- **new** — Новая (по умолчанию)
- **in_progress** — Мероприятие назначено
- **completed** — Мероприятие завершено
