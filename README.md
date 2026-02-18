# BlurPay - Visual Privacy Protection for UPI

An advanced cybersecurity prototype designed to prevent shoulder surfing and protect user safety during sensitive transactions.

## 🚀 Key Features

### 🛡️ 1. Active Shoulder Surfing Protection
- **Real-time Face Detection**: Uses `face-api.js` to monitor the environment.
- **Privacy Shield**: Immediately blurs the screen if **more than 1 face** is detected.

### 🚨 2. Duress Mode ("Panic PIN")
- **Scenario**: You are being forced to unlock your app by a criminal.
- **Action**: Enter **`888888`**.
- **Result**: The app mimics a successful transaction to fool the attacker, but silently logs a **critical Panic Alert** with your live location.

### 📍 3. Threat Intelligence Dashboard
- **Live Incidents**: Real-time feed of security events.
- **Geolocation**: Logs the exact GPS coordinates of where the breach attempted occurred.
- **Risk Scoring**: Categorizes events (Safe, Suspicious, CRITICAL).

## 🛠️ Tech Stack
- **Frontend**: React (Vite) + Framer Motion (Animations)
- **Backend**: Node.js + Express
- **Database**: MongoDB (Security Logs)
- **AI/CV**: face-api.js (Client-side Computer Vision)

## ⚡ How to Test

1. **Start Servers**:
   - Backend: `cd backend && node server.js`
   - Frontend: `cd frontend && npm run dev`
   
2. **Open App**: Go to `http://localhost:5173`

3. **Demostrate Features**:
   - **Protection**: Have a friend stand behind you. See the screen blur.
   - **Panic Mode**: Type `888888` as your PIN. It will say "Success", but check the Dashboard to see the RED alert.
   - **Dashboard**: Go to `/dashboard` to see the live map links and logs.
