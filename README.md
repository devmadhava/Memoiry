# Memoiry – Digital Journaling App 📔

Memoiry is a **React Native** journaling app built with **Expo** and **Gluestack UI**, designed to let users record and revisit memories, thoughts, and daily experiences offline. It supports rich text, optional images, local notifications, and intuitive navigation following **Google Material Design guidelines**.

---

## Quick Start

Pull the repository, install dependencies with `npm install`, set up **Expo** and **Android Studio** (or iOS Simulator with Xcode), then run `npm run start` to launch the app in **Expo Go**.

---

## Features

- Create, read, update, and delete journal entries (CRUD)
- Rich text formatting and optional image attachments
- Daily reminders via local notifications
- Offline-first using **SQLite** for data persistence
- Responsive and accessible UI
- Export journal data for backup

---

## Technology Stack

- **React Native** + **Expo** (managed workflow)
- **Expo Router** for file-based navigation
- **Gluestack UI** for consistent, responsive components
- **SQLite** for local persistence
- **Zustand** for state management
- **Jest** for unit and snapshot testing
- **EAS Workflows + Maestro** for E2E testing
- **TypeScript** for type safety

---

## Project Structure

## Project Structure

The Memoiry app follows a modular and organized folder structure to ensure maintainability, scalability, and clear separation of concerns.

```
.
├── README.md          # Project overview and setup instructions
├── app                # Main source code directory
├── app.json           # Expo configuration file
├── assets             # Static assets like images, fonts, icons
├── components         # Reusable UI components
├── configs            # App configuration files
├── constants          # Global constants used across the app
├── dist               # Compiled or distribution files (if any)
├── expo-env.d.ts      # Expo environment type declarations
├── hooks              # Custom React hooks
├── locales            # Localization files for multiple languages
├── models             # SQLite data models
├── node_modules       # Installed npm dependencies
├── package-lock.json  # Dependency lock file
├── package.json       # Project manifest
├── scripts            # Utility scripts
├── services           # Database and business logic services
├── store              # Zustand state management stores
├── styles             # Global and reusable styles
├── tsconfig.json      # TypeScript configuration
└── types              # Type definitions
```

**Highlights:**

* The `components` folder uses a **smallest-viable-component approach**, composing larger components from multiple smaller building blocks.
* The `models` folder defines all data entities used with **SQLite**, ensuring consistent structure and validation.
* The `store` folder implements state management using **Zustand**, enabling efficient UI updates and synchronization with local storage.
* `services` encapsulates data fetching and database operations, keeping components clean and focused on UI logic.

## Getting Started

Follow these steps to set up and run the Memoiry app on your local environment.

### Install Dependencies

Ensure you have Node.js and npm installed, then run:

```bash
npm install
```

### Start the App

To launch the app, run:

```bash
npx expo start
```

You will see options to open the app in:

* **Development Build**: For testing full device features. See [development build](https://docs.expo.dev/develop/development-builds/introduction/).
* **Android Emulator**: Run the app on a virtual Android device. See [Android emulator setup](https://docs.expo.dev/workflow/android-studio-emulator/).
* **iOS Simulator**: Test the app on a simulated iOS device. See [iOS simulator setup](https://docs.expo.dev/workflow/ios-simulator/).
* **Expo Go**: Quick sandbox for previewing app functionality. See [Expo Go](https://expo.dev/go).

### Project Directory

You can start developing by editing files inside the **app** directory. The project uses **file-based routing** via [Expo Router](https://docs.expo.dev/router/introduction/), which simplifies navigation setup.

### Reset Project

To start fresh:

```bash
npm run reset-project
```

This moves starter code to **app-example** and creates a blank **app** directory for development.

### Learn More

* [Expo Documentation](https://docs.expo.dev/) – fundamentals and guides.
* [Learn Expo Tutorial](https://docs.expo.dev/tutorial/introduction/) – step-by-step tutorial for Android, iOS, and web.

### Community

* [Expo GitHub](https://github.com/expo/expo) – explore and contribute.
* [Discord Community](https://chat.expo.dev) – ask questions and chat with developers.
