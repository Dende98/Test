

Экран ленты публикаций для платформы Mecenate — сервиса поддержки авторов.

## Стек

- React Native + Expo SDK 54
- TypeScript
- MobX + React Query
- Axios
- Feature-Sliced Design

## Установка и запуск

```bash
cd client
npm install
npx expo start
```


## Переменные окружения

```env
EXPO_PUBLIC_API_URL=https://k8s.mectest.ru/test-app
EXPO_PUBLIC_USER_ID=550e8400-e29b-41d4-a716-446655440000
```

## Структура проекта

```
src/
  shared/
    api/        # axios-клиент, feedApi
    tokens/     # дизайн-токены (цвета, отступы, типографика)
    types/      # TypeScript типы API
    ui/         # переиспользуемые компоненты (ErrorState, Skeleton)
  entities/
    post/       # PostCard, AuthorHeader, PaidLock
  features/
    feed/       # FeedStore (MobX), useFeedQuery (React Query), FeedList
  pages/
    feed/       # FeedScreen
```

## Функциональность

- Лента постов с аватаром автора, обложкой, превью текста, счётчиками лайков и комментариев
- Закрытые посты (`tier: paid`) — отображается заглушка вместо текста
- Курсорная пагинация при скролле вниз
- Pull-to-refresh
- Skeleton-загрузка при первом открытии
- Экран ошибки с кнопкой «Повторить» если API недоступен
a