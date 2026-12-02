# 🚀 Monsta Furniture

 A full-stack web platform pairing a high-performance, SEO-optimized Next.js public website with a real-time Vite + React administrative dashboard, powered by a unified Node.js, Express, and MongoDB API.


Live Website:- "https://monsta-furniture-seven.vercel.app/"

Admin Portal:- "https://adminpanel-jade-two.vercel.app/" 


## 🏗️ Architecture Overview

This project is structured as a full-stack ecosystem divided into three main applications:

1. **Public Website (`Furniture Website`):** Built with **Next.js** for optimal SEO, Server-Side Rendering (SSR) / Static Site Generation (SSG), and fast user experiences.
2. **Admin Panel (`adminpanel`):** Built with **Vite + React** as a fast, interactive Single Page Application (SPA) for managing content, users, analytics, and system settings.
3. **REST API (`mongooseapi`):** Built with **Node.js, Express, and MongoDB** to serve data securely to both the public website and the admin dashboard.

## ✨ Key Features

### 🌐 Public Website (Next.js)
* **SEO Optimized & Fast Loading:** Leverages Next.js App/Pages Router, SSR, and image optimization.
* **User Experience:** Responsive UI with dynamic routing, search, filtering, and user authentication.
* **Interactive Features:** Add To Cart, Checkout and Billing for buying, User Profiles, Add to Wishlist System, etc.

### 🛡️ Admin Panel (Vite + React)
* **Role-Based Access Control (RBAC):** Restricted access for administrators and moderators via JWT authentication.
* **Dashboard & Analytics:** Visual overview of platform metrics, recent activity, and key statistics.
* **Full CRUD Management:** Intuitive interfaces to create, read, update, and delete platform data (users, products, orders, etc.).

### ⚙️ Backend API (Node.js + Express + MongoDB)
* **Unified API:** Serves both the Next.js frontend and Vite admin client with CORS configured for multiple origins.
* **Secure Authentication:** Password hashing with `bcrypt` and stateless authentication via JSON Web Tokens (JWT).
* **Data Modeling:** Structured schemas and validation powered by Mongoose.

## 🛠️ Tech Stack

**Public Website:**
* [Next.js](https://nextjs.org/) - React Framework
* [React](https://reactjs.org/) - UI Library
* [React Slick Slider](https://react-slick.neostack.com/) - React Slick Slider
* [Redux Toolkit](https://redux.js.org/toolkit) - Redux Toolkit for global state management
* [Tailwind CSS] - Styling
* [Axios] - Data fetching

**Admin Panel:**
* [Vite](https://vitejs.dev/) - Frontend Build Tool
* [React](https://reactjs.org/) - UI Library
* [React Router](https://reactrouter.com/) - Client-side routing
* [Context API] - State management
* [Tailwind CSS] - UI Components

**Backend & Database:**
* [Node.js](https://nodejs.org/) - Runtime environment
* [Express.js](https://expressjs.com/) - Web framework
* [MongoDB](https://www.mongodb.com/) - NoSQL Database
* [Mongoose](https://mongoosejs.com/) - MongoDB ODM
* [JSON Web Token (JWT)](https://jwt.io/) - Authentication & Authorization

## 📂 Project Structure

```text
├── furnitureapp/                    # Next.js Public Website
│   ├── public/
│   ├── src/
│   │   ├── app/                   # Next.js routes & layouts
│   │       ├── (route folders)/   # All Page Route Folders containing page.js/.jsx
│   │       ├── components/        # Website UI components
│   │       ├── common/            # Website UI of Common Components
│   │       ├── slice/            # 
│   │       ├── middleware.js      # Middleware routing
│   │       └── global.css         # Gl
│   │       └── favicon.ico        # Website Icon
│   │       └── layout.js          # Layout Component (Main file)
│   │       └── loading.jsx        # Loading Component
│   │       └── not-found.jsx      # Not Found Component
│   │       └── MainContext.jsx    # Context API
│   │       └── page.js            # Home Page
│   │       └── global.css         # Gl
│   ├── next.config.js             # NextJS Configuration File
│   └── package.json               # Packages


├── adminpanel/                  # Vite + React Admin Panel
│   ├── public/
│   ├── src/
│   │   ├── assets/           # Static assets
│   │   ├── components/       # Reusable dashboard components
│   │       ├── pages/        # Admin Route Pages (Dashboard, Users, Company Profile, Products, and so on)
│   │       ├── common/       # Admin views (Dashboard, Users, Settings)
│   │   ├── MainContext.jsx   # Auth & global state
│   │   ├── App.jsx
│   │   └── main.jsx          # All BrowseRoutes having all the routes
│   ├── vite.config.js
│   └── package.json
│   └── index.html


├── mongooseapi/                 # Node.js & Express Backend
│   ├── controllers/        # Business logic
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Public & Admin API routes
│   ├── index.js            # Entry point
│   └── package.json        # Packages
│   └── vercel.json         # Vercel Configuration
└── README.md
```

## 🚀 Getting Started

Follow these instructions to set up and run all three parts of the project locally.

### Prerequisites

* [Node.js](https://nodejs.org/en/download/) (v18+ recommended for Next.js)
* [npm](https://www.npmjs.com/)
* [MongoDB](https://www.mongodb.com/try/download/community) (Local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) URI)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SoftwareDevelopor/monsta-furniture.git
   cd monsta-furniture
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd mongooseapi
   npm install
   ```

3. **Install Public Website (Next.js) Dependencies:**
   ```bash
   cd furnitureapp
   npm install
   ```

4. **Install Admin Panel (Vite) Dependencies:**
   ```bash
   cd adminpanel
   npm install
   ```

### Environment Variables

You will need to configure `.env` files for each of the three directories:

**1. Backend (`mongoose/.env`):**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
WEB_ORIGIN=http://localhost:3000
ADMIN_ORIGIN=http://localhost:5173
NODE_ENV=development
```

**2. Public Website (`web/.env.local`):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/
```

**3. Admin Panel (`admin/.env`):**
```env
VITE_API_URL=http://localhost:5000/
```

### Running the Application

Open **three separate terminal windows/tabs** to run each service concurrently:

**Terminal 1 — Start the Backend Server:**
```bash
cd mongooseapi
npm index.js
# Runs on http://localhost:8000
```

**Terminal 2 — Start the Next.js Website:**
```bash
cd furnitureapp
npm run dev
# Runs on http://localhost:3000
```

**Terminal 3 — Start the Vite Admin Panel:**
```bash
cd adminpanel
npm run dev
# Runs on http://localhost:5173
```

## 🔌 API Endpoints Overview

### Public & Auth Routes
| Method | Endpoint | Description | Access |
All api routes should be in POST method

### Admin Protected Routes
| Method | Endpoint | Description | Access |
All admin protected routed are in POST method


## 📬 Contact

**SAURABH KUMAR** - [@mylinkedin](https://www.linkedin.com/in/saurabh-kumar-178953203/) - saurabhkumar13618@gmail.com
Contact Number: +91 7061352871
Project Link: [https://github.com/SoftwareDevelopor/monsta-furniture.git](https://github.com/SoftwareDevelopor/monsta-furniture.git)