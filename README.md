# 🏬 Super Mall - Shopping Mall Management App

A modern, feature-rich web application for Indian shopping malls that helps visitors explore shops, discover offers, browse categories, and navigate floors seamlessly.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [User Roles](#user-roles)
- [Screenshots](#screenshots)
- [Deployment](#deployment)

## 🎯 Overview

Super Mall is a comprehensive shopping mall management application designed to enhance the shopping experience for visitors while providing mall administrators with powerful tools to manage shops, offers, categories, and floor layouts.

**Live Project**: https://lovable.dev/projects/7e94a3d0-e574-412f-bbf4-324fbd4f2ca2

## ✨ Features

### For Visitors (User Dashboard)
- **🏠 Home Page** - Beautiful landing page with mall highlights and quick navigation
- **🏪 Shops Directory** - Browse all shops with details, timings, and contact info
- **🏷️ Offers & Deals** - Discover current promotions and discounts
- **📂 Categories** - Filter shops by category (Electronics, Food, Cinema, Fashion, etc.)
- **🏢 Floor Navigation** - View shops organized by floor (4 floors)

### For Administrators (Admin Panel)
- **Shop Management** - Add, edit, delete shop information
- **Offer Management** - Create and manage promotional offers
- **Category Management** - Organize shops into categories
- **Floor Management** - Map shops to specific floors

### General Features
- 🔐 Firebase Authentication (Email/Password)
- 📱 Fully Responsive Design (Mobile, Tablet, Desktop)
- 🌙 Modern UI with smooth animations
- ⚡ Real-time data sync with Firestore
- 🔍 Search and filter capabilities

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend UI library |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | Pre-built UI components |
| **Firebase Auth** | User authentication |
| **Cloud Firestore** | NoSQL database |
| **React Router** | Client-side routing |
| **Lucide React** | Icon library |
| **Framer Motion** | Animations |

## 📁 Project Structure

```
src/
├── assets/              # Images and static assets
├── components/
│   ├── admin/           # Admin panel components
│   │   ├── AdminShops.tsx
│   │   ├── AdminOffers.tsx
│   │   ├── AdminCategories.tsx
│   │   └── AdminFloors.tsx
│   ├── dashboard/       # User dashboard components
│   │   ├── DashboardHome.tsx
│   │   ├── ShopsPage.tsx
│   │   ├── OffersPage.tsx
│   │   ├── CategoriesPage.tsx
│   │   └── FloorsPage.tsx
│   └── ui/              # Reusable UI components (shadcn)
├── contexts/
│   └── AuthContext.tsx  # Authentication context
├── data/
│   └── mallData.ts      # Initial/mock data
├── hooks/               # Custom React hooks
├── lib/
│   ├── firebase.ts      # Firebase configuration
│   └── utils.ts         # Utility functions
├── pages/
│   ├── Index.tsx        # Landing page
│   ├── Login.tsx        # User login
│   ├── Dashboard.tsx    # User dashboard
│   ├── AdminLogin.tsx   # Admin login
│   └── AdminDashboard.tsx # Admin panel
├── types/
│   └── mall.ts          # TypeScript interfaces
├── App.tsx              # Root component with routes
├── main.tsx             # Entry point
└── index.css            # Global styles & design tokens
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd super-mall

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Environment Setup

Firebase is pre-configured in `src/lib/firebase.ts`. For your own deployment, update the Firebase config with your project credentials.

## 👥 User Roles

### Regular Users
- Access via `/login`
- Can browse shops, offers, categories, and floors
- Read-only access to mall information

### Administrators
- Access via `/admin-login`
- Full CRUD access to all mall data
- Manage shops, offers, categories, and floor mappings

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## 🚀 Deployment

### Using Lovable
1. Open [Lovable Project](https://lovable.dev/projects/7e94a3d0-e574-412f-bbf4-324fbd4f2ca2)
2. Click **Share → Publish**

### Custom Domain
1. Navigate to **Project > Settings > Domains**
2. Click **Connect Domain**
3. Follow DNS configuration instructions

Read more: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## 📄 License

This project is private and proprietary.

---

Built with ❤️ using [Lovable](https://lovable.dev)
