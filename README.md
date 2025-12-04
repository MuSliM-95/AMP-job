Инструкция для запуска

npm i установка зависимостей 

.env 
POSTGRES_DB=postgres_default
POSTGRES_USER=root
POSTGRES_PASSWORD=password
POSTGRES_HOSTNAME=localhost
POSTGRES_PORT=5435
API_HOST=localhost

создать postgres контейнер 
docker compose up -d --build postgres


npm run dev — dev режим
npm run build && npm run start

При запуске образа будет добавлено events для теста. Но вы также можете создать их через API.

API:
POST /api/bookings/reserve
POST /api/events/create

Вы также можете запустить приложение через Docker container.