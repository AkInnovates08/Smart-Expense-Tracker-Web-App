# Smart Expense Tracker Web App

A full-stack MERN application for managing personal finances, tracking income and expenses, visualizing financial insights, and maintaining transaction records through a modern and responsive dashboard.

---

## Project Overview

Smart Expense Tracker is a finance management web application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The application enables users to manage transactions, monitor spending habits, analyze financial data through charts, and maintain complete control over personal finances.

The project demonstrates full-stack development concepts including REST APIs, MongoDB integration, CRUD operations, authentication, state management, dashboard analytics, responsive UI design, and data visualization.

---

## Features

### Authentication System

* User Registration
* User Login
* Session Management
* Protected Application Access
* Logout Functionality

### Dashboard

* Total Income Overview
* Total Expense Overview
* Net Savings Calculation
* Total Transactions Counter
* Financial Analytics Dashboard
* Income vs Expense Pie Chart
* Financial Summary Bar Chart

### Transaction Management

* Add New Transaction
* View Transactions
* Edit Existing Transactions
* Delete Transactions
* Search Transactions
* Filter Transactions by Type
* Responsive Transaction Table

### Analytics

* Income Analysis
* Expense Analysis
* Savings Calculation
* Financial Overview Charts
* Real-Time Dashboard Updates

### User Interface

* Professional FinTech Design
* Sidebar Navigation
* Responsive Layout
* Modern Dashboard Cards
* Interactive Charts
* Clean User Experience

---

## Tech Stack

### Frontend

* React.js
* Axios
* Chart.js
* React ChartJS 2
* JavaScript
* HTML5
* CSS3

### Backend

* Node.js
* Express.js
* REST API

### Database

* MongoDB
* Mongoose

### Authentication

* bcryptjs
* Session Storage

### Development Tools

* Vite
* Nodemon
* Git
* GitHub

---

## Project Structure

```bash
Smart-Expense-Tracker-Web-App
│
├── client
│   ├── src
│   │   ├── components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── transactions
│   │   │       ├── TransactionForm.jsx
│   │   │       ├── TransactionTable.jsx
│   │   │       └── EditTransactionModal.jsx
│   │   │
│   │   ├── pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Transactions.jsx
│   │   │
│   │   ├── services
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server
│   ├── controllers
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   └── transactionController.js
│   │
│   ├── models
│   │   ├── User.js
│   │   └── Transaction.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── transactionRoutes.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation Guide

### Clone Repository

```bash
git clone https://github.com/your-username/smart-expense-tracker-web-app.git
```

### Navigate to Project

```bash
cd smart-expense-tracker-web-app
```

---

## Backend Setup

```bash
cd server

npm install
```

### Create .env File

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string
```

### Start Backend

```bash
npm run dev
```

Backend URL:

```bash
http://localhost:5000
```

---

## Frontend Setup

```bash
cd client

npm install
```

### Start Frontend

```bash
npm run dev
```

Frontend URL:

```bash
http://localhost:5173
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
```

```http
POST /api/auth/login
```

---

### Transactions

```http
GET /api/transactions
```

```http
POST /api/transactions
```

```http
PUT /api/transactions/:id
```

```http
DELETE /api/transactions/:id
```

---

### Dashboard

```http
GET /api/dashboard/summary
```

---

## Sample Test Data

### Income

```json
{
  "type": "income",
  "category": "Salary",
  "amount": 50000,
  "description": "Monthly Salary"
}
```

### Expense

```json
{
  "type": "expense",
  "category": "Food",
  "amount": 3000,
  "description": "Restaurant Expense"
}
```

---

## Key Learning Outcomes

* MERN Stack Development
* REST API Design
* MongoDB Integration
* CRUD Operations
* Authentication System
* State Management
* Responsive UI Design
* Data Visualization
* Component-Based Architecture
* Full-Stack Application Development

---

## Future Enhancements

* JWT Authentication
* Budget Management Module
* Expense Categories Dashboard
* Monthly Reports
* CSV Export
* PDF Report Generation
* Email Notifications
* Dark Mode
* Mobile Application
* Cloud Deployment




---

## License

This project is developed for educational, portfolio, and learning purposes.

---