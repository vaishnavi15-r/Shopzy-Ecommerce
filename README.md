# 🛍️ Shopzy – E-Commerce Web Application

Shopzy is a modern, responsive e-commerce web application built using React and Vite. It provides a simple online shopping experience with product browsing, shopping bag management, coupon discounts, checkout, and simulated payment processing.

## 🌐 Project Overview

Shopzy is designed to make the online shopping journey simple and user-friendly, from exploring products to completing checkout and receiving order confirmation.

## ✨ Features

### 1. Product Listing
- Browse available products.
- View product images, prices and details.
- Add products to the shopping bag.

### 2. Shopping Bag
- View selected products.
- Update product quantities.
- Remove products.
- View the calculated subtotal.

### 3. Coupon Management
- Browse available discount coupons.
- Apply eligible coupon codes.
- Calculate discounts automatically.
- Remove applied coupons.

### 4. Checkout
- Enter and validate delivery address.
- Select a payment method.
- Review order items and pricing.
- Calculate delivery charges and final payable amount.

### 5. Payment Processing
- Simulated successful payment.
- Simulated payment failure.
- Retry payment after failure.
- Preserve the shopping bag when payment fails.

### 6. Order Confirmation
- Display order ID.
- Show payment method and amount.
- Display delivery address.
- Show ordered products and estimated delivery date.

### 7. Responsive Design
- Responsive layouts for desktop and mobile devices.
- User-friendly shopping experience across screen sizes.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Web structure |
| CSS3 | Styling and responsive layouts |
| React Router | Page navigation |
| React Context API | Shared shopping bag state |
| Local Storage | Browser-side order and application data persistence |
| Git & GitHub | Version control and source code management |

## 💳 Mock Payment Testing

This project uses simulated payment processing. No actual financial transaction takes place.

Use the following dummy UPI IDs to test payment scenarios:

| UPI ID | Expected Result |
|---|---|
| `test@upi` | Successful payment |
| `success@upi` | Successful payment |
| `fail@upi` | Failed payment |

**Note:** These are dummy testing IDs, not real UPI accounts.

## 🚀 Getting Started

Follow these steps to run Shopzy locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/vaishnavi15-r/Shopzy-Ecommerce.git
```

### 2. Navigate to the project directory

```bash
cd Shopzy-Ecommerce
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

## 📁 Project Structure

```text
Shopzy-Ecommerce/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   ├── coupons.js
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Bag.jsx
│   │   ├── Checkout.jsx
│   │   ├── Coupons.jsx
│   │   ├── PaymentFailed.jsx
│   │   ├── Products.jsx
│   │   └── Success.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🎨 Design & Development Approach

The application follows a component-based architecture using React. Reusable components and shared cart state help maintain consistency across different shopping screens.

The checkout process uses simulated payment responses instead of a real payment gateway, allowing successful and failed payment scenarios to be demonstrated without processing real transactions.

## 🔮 Future Improvements

- Integrate a real payment gateway.
- Develop backend APIs and database integration.
- Add user registration and authentication.
- Implement order history and tracking.
- Add product search, filtering and sorting.
- Introduce automated testing.

## 👩‍💻 Author

**Vaishnavi Vishvas Bovane**

GitHub: [vaishnavi15-r](https://github.com/vaishnavi15-r)

## 📌 Project Links

- **GitHub Repository:** https://github.com/vaishnavi15-r/Shopzy-Ecommerce
- **Live Demo:** Coming soon.
- **Demo Video:** Coming soon.

---

*Built with React and Vite.*
