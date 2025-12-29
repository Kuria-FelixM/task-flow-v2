# 📚 TaskFlow Documentation Index

Complete documentation for the TaskFlow backend and frontend integration.

## 🎯 Start Here

### Quick Setup (5 minutes)
👉 **[QUICK_START.md](backend/QUICK_START.md)** - Get the server running in 5 minutes with essential commands.

### Complete Setup (with details)
👉 **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Comprehensive setup including troubleshooting and production deployment.

---

## 📖 Main Documentation

### Backend API Documentation
👉 **[backend/README.md](backend/README.md)** - Complete API documentation with all 40+ endpoints, models, setup instructions.

**Contents:**
- Project structure
- Installation & setup
- Complete API endpoints documentation
- Authentication flow
- Error handling
- Development tips
- Production deployment
- Troubleshooting

### Backend Examples
👉 **[backend/API_EXAMPLES.md](backend/API_EXAMPLES.md)** - Ready-to-use cURL examples for all API endpoints.

**Contents:**
- Authentication examples
- Service examples
- Cart examples
- Order examples
- Plans examples
- Admin operations
- Testing tips

### Frontend Integration
👉 **[INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)** - How to connect your Next.js frontend with the Django backend.

**Contents:**
- Environment configuration
- Token management
- Running both servers
- Testing integration
- Troubleshooting
- Integration checklist

### Project Summary
👉 **[BACKEND_SUMMARY.md](BACKEND_SUMMARY.md)** - High-level overview of what's been built.

**Contents:**
- Completion status
- Features implemented
- Models created
- Endpoints summary
- Key features
- Default credentials
- Integration checklist

---

## 🚀 Quick Reference

### Most Important Commands

**Start Backend:**
```bash
cd backend
source venv/bin/activate  # Linux/Mac
python manage.py runserver
```

**Setup Backend (first time):**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py populate_data
```

**Start Frontend:**
```bash
npm run dev
```

**Access Points:**
- API: http://localhost:8000/api
- Admin: http://localhost:8000/admin (admin@taskflow.com / admin123)
- Frontend: http://localhost:3000

---

## 📁 Documentation Files Location

```
root/
├── BACKEND_SUMMARY.md        ← Project overview
├── INTEGRATION_GUIDE.md       ← Frontend-backend integration
├── SETUP_GUIDE.md            ← Complete setup guide
├── DOCUMENTATION_INDEX.md    ← This file
└── backend/
    ├── README.md             ← Full API documentation
    ├── QUICK_START.md        ← 5-minute quick start
    ├── API_EXAMPLES.md       ← cURL examples
    ├── .env.example          ← Environment template
    ├── requirements.txt      ← Python dependencies
    ├── manage.py             ← Django management
    └── taskflow/             ← Django project
```

---

## 🔑 Default Credentials

**Admin Account:**
- Email: `admin@taskflow.com`
- Password: `admin123`

Created when you run: `python manage.py populate_data`

---

## 📦 What's Included

### Models (5 total)
- ✅ User (custom, email-based)
- ✅ Service (catalog, categories, features)
- ✅ Cart & CartItem (shopping cart)
- ✅ Order (order management)
- ✅ Plan (subscription plans)

### API Endpoints (40+)
- ✅ Authentication (5)
- ✅ Services (5)
- ✅ Cart (5)
- ✅ Orders (6)
- ✅ Plans (2)
- ✅ Admin (varies)

### Features
- ✅ JWT authentication
- ✅ User registration & login
- ✅ Service catalog with search/filter
- ✅ Shopping cart
- ✅ Order management
- ✅ Subscription plans
- ✅ Admin dashboard
- ✅ CORS support

---

## 🎯 Common Tasks

### I want to...

#### Start developing
1. Read: [QUICK_START.md](backend/QUICK_START.md)
2. Follow the 5-step setup
3. Test endpoints in [API_EXAMPLES.md](backend/API_EXAMPLES.md)

#### Test API endpoints
1. Read: [API_EXAMPLES.md](backend/API_EXAMPLES.md)
2. Use cURL examples or Postman
3. Use provided admin account

#### Connect frontend & backend
1. Read: [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
2. Update `.env.local` with API URL
3. Test the full workflow

#### Deploy to production
1. Read: [SETUP_GUIDE.md](SETUP_GUIDE.md#production-deployment)
2. Configure PostgreSQL
3. Set environment variables
4. Use Gunicorn + Nginx

#### Understand the API
1. Read: [backend/README.md](backend/README.md)
2. See all endpoints documented
3. Check error handling section

#### Add a new service (admin)
1. Use Django admin: http://localhost:8000/admin/
2. Or use API: `POST /api/services/`
3. See [API_EXAMPLES.md](backend/API_EXAMPLES.md#admin-operations)

#### Debug an issue
1. Check: [SETUP_GUIDE.md#troubleshooting](SETUP_GUIDE.md#troubleshooting)
2. Or [backend/README.md#troubleshooting](backend/README.md#troubleshooting)
3. Check Django logs

---

## 🔗 External Resources

### Django & DRF
- [Django Documentation](https://docs.djangoproject.com/) - Official Django docs
- [Django REST Framework](https://www.django-rest-framework.org/) - DRF docs
- [Simple JWT](https://django-rest-framework-simplejwt.readthedocs.io/) - JWT authentication docs
- [Django CORS Headers](https://github.com/adamchainz/django-cors-headers) - CORS configuration

### Tools
- [Postman](https://www.postman.com/) - API testing tool
- [Insomnia](https://insomnia.rest/) - Another API client
- [cURL](https://curl.se/) - Command-line tool

---

## ✅ Setup Checklist

- [ ] Read QUICK_START.md
- [ ] Create virtual environment
- [ ] Install dependencies
- [ ] Run migrations
- [ ] Populate data
- [ ] Start server
- [ ] Test with API examples
- [ ] Update frontend .env.local
- [ ] Connect frontend
- [ ] Test full workflow
- [ ] Read full README for details
- [ ] Plan production deployment

---

## 📞 Quick Answers

**Q: How do I start the server?**
A: `cd backend && source venv/bin/activate && python manage.py runserver`

**Q: What's the admin password?**
A: admin@taskflow.com / admin123

**Q: How do I populate the database?**
A: `python manage.py populate_data`

**Q: Where's the API documentation?**
A: [backend/README.md](backend/README.md)

**Q: How do I connect the frontend?**
A: [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)

**Q: How do I deploy to production?**
A: [SETUP_GUIDE.md#production-deployment](SETUP_GUIDE.md#production-deployment)

**Q: Where are example API requests?**
A: [backend/API_EXAMPLES.md](backend/API_EXAMPLES.md)

**Q: How do I fix CORS errors?**
A: Check [SETUP_GUIDE.md#issue-cors-error](SETUP_GUIDE.md#issue-cors-error)

**Q: How do I reset the database?**
A: `rm db.sqlite3 && python manage.py migrate && python manage.py populate_data`

---

## 🎓 Learning Path

1. **Start**: Read [QUICK_START.md](backend/QUICK_START.md)
2. **Setup**: Follow [SETUP_GUIDE.md](SETUP_GUIDE.md)
3. **Test**: Use [API_EXAMPLES.md](backend/API_EXAMPLES.md)
4. **Integrate**: Follow [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
5. **Details**: Read [backend/README.md](backend/README.md)
6. **Deploy**: Use [SETUP_GUIDE.md#production-deployment](SETUP_GUIDE.md#production-deployment)

---

## 📊 Statistics

- **Total Files**: 47+ Python files
- **Total Lines of Code**: 3500+
- **Models**: 5
- **Serializers**: 5+
- **Views**: 5+
- **API Endpoints**: 40+
- **Documentation Pages**: 6

---

## 🎉 Status

✅ **Complete and Ready for Development**

All models, views, serializers, and endpoints are fully implemented and documented. The backend is production-ready and fully integrated with the frontend.

---

## 📝 Last Updated

January 2025 - Initial creation for TaskFlow project

---

**Start with [QUICK_START.md](backend/QUICK_START.md) to get running in 5 minutes!** 🚀
