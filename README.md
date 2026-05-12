# React Native Expo Setup Guide

## Prerequisites

Before starting, make sure the following are installed on your system:

* Node.js
* npm (comes with Node.js)
* Android Studio
* Expo CLI

---

# Step 1: Check Node and npm Version

Open terminal or command prompt and run:

```bash
node -v
npm -v
```

Example Output:

```bash
v22.0.0
10.5.1
```

---

# Step 2: Install Expo CLI

Install Expo CLI globally using npm:

```bash
npm install -g expo-cli
```

Verify installation:

```bash
expo --version
```

---

# Step 3: Create a New Expo App

Create a new Expo project:

```bash
npx create-expo-app MyApp
```

Move into the project folder:

```bash
cd MyApp
```

---

# Step 4: Reset the App (Optional)

Run the reset script to clean or reset the project setup:

```bash
node scripts/reset-app.js
```

---

# Step 5: Install Dependencies

Install all required packages:

```bash
npm install
```

---

# Step 6: Start Android Emulator

Before running the app, start the Android Emulator using Android Studio.

### Steps to Start Emulator

1. Open **Android Studio**
2. Click **More Actions**
3. Select **Virtual Device Manager**
4. Choose an existing emulator
5. Click the **Play ▶️ button** to start the emulator
6. Wait until the Android device fully boots

---

# Step 7: Build and Run the Android App

Start the Android application using Expo:

```bash
npm run android
```

This command will:

* Start the Metro Bundler
* Build the Android app
* Launch the app on:

  * Android Emulator, or
  * Connected Android Device

---

# Project Workflow Summary

```bash
# Check Versions
node -v
npm -v

# Install Expo CLI
npm install -g expo-cli

# Create Expo App
npx create-expo-app MyApp

# Open Project
cd MyApp

# Reset App
node scripts/reset-app.js

# Install Packages
npm install

# Run Android App
npm run android
```

---

# Notes

* Ensure the Android Emulator is running before executing:

```bash
npm run android
```

* Enable USB Debugging if using a physical Android device.

* If Expo CLI is not recognized, restart the terminal after installation.

---

# Technologies Used

* React Native
* Expo
* Node.js
* npm
* Android Studio
