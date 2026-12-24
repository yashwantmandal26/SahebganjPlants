# Project Overview
Build a full-stack E-commerce plant nursery web application named "SahebjanjPlants" using Next.js (App Router), Tailwind CSS, and Firebase (Auth, Firestore, Storage).

## 1. UI/UX Design Requirements (Strict adherence to reference UI)
The design must closely replicate the provided reference UI. 
- **Colors:** White background, dark green accents (#1A3614), and black text. Clean, modern, and highly mobile-responsive.
- **Top Announcement Bar:** Dark green background with white text (e.g., "🌱 Secure Packaging | Fast Delivery").
- **Header:** 
  - Left: Contact number (+91 XXXXX XXXXX)
  - Center: Text-based clean logo "SahebjanjPlants"
  - Right: Search icon, User profile icon, and Cart icon (with badge).
- **Navigation Menu:** Horizontal list of categories (Indoor plants, Outdoor, Fruit plants, Flower plants).
- **Category Highlights (Circular):** Below the navbar, create a horizontally scrollable row of circular image icons with text underneath (e.g., Daily Deals, Indoor, Outdoor, Fruits, Flowers). 
- **Hero Section:** Large, edge-to-edge aesthetic image of a home interior with plants. Overlay a glassmorphism or solid light card on the bottom-left of the image containing the text "Bring nature home" and a black, rounded "Shop Now" button.
- **Floating Button:** Add a floating WhatsApp icon at the bottom right of the screen.

## 2. Business Logic & Cart (Customer Facing)
- **Tagline:** "Sahibganj's Most Affordable & Premium Plant Nursery."
- **Address Display:** Rashul Pur Dahala, Ward Number 5, Sahibganj, Jharkhand 816109.
- **Cart System:** Users can add plants, increment/decrement quantity, and view total.
- **Delivery Logic (Sahibganj Only):** 
  - If Cart Subtotal < ₹150 -> Add ₹30 Delivery Charge.
  - If Cart Subtotal >= ₹150 -> Delivery Charge is ₹0.
- **Checkout Process (NO PAYMENT GATEWAY):** 
  - Only Cash on Delivery (COD) is supported.
  - Create a checkout form collecting User Name and Address.
  - Implement a `handleCheckout` function that concatenates the cart items, total price (including delivery), customer name, and address into a clean, emoji-formatted string.
  - Redirect the user to WhatsApp using: `window.open('https://wa.me/91XXXXXXXXXX?text=' + encodeURIComponent(orderMessage), '_blank')`.

## 3. Admin Panel & Firebase (Client Facing)
- **Protected Route:** Create a `/admin` route protected by Firebase Email/Password Authentication.
- **CRUD Interface:** A simple, mobile-friendly dashboard table showing all plants with "Edit" and "Delete" actions.
- **Add Product Form:** Fields for Name, Price, Category (Dropdown), and Image upload.
- **Crucial Image Optimization:** Integrate the `browser-image-compression` package. When the admin selects an image, it MUST be compressed to under 200KB before being uploaded to Firebase Storage to minimize costs.
- **Database:** Store product details and the resulting Firebase Storage image URL in a Firestore collection named `plants`.

## 4. Initialization Phase
Start by providing the required command to create the Next.js app, install all necessary dependencies (including firebase, lucide-react for icons, and browser-image-compression), and set up the folder structure for the App Router.