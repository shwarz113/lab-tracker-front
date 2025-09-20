# LabTrack React Frontend — TypeScript + CSS Modules

Подключён к бэкенду: **https://lab-tracker-back.onrender.com** (переопределяется в `.env` → `VITE_API_URL`).

## Запуск
```bash
npm i
cp .env.example .env
npm run dev
```
Открой: http://localhost:5173

## Команды
- `npm run dev` — запуск Vite dev-сервера
- `npm run build` — сборка
- `npm run preview` — предпросмотр
- `npm run typecheck` — проверка типов

## Страницы
- **Обзор** — сводка и обзорный график (первые 3 метрики).
- **Импорт** — загрузка PDF → `POST /api/labs` на бэк.
- **Таблица** — все значения, подсветка вне референса.
- **Тренды** — график по выбранной метрике.
