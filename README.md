# SahebjanjPlants

SahebjanjPlants is a Next.js plant nursery storefront for Sahibganj with a clean Plant Orbit-inspired UI, a WhatsApp-first checkout flow, and a Firebase-backed admin dashboard.

## Features

- Storefront built with Next.js App Router and Tailwind CSS
- Mobile-first UI with announcement bar, category navigation, hero section, and floating WhatsApp button
- Cart with quantity controls, delivery logic, and WhatsApp COD checkout
- Protected `/admin` dashboard with Firebase Email/Password authentication
- Product CRUD backed by Firestore
- Compressed product images stored as data URLs for a free-tier setup

## Tech Stack

- Next.js 15
- React 19
- Tailwind CSS
- Firebase Auth
- Firestore
- browser-image-compression
- lucide-react

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Add a `.env.local` file in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

3. Run the development server:

```bash
npm run dev
```

The app will usually start on `http://localhost:3000`. If that port is busy, Next.js will choose the next available port.

## Production Build

```bash
npm run build
npm run start
```

## Firebase Setup

Required Firebase services:

- Authentication with Email/Password enabled
- Firestore database

The admin panel expects a Firestore collection named `plants`.

## Deployment

This project is ready for Vercel deployment.

Basic steps:

1. Push the repository to GitHub.
2. Import the GitHub repo into Vercel.
3. Add the same Firebase environment variables in Vercel.
4. Deploy.

## Notes

- Firebase Storage is not required in the current setup.
- Product images are compressed before being saved.
- The admin route is protected by Firebase authentication.