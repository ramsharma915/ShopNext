# ShopNext — MERN Stack E-Commerce Application

ShopNext is a full-stack e-commerce application built with the MERN stack. It provides a shopping experience for customers and product/order management capabilities for administrators.

## 🚀 Live Deployment

- **Live Website (Frontend + Backend):** https://shopnext-5o3s.onrender.com/

The frontend and backend are deployed under the same Render URL. The backend API is available through the application's `/api/...` routes.

## ✨ Features

### Customer
- User registration and login
- Email OTP verification during registration
- Browse products and view product details
- Add products to the shopping cart
- Manage cart quantities and items
- Place orders using Cash on Delivery (COD)
- View personal order details

### Admin
- Admin role-based access
- Manage products
- View and manage orders
- View users and application information

## 🛠️ Tech Stack

**Frontend**
- React
- Vite
- React Router
- Redux Toolkit
- Tailwind CSS
- Axios
- React Icons / Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT) authentication
- bcrypt for password hashing
- Multer and Cloudinary for image uploads
- Nodemailer for email OTP verification

## 📁 Project Structure

```text
ShopNext-Ecom-Web/
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── index.js
├── src/
│   ├── components/
│   ├── pages/
│   ├── redux/
│   └── ...
├── public/
├── package.json
└── README.md
```

*The structure above is a representative overview; adjust folder names if your project differs.*

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ramsharma915/ShopNext
cd ShopNext-Ecom-Web
```

### 2. Install dependencies

If the root package runs the frontend and backend scripts:

```bash
npm install
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the `backend` directory. Add the variables used by your backend:

```env
PORT=2000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Configure any additional variables required by your implementation, such as SMTP/Gmail and Cloudinary credentials.

**Never commit real passwords, API keys, tokens, or `.env` files to GitHub.**

### 4. Start the backend

```bash
cd backend
npm start
```

### 5. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Vite will show the local frontend URL in the terminal, usually `http://localhost:5173`.

## 🔐 Authentication & Security

- Passwords are hashed before being stored.
- JWT is used for authenticated API requests.
- Protected routes restrict access to authenticated users.
- Admin-only operations use role-based authorization.
- Keep all secrets in environment variables.

## 🛒 Payment

The current project supports **Cash on Delivery (COD)**. Online payment integration can be added in a future version.

## 🔮 Future Improvements

- Online payment gateway integration
- Product reviews and ratings
- Wishlist functionality
- Order tracking
- Improved product filtering and sorting

## 👨‍💻 Developer

**Ram Sharma**  
- GitHub: https://github.com/ramsharma915
- Portfolio: https://portfolio-ramsharma915.vercel.app/

---

If you find this project useful, consider giving the repository a ⭐ on GitHub.
