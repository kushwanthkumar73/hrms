
# 🎨 **Frontend README.md (/frontend/README.md)**

```

# HRMS Frontend (React + Material UI)

A modern Admin Dashboard UI with secure login, Employees CRUD, Team management and Audit Logs display.

---

## ✨ Features

* Fully protected routes
* Login & Register with localStorage token storing
* Employees Create, Edit, Delete
* Assign Employees to Teams (multiple assignments)
* Teams Page (CRUD)
* Activity Logs Viewer (Real-time history)
* Professional dashboard layout with Sidebar & AppBar

---

## 🛠 Tech Stack

| Technology        | Purpose          |
| ----------------- | ---------------- |
| React             | UI               |
| React Router DOM  | Navigation       |
| Axios             | API calls        |
| MUI (Material UI) | UI design        |
| JWT auth          | route protection |

---

## 📦 Install & Run

```
npm install
npm start
```

Runs at: `http://localhost:3000`

---

## 🌍 Live Demo (after deploy)

Frontend Live URL:
Backend API URL:

(Add after deployment)

---

## 📂 Folder Structure

```
frontend/
 ├── src/
 │   ├── api/
 │   ├── components/
 │   ├── pages/
 │   ├── theme.js
 │   └── App.js
```

---

## 🖼 Screenshots

(Add after completion)

* Login Page
* Dashboard
* Employees Page
* Teams Page
* Logs Page

---

## 🔒 Protected Routes

```
<PrivateRoute>
   <Shell><Dashboard/></Shell>
</PrivateRoute>
```

---

## 🚀 Deployment (Vercel)

```
vercel deploy
```

Or drag frontend folder → [https://vercel.com](https://vercel.com)

Set environment variable:

```
REACT_APP_API_URL=https://your-backend-url
```

---

## ⭐ Conclusion

A professional HRMS system supporting full CRUD operations and audit tracking ready for Production & Hiring Demonstration.

```

---

# 🎯 Next Action
### Deployment order:
1. **Push code to GitHub (frontend & backend)**
2. **Deploy backend (Render / Railway)**
3. **Update frontend .env & Deploy Vercel**
4. **Add live links in README**

---
