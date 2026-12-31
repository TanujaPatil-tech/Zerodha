# 📈 Zerodha Clone – Stock Trading Platform

A full-stack stock trading platform inspired by Zerodha, built using the MERN stack. This project provides a trading-style dashboard where users can register, log in, view stock holdings, monitor their portfolio, and manage buy and sell transactions.

The application demonstrates full-stack web development, REST API integration, database management, authentication, and deployment.

## 🏗️ Project Architecture

The Zerodha Clone project is divided into three main parts:

### 1. Frontend
- Built using React.js.
- Provides the user interface for the application.
- Handles user interactions and API requests.

### 2. Dashboard
- Provides portfolio and trading-related information.
- Displays user account details.
- Supports dashboard interactions and authentication.

### 3. Backend
- Built using Node.js and Express.js.
- Handles API requests and application logic.
- Manages authentication and database operations.
- Uses MongoDB to store application data.

### 🔄 Application Workflow

1. Users interact with the frontend.
2. Frontend communicates with the backend through APIs.
3. Backend processes requests and interacts with MongoDB.
4. The application returns the required data to the frontend and dashboard.

## ✨ Features

- **User Authentication:** Secure user signup and login functionality.
- **Dashboard:** Interactive dashboard for viewing trading information.
- **Holdings:** Display user stock holdings and portfolio details.
- **Positions:** View current trading positions.
- **Buy Stocks:** Place stock buy orders through the dashboard.
- **Sell Stocks:** Manage and sell existing holdings.
- **Order Management:** View and manage trading orders.
- **Database Integration:** Store and retrieve user and trading information using MongoDB.
- **Responsive Interface:** User-friendly dashboard design.
- **Cloud Deployment:** Deployed using Render.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database management |
| JWT / Authentication | User authentication |
| Git & GitHub | Version control |
| Render | Deployment |

## 📂 Project Structure

```text
Zerodha/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── index.js
│   └── package.json
│
├── dashboard/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- MongoDB or MongoDB Atlas
- Git
- VS Code or another code editor

### 1. Clone the Repository

```bash
git clone https://github.com/TanujaPatil-tech/Zerodha.git
```

### 2. Navigate to the Project

```bash
cd Zerodha
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the actual variable names required by your backend code. Never upload your `.env` file to GitHub.

### 5. Start the Backend

```bash
npm start
```

### 6. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

### 7. Start the Dashboard

Open another terminal:

```bash
cd dashboard
npm install
npm start
```

Check the scripts inside each `package.json` if your project uses different commands, such as `npm run dev`.

## 🌐 Live Demo

**Frontend:** https://zerodha-2-wnot.onrender.com/

**Dashboard:** https://zerodha-d.onrender.com/

**Backend:** https://zerodha-1-pqzv.onrender.com/

## 🔒 Security Features

- User authentication and authorization.
- Secure password handling.
- Environment variables for sensitive configuration.
- Cookie-based session handling.
- Backend API protection.

## 🎯 Project Objective

The objective of this project is to develop a stock trading platform inspired by Zerodha while gaining practical experience in React.js, Node.js, Express.js, MongoDB, API development, authentication, and full-stack application deployment.

## 📚 Future Improvements

- Improve dashboard UI and user experience.
- Add more portfolio analytics.
- Enhance application security.

## 👩‍💻 Author

**Tanuja Patil**

- GitHub: [TanujaPatil-tech](https://github.com/TanujaPatil-tech)
- LinkedIn: [Tanuja Patil](https://www.linkedin.com/in/tanuja-patil-b08449392/)

---

⭐ If you like this project, consider giving it a star!
