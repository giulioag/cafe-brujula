# ◐ Brújula Café

> Full-stack web platform for an artisan coffee roaster — reservations, dynamic menu, and contact system.

![React](https://img.shields.io/badge/React_18-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js_20-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_4-000000?style=flat&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL_16-4169E1?style=flat&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

## Features

- **Dynamic menu** — filterable by category (espresso, filtered, cold brew, food), loaded from database
- **Reservation system** — form with date/time picker, server-side validation, status tracking
- **Contact form** — messages stored in DB, ready for email integration
- **RESTful API** — clean route structure, controllers, middleware, error handling
- **Input validation** — express-validator on all endpoints
- **Security** — Helmet headers, CORS, environment variables
- **Docker Compose** — one command to run everything

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite 5, Axios |
| Backend | Node.js 20, Express 4 |
| Database | PostgreSQL 16 |
| Validation | express-validator |
| Security | Helmet, CORS |
| DevOps | Docker, Docker Compose |

## Project Structure

```
cafe-brujula/
├── client/                    # React + Vite frontend
│   └── src/
│       ├── components/        # Navbar, MenuCard, ReservationForm
│       ├── hooks/             # useMenu, useReservation
│       ├── pages/             # Home
│       └── services/          # api.js (Axios instance + endpoints)
├── server/                    # Express REST API
│   └── src/
│       ├── routes/            # menu, reservations, contact
│       ├── controllers/       # business logic per resource
│       ├── models/            # PostgreSQL pool (pg)
│       └── middleware/        # errorHandler, validate
├── database/
│   ├── schema.sql             # Tables, indexes, triggers
│   └── seed.sql               # Sample data
├── docker-compose.yml
└── .env.example
```

## Getting Started

### Option A — Docker (recommended)

```bash
git clone https://github.com/your-username/cafe-brujula.git
cd cafe-brujula
cp .env.example .env
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| API | http://localhost:4000 |
| DB | localhost:5432 |

### Option B — Manual

```bash
# 1. Start PostgreSQL and create database
psql -U postgres -c "CREATE DATABASE cafe_brujula;"
psql -U postgres -d cafe_brujula -f database/schema.sql
psql -U postgres -d cafe_brujula -f database/seed.sql

# 2. Server
cd server
cp ../.env.example .env   # edit DB credentials
npm install
npm run dev               # http://localhost:4000

# 3. Client (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## API Endpoints

### Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | List all items (optional `?category=espresso`) |
| GET | `/api/menu/:id` | Get single item |
| POST | `/api/menu` | Create item |
| PUT | `/api/menu/:id` | Update item |
| DELETE | `/api/menu/:id` | Delete item |

### Reservations
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reservations` | Create reservation |
| GET | `/api/reservations` | List (optional `?date=&status=`) |
| PATCH | `/api/reservations/:id` | Update status |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Send message |
| GET | `/api/contact` | List messages |

## Example Request

```bash
# Create a reservation
curl -X POST http://localhost:4000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "María García",
    "email": "maria@example.com",
    "party_size": 2,
    "date": "2026-07-15",
    "time": "10:00",
    "notes": "Window table please"
  }'
```

## License

MIT — free to use as portfolio reference.
