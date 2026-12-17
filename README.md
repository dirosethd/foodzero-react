# FoodZero

Сайт ресторана на **React** (JavaScript, Vite, React Router).

## Запуск на любом компьютере

1. Установите Node.js LTS: https://nodejs.org (или `winget install OpenJS.NodeJS.LTS`).
2. Скачайте проект:

```powershell
git clone https://github.com/dirosethd/foodzero-react.git
cd foodzero-react
```

3. Установите зависимости и запустите:

```powershell
npm install
npm run dev
```

В VS Code: откройте папку проекта и нажмите Ctrl+Shift+B.

Сайт откроется на http://localhost:3000.

Сборка для публикации:

```powershell
npm run build
```

Готовые файлы появятся в папке `dist/` — это обычная статика, её можно выложить на любой хостинг.

## Структура

```
src/
  main.js               точка входа
  App.js                маршруты
  styles.css             стили
  data/menu.js           меню ресторана
  lib/storage.js         пользователи и бронирования (localStorage)
  lib/validation.js      проверки форм
  context/AuthContext.js  вход / регистрация / выход
  components/            шапка, подвал, карточки
  pages/                 страницы: Home, Menu, About, Reservation, Login, Register, Profile
```

## Данные

Сервера и базы данных нет: аккаунты и бронирования хранятся в `localStorage` браузера.
Пароли сохраняются в виде хеша SHA-256 с солью.
