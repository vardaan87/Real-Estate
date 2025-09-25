# 🏠 Trendy Homes

Trendy Homes is a **modern real estate marketplace** built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js), integrated with **JWT**, **Firebase**, and **Google OAuth** for secure user authentication. 
It enables users to browse, create, update, and manage real estate listings with an intuitive and responsive UI.

---

## 🔥 Features

- 🔐 **Advanced Authentication**
  - JSON Web Tokens (JWT) for session management
  - Firebase authentication
  - Google OAuth integration

- 🏘️ **Real-world CRUD Operations**
  - Add, update, delete, and view property listings
  - Listings stored in MongoDB via a secure Express API

- 📤 **Image Uploads**
  - Upload property images for more attractive listings

- 🔍 **Advanced Search**
  - Search by location, price, type, and more

- ⚙️ **User Profile & Listing Management**
  - View personal listings
  - Edit or delete posted properties

- 🌐 **Full-Stack Deployment**
  - Deployable using platforms like **Render**

---

## 🧱 Tech Stack

### Frontend (`/client`)
- **React.js** with **Vite**
- **Redux Toolkit** for global state management
- **Tailwind CSS** for styling
- **Firebase** & **Google OAuth** for authentication

### Backend (`/api`)
- **Node.js** + **Express.js**
- **MongoDB** with **Mongoose**
- **JWT** for protected routes and sessions

---

## 📁 Project Structure

REAL-ESTATE-MAIN/
│
├── api/ # Backend (Express API)
│ ├── controllers/ # Business logic (auth, listings, user)
│ ├── models/ # MongoDB models
│ ├── routes/ # API routes
│ └── utils/ # Helper functions
│
├── client/ # Frontend (React + Vite)
│ ├── public/
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── pages/ # React route pages
│ │ ├── redux/ # Redux Toolkit slice for user
│ │ ├── firebase.js # Firebase config
│ │ └── main.jsx # Entry point
│ └── tailwind.config.js # Tailwind CSS config
│
├── .env # Environment variables
├── README.md
└── package.json # Root-level for backend


> ⚠️ Note: There are **two `package.json` files** — one at the root (`/api`) for backend and one inside `/client` for frontend.

---

## ⚙️ Getting Started

### 🔧 Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- Firebase project (for Google OAuth)
- Render or similar platform for deployment (optional)

---

## 🚀 Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vardaan87/Real-Estate.git
cd Real-Estate
Run The Project 
1. npm install
2. cd client
npm install
3. npm run dev
```

📚 Future Improvements

Chat between property owners and users

Map integration for location-based search

Favorites and saved listings
