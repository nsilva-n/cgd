# 💳 Digital Bank Frontend

Welcome! 👋  
This exercise is designed to help you practice **Angular fundamentals**, **service integration**, and **UI–API interaction** while working with a simple backend.

You’ll be building a small transaction-search flow with authentication, cards, and server data.

---

## 🚀 Project Goals

Your mission is to complete the following tasks:

### 1️⃣ Model Layer
Create and complete the following models so they **mirror the backend structure**:
- **User**
- **Card**
- **Transaction**

> 💡 Tip: Make sure field names and types match the backend responses exactly.

---

### 2️⃣ Authentication
Implement the **Login Service**:
- Call the backend login API
- Handle success and error cases properly
- On successful login, **navigate the user to the Home page**

---

### 3️⃣ Login Error Handling
Improve the user experience by:
- Displaying a **clear error message** when authentication fails
- Making sure the login page reacts gracefully to API errors

---

### 4️⃣ Transaction Service
Create a **Transaction Service** responsible for:
- Making API requests to fetch transactions
- Handling query parameters (dates, cards, etc.)
- Returning clean, typed responses to the components

---

### 5️⃣ Cards Display
Display the user’s **bank cards properly** in the form:
- Use a dropdown/select component
- Ensure the selected card is clearly reflected in the UI
- Bind card data using Angular best practices

---

### 6️⃣ Results Rendering
After a successful API call:
- Display the transaction results clearly and cleanly
- Handle empty responses gracefully
- Ensure data is rendered based on the **server response**, not hardcoded values

---

## 🧠 What We’re Looking For

- Clean and readable Angular code
- Proper use of:
  - Services
  - Models
  - Components
  - Observables
- Error handling and user feedback
- Logical folder structure
- Basic UI clarity

---

## 🛠️ Tech Stack

- **Angular**
- **TypeScript**
- **HTTP Client**
- **Routing**
- Backend API (provided)

---

## ✅ Bonus Points

(Optional, but nice to have!)

- Loading indicators during API calls
- Reusable components
- Strong typing everywhere
- Simple but clean UI improvements

---

## 🎯 Final Notes

This exercise is not about perfection — it’s about **good structure**, **clean logic**, and **clear communication between frontend and backend**.

Have fun, and happy coding! 🚀💻
