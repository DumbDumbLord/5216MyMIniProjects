# COMP5216 / Week 05 Mini Project

## 📌 Project Overview
This project is a simple **React Native (Expo) app** demonstrating:
- Loading and displaying images with captions.
- Using device camera to **scan QR codes**.
- Showing **Alert dialogs** after scanning.
- Redirecting to an in-app **WebView** to open scanned URLs.

This implements the Week 05 tutorial/mini-project requirements.

---

## 🚀 Features
1. **Home Page (`index.tsx`)**
  - Shows an image from local `assets/` with caption text.
  - Buttons to *Load* and *Unload* the image.
    ![Home](./screenshots/home.jpg)
2. **Camera Page (`camera.tsx`)**
  - Requests and checks camera permission.
  - Scans **QR codes** using `expo-camera`.
  - On scanning:
    - Displays an **Alert** with:
      - Title: `"QR code by <unikey>"`.
      - Message: the scanned URL.
    - Buttons:
      - **Cancel** → reset scanning, allow another scan.
      - **Proceed** → navigate to WebView with the URL.
    ![Home](./screenshots/camera.jpg)
3. **External WebView Page (`externalwebview.tsx`)**
  - Loads the scanned URL inside the app.
  - Defaults to `https://google.com` if no URL is passed.
    ![Home](./screenshots/webview.jpg)
4. **Navigation**
  - Implemented with **expo-router Tabs**.
  - Three tabs:
    - `Images`
    - `Camera`
    - `Web`

---

## 🛠️ Setup & Run
1. Enter mp-week-05 directory, install dependencies:
   ```bash
   npm install
2. Start development server:
   ```bash
   npm start