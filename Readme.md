
This project is a **custom OAuth 2.0 implementation** built with **Node.js + Express**.  
It demonstrates the **Authorization Code Grant Flow** between:

- **Authorization Server** (`port 3001`)  
- **Resource Server** (`port 3000`)  
- **Client Backend** (`port 3002`)  
- **Client Frontend** (simple HTML)

---

## 🚀 Features
- Authorization Code Flow
- JWT Access Tokens (signed by Auth Server)
- Refresh Tokens
- Resource Server token verification
- Client Backend token exchange
- Simple HTML frontend

---

## 📂 Structure
├── auth-server/ # Auth codes, tokens
├── resource-server/ # Verifies JWT, serves data
├── client-backend/ # Handles callback, token exchange
├── client-frontend/ # Simple login HTML
└── README.md


---

## 🔧 Setup

1. Clone:
   ```bash
   git clone https://github.com/<your-username>/oauth2-nodejs-implementation.git
   cd oauth2-nodejs-implementation

open every server in different terminal and and install npm , and run command in every terminal npm start 

wohoo!! you are up to go 

Feel free for any contributions 