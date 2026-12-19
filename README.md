# 🐾 PawLink

### A Digital Platform for Pet Adoption, Pet Care & Pet Services

PawLink is a web application designed to connect pet owners, people looking to adopt animals, pet shops, and veterinarians through a unified platform.

The project brings together pet adoption, online shopping, veterinary services, and community-oriented features to make pet care more accessible and convenient.

## ✨ Features

- **Pet Adoption:** Browse animals and manage adoption requests.
- **Pet Shop:** Explore products and access shopping functionality.
- **Veterinary Services:** Discover veterinary services and manage appointments.
- **User Accounts:** Registration, login, authentication, and profile-related functionality.
- **Social Features:** Posts, reviews, favourites, and wishlists.
- **Notifications:** Receive application notifications.
- **Administration:** Dedicated administration functionality, reports, and analytics.
- **Authentication Integrations:** Google and Facebook OAuth support.
- **Email Services:** Email verification and password-reset functionality.

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- React Router
- Tailwind CSS
- React Hook Form
- Zod
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Passport.js
- Multer
- Nodemailer
- bcryptjs

## 📁 Project Structure

```text
PawLink/
│
├── backend/
│   ├── config/          # Database and authentication configuration
│   ├── controllers/     # Application logic
│   ├── middlewares/     # Authentication, roles and uploads
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── utils/           # Email and notification utilities
│   ├── uploads/         # Uploaded files (not tracked by Git)
│   ├── index.js         # Backend entry point
│   └── package.json
│
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── pages/       # Application pages
│   │   ├── utils/       # Frontend utilities
│   │   └── ...
│   └── package.json
│
├── Project_Design/
│   └── UI_UX/           # UI/UX design resources
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js and npm
- MongoDB database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/abdouflach/PawLink.git
cd PawLink
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=3000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

FRONTEND_URL=http://localhost:5173
FRONTEND_CALLBACK=http://localhost:5173/oauth-success

# Email configuration
EMAIL=your_email
EMAIL_PASS=your_email_app_password

# Google OAuth (optional)
GOOGLE_ID=your_google_client_id
GOOGLE_SECRET=your_google_client_secret

# Facebook OAuth (optional)
FB_ID=your_facebook_app_id
FB_SECRET=your_facebook_app_secret

# Admin account configuration
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
npm run dev
```

The backend runs on port `3000` by default.

### 3. Configure the Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Keep credentials and private configuration in local `.env` files.

Never commit database credentials, JWT secrets, email passwords, OAuth credentials, or administrator passwords to GitHub.

OAuth and email features require their corresponding credentials to be configured.

## 🎨 UI/UX Design

The repository includes a `Project_Design/UI_UX` directory containing design resources for the PawLink interface.

## 👥 Contributors

Developed as a collaborative project.

