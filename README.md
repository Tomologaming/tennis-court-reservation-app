# Tennis Court Reservation App 🎾

Eine vollständige Web-Anwendung zur Verwaltung und Buchung von Tennisplätzen mit Benutzer- und Admin-System.

## Features

### Benutzer-Features
- 👤 Login & Registrierung
- 📅 Wochenansicht & Tagesansicht Kalender
- 🎾 Buchung von 1-Stunden-Slots (max. 3 Stunden hintereinander)
- 👥 Mitspieler einladen & Doppelbuchung
- 🔄 Wiederkehrende Buchungen
- ✅ Buchungsbestätigung & Stornierung
- 📧 Email-Erinnerungen (1h vor Spiel)
- 🌤️ Wetter-Informationen
- 📊 Profilseite mit Statistiken
- 👁️ Öffentlicher Kalender

### Admin-Features
- 🔐 Separater Admin-Login
- 🎾 Verwaltung mehrerer Plätze
- 🚫 Platzsperre bei schlechtem Wetter
- ⏱️ Saisonbeginn/Ende konfigurieren
- 📋 Buchungsverwaltung
- 👥 Benutzerverwaltung

### Technologie
- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + PostgreSQL
- **Authentifizierung**: JWT
- **Database**: PostgreSQL mit Prisma ORM
- **Email**: Nodemailer
- **Wetter**: OpenWeatherMap API

## Installation

```bash
# Repository klonen
git clone https://github.com/tomologaming/tennis-court-reservation-app.git
cd tennis-court-reservation-app

# Docker & Compose verwenden (empfohlen)
docker-compose up -d

# Oder manuell:
# Backend Setup
cd backend
npm install
npx prisma migrate dev
npm run dev

# Frontend Setup (in neuem Terminal)
cd frontend
npm install
npm start
```

## Environment Setup

```bash
# Backend .env erstellen
cp backend/.env.example backend/.env
# Bearbeite backend/.env mit deinen Konfigurationen
```

## API Dokumentation

### Auth Endpoints
- `POST /api/auth/register` - Benutzer registrieren
- `POST /api/auth/login` - Login
- `POST /api/auth/admin-login` - Admin Login

### Reservation Endpoints
- `POST /api/reservations` - Neue Buchung
- `GET /api/reservations/user/my-reservations` - Meine Buchungen
- `PATCH /api/reservations/:id/confirm` - Buchung bestätigen
- `PATCH /api/reservations/:id/cancel` - Buchung stornieren
- `POST /api/reservations/:id/invite` - Mitspieler einladen

### Court Endpoints
- `GET /api/courts` - Alle Plätze (öffentlich)
- `GET /api/courts/:id/availability` - Verfügbarkeit
- `GET /api/courts/:id/calendar` - Kalender

### Admin Endpoints
- `POST /api/admin/courts` - Platz erstellen
- `POST /api/admin/blockouts` - Platz sperren
- `GET /api/admin/statistics` - Statistiken

## Docker Setup

```bash
# Starten
docker-compose up -d

# Logs ansehen
docker-compose logs -f

# Stoppen
docker-compose down
```

## Standard Zugänge

- **Admin**: admin@tennis-app.com / admin123
- **Benutzer**: Selbst registrieren

## Support

Bei Fragen oder Bugs: GitHub Issues erstellen
