# Travel Planner

SPA-застосунок для пошуку туристичних напрямків, перегляду прогнозу погоди, збереження улюблених країн та планування власних маршрутів подорожей.

**Предметна область:** Travel Planner (варіант 15 / тема №5).  
**Deployed version:** https://travel-planner-navy-two.vercel.app/

## Технологічний стек
- React 19, TypeScript, Vite
- React Router (dynamic routes, query params, lazy routes)
- TanStack Query (server state, dependent queries, optimistic updates)
- Zustand + persist (client/UI state)
- React Hook Form + Zod
- Tailwind CSS v4

## Архітектура проєкту

Проєкт організовано за підходом **feature-first**:

- `src/app/` — глобальна конфігурація застосунку: роутинг (`AppRouter`), провайдери (`QueryProvider`) та базовий layout (`RootLayout`).
- `src/features/` — ізольовані предметні модулі (`destinations`, `trips`, `weather`, `saved`). Кожен модуль містить власні `api` (Repository), `hooks`, `components`, `pages`, `schemas` та `types`.
- `src/shared/` — повторно використовувані UI-компоненти (`Modal`, `AsyncStates`, `ToastContainer`) та глобальні client-стори (`store`).

**Data-access шар (Repository):** UI-компоненти не працюють із `fetch` або `localStorage` напряму. Уся логіка отримання даних та мапінг DTO у внутрішні моделі ізольовані в репозиторіях (`destinationRepository`, `weatherRepository`, `tripRepository`), а компоненти взаємодіють із ними виключно через кастомні хуки.

## Розподіл Server State та Client/UI State

- **Server state (TanStack Query):** дані зовнішніх API (`world-countries` для каталогу країн та сусідів, `Open-Meteo` для 5-денного прогнозу погоди) та асинхронний CRUD маршрутів і зупинок (`tripRepository`). TanStack Query відповідає за кешування, стани завантаження/помилок, dependent queries (погода та сусідні країни залежать від завантаженої країни), інвалідацію кешу та optimistic updates при видаленні зупинок.
- **Client/UI state (Zustand + `persist`):**
    - `useSavedStore` — список кодів збережених країн (синхронізується з `localStorage`).
    - `useUiStore` — перемикання світлої/темної теми (зберігається в `localStorage` через `partialize`) та черга toast-сповіщень.
- **URL state (React Router `useSearchParams`):** параметри пошуку, фільтрації за регіоном, сортування та пагінації в каталозі.

## Запуск локально
```bash
npm install
npm run dev
```