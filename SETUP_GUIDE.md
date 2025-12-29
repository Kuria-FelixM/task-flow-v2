# 🚀 TaskFlow Backend - Complete Setup & Deployment Guide

## 📋 Table of Contents
1. [Installation](#installation)
2. [Running the Server](#running-the-server)
3. [API Testing](#api-testing)
4. [Frontend Integration](#frontend-integration)
5. [Troubleshooting](#troubleshooting)
6. [Production Deployment](#production-deployment)

---

## Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Virtual environment support

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Create Virtual Environment
```bash
# Linux/macOS
python3 -m venv venv
source venv/bin/activate

# Windows
python -m venv venv
venv\Scripts\activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

This installs:
- Django 4.2.8
- Django REST Framework 3.14.0
- djangorestframework-simplejwt (JWT tokens)
- django-cors-headers (CORS support)
- django-filter (filtering)
- python-decouple (environment variables)
- psycopg2-binary (PostgreSQL support)
- Pillow (image support)
- gunicorn (production server)
- daphne (ASGI server)

### Step 4: Setup Environment File
```bash
cp .env.example .env
```

Update `.env` if needed (defaults work for development):
```env
SECRET_KEY=your-secret-key-here-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
DB_ENGINE=django.db.backends.sqlite3
DB_NAME=db.sqlite3
```

### Step 5: Run Database Migrations
```bash
python manage.py migrate
```

This creates the database schema with all models.

### Step 6: Populate Initial Data
```bash
python manage.py populate_data
```

This creates:
- ✅ Admin user (admin@taskflow.com / admin123)
- ✅ 8 services (Website Management, Email & Admin, Content Writing, Business Support, Web Design, E-commerce, SEO, Personal Assistant)
- ✅ 3 subscription plans (Starter, Professional, Enterprise)

---

## Running the Server

### Start Development Server
```bash
python manage.py runserver
```

Output:
```
Django version 4.2.8
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

### Access Points
- **API Root**: http://localhost:8000/api/
- **Django Admin**: http://localhost:8000/admin/
- **Services**: http://localhost:8000/api/services/
- **Cart**: http://localhost:8000/api/cart/
- **Orders**: http://localhost:8000/api/orders/
- **Plans**: http://localhost:8000/api/plans/

### Run on Different Port
```bash
python manage.py runserver 8001
```

---

## API Testing

### Option 1: Using cURL

#### Test Authentication
```bash
# Sign up
curl -X POST http://localhost:8000/api/auth/signup/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "password": "testpass123"
  }'

# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@taskflow.com",
    "password": "admin123"
  }'
```

#### Test Services
```bash
# List all services
curl http://localhost:8000/api/services/

# List by category
curl http://localhost:8000/api/services/?category=essentials

# Search services
curl http://localhost:8000/api/services/?search=website
```

#### Test Cart (requires token)
```bash
# Get cart
curl -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  http://localhost:8000/api/cart/

# Add item
curl -X POST http://localhost:8000/api/cart/items/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"service_id": 1, "quantity": 1}'
```

### Option 2: Using Postman
1. Download and install Postman
2. Create new workspace
3. Create requests for each endpoint
4. Store tokens in environment variables
5. Use collection runner for full workflow testing

### Option 3: Using Python Requests
```python
import requests

BASE_URL = "http://localhost:8000/api"

# Login
response = requests.post(f"{BASE_URL}/auth/login/", json={
    "email": "admin@taskflow.com",
    "password": "admin123"
})
data = response.json()
token = data['access']

# Get services
response = requests.get(f"{BASE_URL}/services/", headers={
    "Authorization": f"Bearer {token}"
})
services = response.json()
print(services)
```

---

## Frontend Integration

### Step 1: Update Frontend Environment
Create `.env.local` in frontend root:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Step 2: Test Connection
Open browser and verify:
- Services load: `http://localhost:3000`
- Can sign up and login
- Can browse services
- Can add to cart
- Can create orders

### Step 3: Verify Backend Logs
Watch backend console for API requests:
```
[15/Jan/2024 10:30:45] "POST /api/auth/login/ HTTP/1.1" 200 512
[15/Jan/2024 10:30:52] "GET /api/services/ HTTP/1.1" 200 2048
```

---

## Troubleshooting

### Issue: ModuleNotFoundError
**Error**: `ModuleNotFoundError: No module named 'rest_framework'`

**Solution**: Activate virtual environment
```bash
# Linux/macOS
source venv/bin/activate

# Windows
venv\Scripts\activate
```

### Issue: Port Already in Use
**Error**: `Address already in use`

**Solution**: Use different port
```bash
python manage.py runserver 8001
```

Or kill existing process:
```bash
# Linux/macOS
lsof -ti:8000 | xargs kill -9

# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Issue: Database Locked
**Error**: `database is locked`

**Solution**: Reset database
```bash
rm db.sqlite3
python manage.py migrate
python manage.py populate_data
```

### Issue: CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution**: Check `.env` file:
```env
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

Restart server after updating.

### Issue: Authentication Failed
**Error**: `Invalid email or password` after login

**Solution**: Verify credentials
```bash
# Using admin credentials
email: admin@taskflow.com
password: admin123
```

Or reset with:
```bash
python manage.py createsuperuser
```

### Issue: Token Invalid/Expired
**Error**: `Invalid token` or `Token is invalid or expired`

**Solution**: Refresh token
```bash
curl -X POST http://localhost:8000/api/auth/refresh/ \
  -H "Content-Type: application/json" \
  -d '{"refresh": "YOUR_REFRESH_TOKEN"}'
```

### Issue: Service Not Found
**Error**: `Object not found` when creating order from cart

**Solution**: Ensure services exist
```bash
python manage.py populate_data
```

Or create service via admin panel.

---

## Production Deployment

### 1. Environment Setup
Create `.env` for production:
```env
SECRET_KEY=your-very-long-random-secret-key-here
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com

# PostgreSQL Database
DB_ENGINE=django.db.backends.postgresql
DB_NAME=taskflow_db
DB_USER=taskflow_user
DB_PASSWORD=secure_password_here
DB_HOST=your-postgres-host.com
DB_PORT=5432

# CORS
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### 2. Install Production Dependencies
```bash
pip install gunicorn psycopg2-binary
```

### 3. Create PostgreSQL Database
```bash
# On PostgreSQL server
CREATE DATABASE taskflow_db;
CREATE USER taskflow_user WITH PASSWORD 'secure_password_here';
ALTER ROLE taskflow_user SET client_encoding TO 'utf8';
ALTER ROLE taskflow_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE taskflow_user SET default_transaction_deferrable TO on;
ALTER ROLE taskflow_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE taskflow_db TO taskflow_user;
```

### 4. Run Migrations
```bash
python manage.py migrate
python manage.py populate_data
```

### 5. Collect Static Files
```bash
python manage.py collectstatic --no-input
```

### 6. Create Systemd Service
Create `/etc/systemd/system/taskflow.service`:
```ini
[Unit]
Description=TaskFlow API
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/taskflow/backend
Environment="PATH=/var/www/taskflow/backend/venv/bin"
ExecStart=/var/www/taskflow/backend/venv/bin/gunicorn \
    --workers 4 \
    --bind 127.0.0.1:8000 \
    taskflow.wsgi:application

[Install]
WantedBy=multi-user.target
```

### 7. Start Service
```bash
sudo systemctl start taskflow
sudo systemctl enable taskflow
```

### 8. Nginx Reverse Proxy
Create `/etc/nginx/sites-available/taskflow`:
```nginx
upstream taskflow_app {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    
    location /static/ {
        alias /var/www/taskflow/backend/staticfiles/;
    }
    
    location /media/ {
        alias /var/www/taskflow/backend/media/;
    }
    
    location / {
        proxy_pass http://taskflow_app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 9. Enable HTTPS with Certbot
```bash
sudo certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com
```

Update Nginx config for HTTPS redirect.

### 10. Monitor and Logs
```bash
# Check service status
sudo systemctl status taskflow

# View logs
sudo journalctl -u taskflow -n 50

# Nginx logs
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log
```

---

## Docker Deployment (Optional)

### Create Dockerfile
```dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["gunicorn", "--bind", "0.0.0.0:8000", "taskflow.wsgi:application"]
```

### Create docker-compose.yml
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: taskflow_db
      POSTGRES_USER: taskflow_user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

  django:
    build: .
    command: >
      sh -c "python manage.py migrate &&
             python manage.py populate_data &&
             gunicorn taskflow.wsgi:application --bind 0.0.0.0:8000"
    ports:
      - "8000:8000"
    environment:
      DEBUG: "False"
      DB_ENGINE: django.db.backends.postgresql
      DB_NAME: taskflow_db
      DB_USER: taskflow_user
      DB_PASSWORD: password
      DB_HOST: postgres
      DB_PORT: 5432
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### Run Docker
```bash
docker-compose up -d
```

---

## Useful Management Commands

```bash
# Create superuser
python manage.py createsuperuser

# Load initial data
python manage.py populate_data

# Make migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# SQL preview
python manage.py sqlmigrate core 0001

# Interactive shell
python manage.py shell

# Run tests
python manage.py test

# Check for issues
python manage.py check

# Create app
python manage.py startapp app_name

# Dump data to JSON
python manage.py dumpdata > backup.json

# Load data from JSON
python manage.py loaddata backup.json
```

---

## Quick Reference

| Task | Command |
|------|---------|
| Start dev server | `python manage.py runserver` |
| Create migration | `python manage.py makemigrations` |
| Apply migration | `python manage.py migrate` |
| Load initial data | `python manage.py populate_data` |
| Run tests | `python manage.py test` |
| Access admin | `http://localhost:8000/admin/` |
| Shell access | `python manage.py shell` |
| Check code | `python manage.py check` |
| Create superuser | `python manage.py createsuperuser` |
| Production server | `gunicorn taskflow.wsgi:application` |

---

## Success Checklist

- [ ] Virtual environment created and activated
- [ ] Dependencies installed
- [ ] `.env` file configured
- [ ] Migrations run successfully
- [ ] Initial data populated
- [ ] Server runs without errors
- [ ] Can access API at `http://localhost:8000/api/`
- [ ] Can login with `admin@taskflow.com`
- [ ] Services visible at `/api/services/`
- [ ] Django admin accessible
- [ ] Frontend connected and working
- [ ] Full workflow tested (signup → browse → cart → checkout)

---

## Need Help?

Check these resources:
1. **Backend README**: `backend/README.md`
2. **API Examples**: `backend/API_EXAMPLES.md`
3. **Integration Guide**: `INTEGRATION_GUIDE.md`
4. **Django Docs**: https://docs.djangoproject.com/
5. **DRF Docs**: https://www.django-rest-framework.org/

---

**You're all set! Your TaskFlow backend is ready for development and deployment.** 🎉
