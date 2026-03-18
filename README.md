# 💬 Real-Time Chat Application

A full-stack **real-time chat application** built using the **MERN stack** and **Socket.io**.  
This app enables users to communicate instantly with features like authentication, unread message tracking, and image sharing.

---

## 🚀 Features

- 🔐 JWT-based Authentication (Signup/Login)
- 💬 Real-time messaging with Socket.io
- 🟢 Online users tracking
- 📩 Unread message count in sidebar
- ✅ Seen/Read message status
- 🖼️ Image sharing using Cloudinary
- 👤 Update user profile
- 🔄 Persistent login with token verification

---

## 🏗️ Tech Stack

### Frontend
- React.js
- Context API
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- Socket.io

### Other Tools
- JWT (Authentication)
- Bcrypt (Password hashing)
- Cloudinary (Image upload)

---

## 📂 Project Structure
```bash
backend/
│
├── controllers/
│   ├── userController.js
│   └── messageController.js
│
├── models/
│   ├── User.js
│   └── Message.js
│
├── routes/
│   ├── userRoutes.js
│   └── messageRoutes.js
│
├── middleware/
│   └── auth.js
│
├── lib/
│   ├── db.js
│   ├── cloudinary.js
│   └── utils.js
│
├── server.js
```

# ⚙️ Setup Instructions

###1️⃣ Clone Repository

git clone https://github.com/your-username/chat-app.git
```bash
cd chat-app/backend
```
### 2️⃣ Install Dependencies
```bash
npm install
```
### 3️⃣ Create .env File
```bash
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
### 4️⃣ Run Server
```bash
npm run dev
```
Server runs on:
```bash
http://localhost:5000
```

## 🔄 Application Flow
### 🔐 Authentication
```bash
Signup/Login → JWT Token → Protected Routes → req.user
```
### 💬 Messaging
```bash
Send Message → Save in DB → Emit via Socket → Receive in real-time
```
### ⚡ Real-Time Logic

User connects with userId

Server stores userId → socketId

Messages are emitted to receiver if online

## 🧠 Future Improvements
🚀 Redis for scaling sockets
📊 Optimize unread message queries
⌨️ Typing indicators
👥 Group chat feature
🔒 End-to-end encryption

## 👩‍💻 Author

Tanya Kesharwani

### ⭐ Support

If you like this project, give it a ⭐ on GitHub!
