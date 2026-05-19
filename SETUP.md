# Tennis Court Reservation App - Setup Guide

## 🚀 Schnelstart mit Docker

```bash
# 1. Repository klonen
git clone https://github.com/tomologaming/tennis-court-reservation-app.git
cd tennis-court-reservation-app

# 2. Environment Variables Setup
cp backend/.env.example backend/.env

# 3. .env bearbeiten und deine Konfigurationen eintragen
# - Datenbank URL
# - JWT Secret
# - Email (SMTP) Konfiguration
# - Weather API Key
# - Admin Credentials

# 4. Docker Compose starten
docker-compose up -d

# 5. Datenbank migrieren
docker-compose exec backend npx prisma migrate dev --name init

# 6. App öffnen
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
```

## 🔧 Manuelle Installation

### Backend

```bash
cd backend
npm install
cp .env.example .env
# .env bearbeiten
npx prisma migrate dev --name init
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## 📧 Email Setup (Gmail)

1. Gmail Account öffnen
2. 2-Faktor-Authentifizierung aktivieren
3. App-Passwort generieren: https://myaccount.google.com/apppasswords
4. In .env eintragen:
   ```
   SMTP_USER=deine-email@gmail.com
   SMTP_PASSWORD=dein-app-passwort
   ```

## 🌤️ Weather API Setup

1. OpenWeatherMap registrieren: https://openweathermap.org/api
2. Free API Key bekommen
3. In .env eintragen:
   ```
   WEATHER_API_KEY=dein-api-key
   ```

## 🔐 Standard Zugänge

**Admin:**
- Email: admin@tennis-app.com
- Password: admin123

**Benutzer:**
- Selbst auf der App registrieren

## 📊 Datenbank

### Migration
```bash
npx prisma migrate dev
```

### Prisma Studio (Datenbank GUI)
```bash
npx prisma studio
```

## 🐳 Docker Commands

```bash
# Starten
docker-compose up -d

# Logs ansehen
docker-compose logs -f

# Stoppen
docker-compose down

# Rebuild
docker-compose up -d --build

# Shell in Container
docker-compose exec backend sh
```

## 🚨 Häufige Probleme

### Datenbank-Fehler
```bash
# Migrations zurücksetzen
npx prisma migrate reset
```

### Port bereits in Benutzung
```bash
# Andere Ports verwenden
PORT=5001 npm run dev
```

### Email funktioniert nicht
- Gmail App-Passwort überprüfen
- 2FA aktivieren
- SMTP Einstellungen überprüfen

## 📝 Entwicklungs-Tipps

- Hot-Reload ist aktiviert (Änderungen werden automatisch angewendet)
- Prisma Schema in `backend/prisma/schema.prisma` bearbeiten
- Nach Schema-Änderungen: `npx prisma migrate dev`
