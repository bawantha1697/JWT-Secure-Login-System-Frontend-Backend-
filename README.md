JWT Secure Login System – Project Documentation
1️⃣ Project Overview

This project is a JWT-based secure login system built using:

Backend: Node.js + Express + JWT

Frontend: Vue.js

Purpose: To allow users to login securely and access protected routes using JSON Web Tokens (JWT).

2️⃣ Project Structure
Backend (my-backend folder)
my-backend/
 ├─ index.js          // Main backend server file
 ├─ package.json

Frontend (my-vue-app folder)
my-vue-app/
 ├─ src/
 │   ├─ components/
 │   │    └─ LoginForm.vue  // Login form component
 │   ├─ views/
 │   │    └─ Profile.vue    // Protected profile page
 │   ├─ App.vue
 │   └─ main.js
 ├─ package.json

3️⃣ Backend – Step by Step

Install dependencies

npm init -y
npm install express cors jsonwebtoken


Setup server (index.js)

Express server running on port 5000

Use CORS to allow frontend requests

Use express.json() to parse JSON bodies

Create temp user

const USER = { id: 1, username: "admin", password: "1234" }


JWT secret

const JWT_SECRET = "mysecretkey"


Login route (/login)

Checks username & password from request

Returns JWT token if credentials are correct

Returns 401 Unauthorized if credentials invalid

JWT verify middleware

Checks Authorization header

Validates token

Allows access to protected routes

Protected route (/profile)

Only accessible if JWT is valid

Returns user data

Start server

node index.js


Open browser: http://localhost:5000/ → “Backend is running 🚀”

4️⃣ Frontend – Step by Step

Create Vue project

npm install -g @vue/cli
vue create my-vue-app


Install Axios

npm install axios


Create LoginForm component

Inputs for username and password

Submit button triggers axios POST to backend /login

Save JWT token in localStorage

Show success or error message

Connect backend

axios.post('http://localhost:5000/login', { username, password })


If successful → save token

Else → show error message

Protected route (Profile page)

Axios GET to /profile

Header: Authorization: Bearer <token>

Optional: Vue Router

Login page (/)

Profile page (/profile)

Redirect to /profile after login

5️⃣ Usage Steps

Start backend server:

node index.js


Start frontend:

npm run serve


Open browser: http://localhost:8080

Login with:

Username: admin
Password: 1234


After login:

JWT token saved in localStorage

Redirected to Profile page

Profile page fetches protected data using token

6️⃣ Key Points

JWT token is stored in browser

Backend verifies token before allowing access to protected routes

Login fails if credentials incorrect

Frontend shows appropriate success/error messages
