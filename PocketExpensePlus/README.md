# PocketExpense+

PocketExpense+ is a smart expense tracking application that helps users track their spending, view insights, and manage their budget.

## Tech Stack
- **Frontend**: React Native (Expo)
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT
- **State Management**: Context API
- **Offline Storage**: AsyncStorage

## Features
- User Authentication (Login/Register)
- Add, Edit, Delete Expenses
- View Expenses by Month/Year
- Spending Insights (Category-wise breakdown)
- Offline Support (Syncs when online)

## Setup Instructions

### Backend (Server)
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not exists) with:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend (Mobile)
1. Navigate to the `mobile` directory:
   ```bash
   cd mobile
   ```
2. Install dependencies:
   ```bash
   npx expo install
   ```
3. Start the app:
   ```bash
   npx expo start
   ```
4. Scan the QR code with Expo Go (Android/iOS).

## API Endpoints
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/expenses` - Get expenses
- `POST /api/expenses` - Add expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/expenses/insights` - Get spending breakdown

## Plagiarism Statement
This project is an original implementation using standard libraries and frameworks.
