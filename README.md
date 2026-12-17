#  StockMate – Smart Inventory Management System

A full-stack inventory management application designed to help businesses manage products, monitor stock levels, and track inventory value through a simple and intuitive dashboard.

 **Live Demo:** https://stockmate-drab.vercel.app/

 **GitHub Repository:** https://github.com/harnishoff03-oss/Stockmate

---

##  Project Overview

StockMate is a web-based inventory management system that allows administrators to manage product information, monitor available quantities, and maintain organized inventory records.

The application provides a dashboard displaying important inventory statistics and allows authorized administrators to perform inventory operations securely.

##  Features

-  Secure Admin Login and Authentication
-  Interactive Inventory Dashboard
-  Add New Products
-  Edit Existing Products
-  Delete Products
-  Search Products by Name or SKU
-  Filter Products by Category
-  Calculate Total Inventory Value
-  Monitor Low Stock Levels
-  Guest Mode with Restricted Operations
-  Cloud Database Integration

##  Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

### Authentication & Security
- JSON Web Token (JWT)
- bcryptjs

### Development & Deployment Tools
- Visual Studio Code
- Git
- GitHub
- GitHub Desktop
- Vercel
- Render

##  Project Architecture

```text
StockMate/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

##  Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/harnishoff03-oss/Stockmate.git
```

### 2. Navigate to the Project

```bash
cd Stockmate
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following environment variables using your own credentials:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend development server will provide a local URL, usually:

```text
http://localhost:5173
```

##  Security

- Sensitive credentials are stored in environment variables.
- Authentication uses JWT.
- Password verification uses bcryptjs.
- Environment files should never be uploaded to GitHub.

##  Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

##  Future Enhancements

- Inventory transaction history
- Advanced sales and purchase reports
- Barcode scanning
- Export inventory reports to PDF and Excel
- Multiple user roles
- Email notifications for low stock

##  Developer

**B Harnish**

Artificial Intelligence & Data Engineering Student

Jain University, Karnataka, India

GitHub: https://github.com/harnishoff03-oss

---

 If you find this project useful, consider giving the repository a star!
 ## 📸 Project Screenshots

### 1. Dashboard
![StockMate Dashboard](screenshots/dashboard.png.png)

### 2. Admin Login
![Admin Login](screenshots/admin-login.png.png)

### 3. Add Product
![Add Product](screenshots/add-product.png.png)

### 4. Product Management
![Product Management](screenshots/product-management.png.png)

## ✨ Features

- Secure Admin Login and Authentication
- Add new inventory products.
- Edit existing product details.
- Delete products from inventory.
- Search products by name or SKU.
- Filter products by category.
- Real-time inventory statistics.
- Total product value calculation.
- Low-stock monitoring.
- MongoDB database integration.
- Responsive user interface.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

**Tools & Deployment**
- Visual Studio Code
- Git & GitHub
- GitHub Desktop
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)
