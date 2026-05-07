# 🚑 Ambulance GO — README  

##  Project Overview  
Ambulance GO is a **full-stack E-Ambulance platform**.  
It allows patients to request ambulances, hospitals to respond, and admins to track logs.  

- **Frontend**: Static HTML, CSS, Bootstrap, JavaScript.  
- **Backend**: Node.js (Express.js) + MySQL.  

  

---

## Requirements  

### Backend  
- [Node.js](https://nodejs.org/) (include npm)  
- MySQL database  
  - Option 1: [XAMPP](https://www.apachefriends.org/) 
  - Option 2: [MySQL Community Server](https://dev.mysql.com/downloads/) + [DBeaver](https://dbeaver.io/) (GUI for managing DB)  

### Frontend  
- Any browser (Chrome, Edge, Firefox, Brave).  
- [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) ( for VS Code).  

---

## Installation & Setup  

### 1. Clone the Repository  
```bash
git clone https://github.com/noorabughazal/Go-Ambulance.git
cd AmbulanceGO
```

### 2. Install Backend Dependencies  
```bash
cd AmbulanceGO_Backend
npm install
```

### 3. Configure Database  
- Create a new database (example: `ambulance_db`).  
- Import `ambulance_go.sql`.  
- Update `src/config/db.js`:  
```js--------------------------------------
const pool = mysql.createPool({
  host: "localhost",
  user: "root",         
  password: "",         // add your MySQL password :)
  database: "ambulance_db"
});
```

### 4. Setup Environment Variables  
Create `.env` inside **AmbulanceGO_Backend**:  
```env
PORT=5000
SESSION_SECRET=supersecret
JWT_SECRET=yourjwtsecret

# Optional: Gmail SMTP for forgot-password
EMAIL_USER=your@gmail.com
EMAIL_PASS=your-app-password
```

### 5. Start the Backend Server  
npm start

Expected output:  
```
🚀 Server running on http://localhost:5000
✅ Database connected!
```

### 6. Run the Frontend  
- Open `AmbulanceGO_Frontend/Home.html` in browser.  
- Or right-click → **Open with Live Server** in VS Code.  

---

##  Project Structure  
```
AmbulanceGO/
│── AmbulanceGO_Backend/
│   ├── server.js
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── config/
│── AmbulanceGO_Frontend/
│   ├── Home.html
│   ├── Login.html
│   ├── Record.html
│   ├── Profile.html
│   └── assets/
```

---

## Features  
- Authentication (Register/Login/Reset Password).  
- Profile management.  
- Request an ambulance & mark trip as complete.  
- Ride history (Record page).  
- Admin logs.  

---

##  How to Use  
1. Run backend: `npm start`.  
2. Open frontend: `Home.html` or `Login.html`.  
3. Register → Login → Request ambulance.  
4. Click **Done** on trip → appears in **Record.html**.  

---

##  Notes  
- Database can be MySQL via **XAMPP/phpMyAdmin** or **MySQL + DBeaver**.  
- Passwords hashed with bcrypt.  
- Reset password requires Gmail App Password.  
