# 🍔 Zomato Clone - MERN Stack

A full-stack food delivery and discovery platform built with MongoDB, Express.js, React, and Node.js.

![Zomato Clone](https://img.shields.io/badge/MERN-Stack-green) ![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

### For Users
- 📱 **Reels-style Food Feed** - Swipe through food videos
- ❤️ **Like & Save** - Save your favorite food items
- 💬 **Comments** - Engage with food content
- 👤 **User Profile** - View saved items and stats
- 🌙 **Dark/Light Mode** - Theme toggle support

### For Food Partners
- 🏪 **Partner Dashboard** - Manage your restaurant profile
- 📹 **Video Upload** - Upload food videos with descriptions
- 📊 **Analytics** - View likes, saves, and engagement metrics
- 🔐 **Secure Auth** - JWT-based authentication

## 🛠️ Tech Stack

| Frontend | Backend | Database |
|----------|---------|----------|
| React 19 | Express 5 | MongoDB |
| Vite | Node.js | Mongoose |
| React Router 7 | JWT Auth | ImageKit |
| Axios | Multer | - |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- ImageKit account (for media)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/zomato-clone.git
cd zomato-clone
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend/vite-project
npm install
```

4. **Environment Setup**
```bash
# In backend folder, create .env file
cp .env.example .env
# Edit .env with your credentials
```

5. **Run Development Servers**

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend/vite-project
npm run dev
```

## 📁 Project Structure

```
zomato-clone/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   ├── middlewares/    # Auth & validation
│   │   └── services/       # External services
│   └── server.js           # Entry point
│
├── frontend/
│   └── vite-project/
│       ├── src/
│       │   ├── components/ # Reusable components
│       │   ├── pages/      # Page components
│       │   ├── routes/     # React Router config
│       │   └── styles/     # CSS files
│       └── index.html
│
└── README.md
```

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/food-partner/register` | Partner registration |
| POST | `/api/auth/food-partner/login` | Partner login |

### Food
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/food` | Get all food items |
| POST | `/api/food` | Create food item |
| POST | `/api/food/:id/like` | Like a food item |
| POST | `/api/food/:id/save` | Save a food item |
| GET | `/api/food/:id/comments` | Get comments |
| POST | `/api/food/:id/comments` | Add comment |

## 🌐 Deployment

### Backend (Railway/Render)
1. Connect your GitHub repo
2. Set environment variables
3. Deploy!

### Frontend (Vercel)
1. Import project from GitHub
2. Set root directory: `frontend/vite-project`
3. Deploy!

## 📸 Screenshots

| Home Feed | Partner Profile | User Profile |
|-----------|-----------------|--------------|
| Reels-style feed | Video grid | Saved items |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👩‍💻 Author

**Anjali Khurana**

---

⭐ Star this repo if you found it helpful!
