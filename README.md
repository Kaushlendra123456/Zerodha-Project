# Pandey Stock Trading Platform

A MERN stack learning project built to understand the workflow of a stock trading platform like Zerodha. The branding and content have been customized for this project.

> This is a learning project. Prices are static/simulated and no real trading happens.

## Features
- Signup and login with JWT authentication
- Password hashing with bcrypt
- User-specific holdings, positions and orders
- Simulated Buy/Sell orders that update holdings and average price
- Sell quantity validation
- Protected Express routes
- Demo portfolio for new users

## Tech Stack
- **Frontend:** React, Bootstrap
- **Dashboard:** React, MUI, Chart.js, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas

## Folder Structure
- `backend/` - REST API (port 3002)
- `frontend/` - Landing site, signup and login (port 3000)
- `dashboard/` - Trading dashboard (port 3001)

## Run Locally
Run `npm install` in each folder.

`backend/.env`

    MONGO_URL=your_mongodb_url
    JWT_SECRET=your_secret
    JWT_EXPIRES_IN=7d

`frontend/.env`

    REACT_APP_API_URL=http://localhost:3002
    REACT_APP_DASHBOARD_URL=http://localhost:3001

`dashboard/.env`

    PORT=3001
    REACT_APP_API_URL=http://localhost:3002
    REACT_APP_FRONTEND_URL=http://localhost:3000

Start the backend with `node index.js`, and the frontend and dashboard with `npm start`.

## Author
Kaushlendra Pandey
[GitHub](https://github.com/Kaushlendra123456) | [LinkedIn](https://www.linkedin.com/in/kaushlendra-pandey-730520322/)
