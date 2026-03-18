# Loan Management API

A secure, production-ready RESTful API built with **NestJS** and **TypeScript**. This system manages staff authentication and loan processing using strict **Role-Based Access Control (RBAC)** and data masking.

## 🚀 Overview

This application provides a robust backend for managing financial loan data. It features a dual-layer security model:
1.  **Authentication:** JWT-based stateless sessions.
2.  **Authorization:** Granular permissions for `staff`, `admin`, and `superAdmin` roles.

---

## 🛠 Tech Stack

* **Framework:** NestJS (Node.js)
* **Language:** TypeScript
* **Security:** JWT, Passport, Helmet
* **Middleware:** Throttler (Rate Limiting)
* **Data Source:** Local JSON persistence

---

## 📦 Installation & Setup

### 1. Prerequisites
* Node.js (v16+)
* npm or yarn

### 2. Clone and Install
```bash
git clone https://github.com/Alexander-OE/loan-management-api.git
cd loan-management-api
npm install
```
### 3. Environment Configuration
Create a .env file in the root directory:
```bash
JWT_SECRET=your_super_secret_key_here
```
### 3. Run the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```