<h1 align="center">Seiwa Financial App (React Native - Expo)</h1>

<p align="center">
  <img alt="GitHub language count" src="https://img.shields.io/github/languages/count/williamjayjay/seiwa-financial-app">

  <img alt="GitHub Top Language" src="https://img.shields.io/github/languages/top/williamjayjay/seiwa-financial-app" />

  <img alt="Repository size" src="https://img.shields.io/github/repo-size/williamjayjay/seiwa-financial-app">

  <a href="https://github.com/williamjayjay/seiwa-financial-app/commits/master">
    <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/williamjayjay/seiwa-financial-app">
  </a>

   <a href="https://github.com/williamjayjay/seiwa-financial-app/stargazers">
    <img alt="Stargazers" src="https://img.shields.io/github/stars/williamjayjay/seiwa-financial-app?style=social">
  </a>
</p>

<p align="center">
A comprehensive medical financial management system built with React Native and Expo. This app enables doctors to track their medical procedures (productions) and hospital payments (repasses) across multiple healthcare facilities, featuring offline support, real-time synchronization, and an intuitive dashboard with detailed financial analytics.
</p>

<p align="center">
<img alt="cover_app_seiwa" src=".github/cover.png" />
</p>

---

## 🥶 About the Project

I developed this application as a technical challenge for Seiwa, demonstrating best practices in mobile development with Clean Architecture, SOLID principles, and offline-first approach. The main goal was to create a production-ready financial management tool that handles medical procedures and hospital payments while maintaining data integrity and providing comprehensive filtering capabilities.

## 📲 Mobile React Native:

**Application:** The app provides complete financial oversight for medical professionals, featuring a dashboard with key metrics (total produced, total received, pending balance, and repayment percentage). It includes comprehensive CRUD operations for medical procedures and hospital payments, with advanced filtering by hospital, date range, and status. Built with offline-first architecture using MMKV for ultra-fast local storage (30x faster than AsyncStorage), the app ensures seamless operation without internet connectivity. The application follows Clean Architecture with clear separation between data repositories, business services, and presentation layers, using Zustand for state management with automatic persistence.

## 🚀 Technologies

Key technologies used in this application:

- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org)
- [React Native](https://reactnative.dev/)
- [React](https://react.dev/)
- [React Navigation Native](https://reactnavigation.org/)
- [React Navigation Native Stack](https://reactnavigation.org/docs/stack-navigator/)
- [React Navigation Bottom Tabs](https://reactnavigation.org/docs/bottom-tab-navigator)
- [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)
- [React Native Screens](https://github.com/software-mansion/react-native-screens)
- [Axios](https://axios-http.com/)
- [React Native MMKV](https://github.com/mrousavy/react-native-mmkv)
- [React Native NetInfo](https://github.com/react-native-netinfo/react-native-netinfo)
- [Zustand](https://github.com/pmndrs/zustand)
- [JSON Server](https://github.com/typicode/json-server) (for API mocking)

## 🏗️ Architecture

The project follows **Clean Architecture** principles with clear separation of layers:

```
src/
├── core/
│   ├── data/
│   │   └── repositories/     # Data access layer (medico, producoes, repasses)
│   ├── services/             # Business logic layer (financeiroService)
│   ├── stores/               # State management (Zustand + MMKV)
│   └── utils/                # Formatters and helpers
├── presentation/
│   ├── navigation/           # Navigation configuration
│   └── screens/              # UI screens (Dashboard, Producoes, Repasses)
└── docs/                     # Complete documentation
```

### Key Features:

- ✅ **Offline-First Architecture**: Full CRUD operations work offline with MMKV storage
- ✅ **Network Awareness**: Automatic connectivity detection with NetInfo
- ✅ **Type Safety**: Full TypeScript coverage with strict typing
- ✅ **Clean Code**: Separation of concerns with Repository Pattern and Service Layer
- ✅ **State Management**: Centralized state with Zustand and automatic persistence
- ✅ **Advanced Filtering**: Filter by hospital, status, and date range
- ✅ **Error Handling**: Comprehensive error handling with graceful fallbacks
- ✅ **Cache Strategy**: Smart caching with automatic synchronization

## Getting Started

To install and configure a local copy, follow these steps:

### Prerequisites

Ensure you have the following installed:

- Node.js (v16 or higher)
- npm or yarn or bun
- Expo CLI
- JSON Server (for API mocking)
- Android Studio (for Android) or Xcode (for iOS)

### Installation

**1. Clone the repository**:

```sh
git clone https://github.com/williamjayjay/seiwa-financial-app
```

**2. Navigate to the project root:**

```sh
cd seiwa-financial-app
```

**3. Create and configure your `.env` file:**

```sh
cp .env.example .env
```

**4. Configure your environment variables in `.env`:**

```env
# Use localhost if testing with EMULATOR
API_BASE_URL=http://localhost:3333

# Use your machine's IP if testing with PHYSICAL DEVICE (USB or WiFi)
API_BASE_URL=http://YOUR_LOCAL_IP:3333
```

**Note:** Replace `YOUR_LOCAL_IP` with your local network IP address. Find it using:
- Windows: `ipconfig` (look for IPv4 Address)
- Mac/Linux: `ifconfig` or `ip addr` (avoid 127.0.0.1)

**5. Install the dependencies:**

```sh
npm install
```

**6. Start the JSON Server (Terminal 1):**

```sh
# If using emulator
npm run api

# If using physical device via USB or same WiFi network
# Replace YOUR_LOCAL_IP with your machine's IP address
json-server --watch src/core/database/db.json --host YOUR_LOCAL_IP --port 3333 --delay 1000
```

**Important:** Configure your scripts in `package.json`:

```json
"scripts": {
  "start": "expo start",
  "android": "expo run:android",
  "ios": "expo run:ios",
  "pb": "npx expo prebuild --platform android && npx expo run:android",
  "pbi": "npx expo prebuild --platform ios && npx expo run:ios",
  "api": "json-server --watch src/core/database/db.json --host localhost --port 3333 --delay 1000"
}
```

- Use `localhost` if testing with **emulator**
- Use your **machine's IP address** if testing with **physical device via USB or WiFi**

**7. Run the application (Terminal 2):**

```sh
npm start
```

Then press:
- `a` for Android
- `i` for iOS
- Or scan the QR code with Expo Go app

## 📱 Features

### Dashboard
- [x] Total produced amount (sum of confirmed procedures)
- [x] Total received amount (sum of paid repasses)
- [x] Pending balance calculation
- [x] Repayment percentage indicator
- [x] Pull-to-refresh functionality

### Medical Procedures (Produções)
- [x] List all medical procedures
- [x] View procedure details (value, date, hospital, patient, status)
- [x] Filter by hospital
- [x] Filter by status (confirmed, pending, cancelled)
- [x] Filter by date range
- [x] Status indicators with colors
- [x] Badge showing pending procedures count

### Hospital Payments (Repasses)
- [x] List all hospital payments
- [x] View payment details (value, date, hospital, reference period, procedures count)
- [x] Filter by hospital
- [x] Filter by status (paid, processing, pending, cancelled)
- [x] Filter by date range
- [x] Status indicators with colors
- [x] Badge showing pending/processing payments count

### General
- [x] Offline support with local data persistence
- [x] Network connectivity detection and warnings
- [x] Bottom tab navigation with badges
- [x] Automatic data synchronization
- [x] Clean and professional UI/UX
- [x] Loading states and error handling
- [x] Empty states with helpful messages

## 🎨 UI/UX Highlights

- **Modern Design**: Clean and professional interface for medical professionals
- **Responsive Layout**: Adapts to different screen sizes
- **Intuitive Navigation**: Tab-based navigation with stack navigation for details
- **Visual Feedback**: Loading states, error states, and success confirmations
- **Status Colors**: Color-coded status indicators for quick visual scanning
- **Smart Badges**: Real-time counter badges on tabs showing pending items

## 📦 Scripts

| Script              | Description                                    |
| ------------------- | ---------------------------------------------- |
| `npm start`         | Start Expo development server                  |
| `npm run android`   | Run on Android device/emulator                 |
| `npm run ios`       | Run on iOS device/simulator                    |
| `npm run pb`        | Prebuild and run Android                       |
| `npm run pbi`       | Prebuild and run iOS                           |
| `npm run api`       | Start JSON Server on localhost:3333 (emulator) |

**Note:** For physical devices, manually run:
```sh
json-server --watch src/core/database/db.json --host YOUR_IP --port 3333 --delay 1000
```

## 🔒 Type Safety

The project uses TypeScript with strict mode enabled and comprehensive type definitions:

- **DTOs**: Separate types for Medico, Producao, and Repasse entities
- **Status Types**: Type-safe status management for procedures and payments
- **Navigation**: Strongly typed navigation parameters
- **Filters**: Type-safe filter interfaces

## 🌐 API Integration

The app integrates with a RESTful API (mocked with JSON Server):

```typescript
GET    /medico                          - Fetch doctor data and financial summary
GET    /producoes?hospital=X&status=Y   - Fetch medical procedures with filters
GET    /repasses?hospital=X&status=Y    - Fetch hospital payments with filters
```

### Filters Supported:

| Parameter    | Type   | Description                        |
| ------------ | ------ | ---------------------------------- |
| hospital     | string | Filter by hospital name            |
| status       | string | Filter by status                   |
| dataInicio   | string | Filter by start date (ISO 8601)    |
| dataFim      | string | Filter by end date (ISO 8601)      |

## 📊 Mock Data

The `db.json` file includes sample data:
- 1 doctor profile (Dr. João Silva - Cardiologist)
- 5 medical procedures across 3 hospitals
- 5 hospital payments with varying statuses
- Total: R$ 125,000.00 produced, R$ 98,500.00 received

## 🚧 Future Enhancements

- [ ] User authentication and multiple doctor profiles
- [ ] Charts and visual analytics
- [ ] Data export (PDF, Excel)
- [ ] Push notifications for payment updates
- [ ] Calendar integration for procedures
- [ ] Advanced reporting and insights
- [ ] Integration with real hospital systems
- [ ] Dark mode support
- [ ] Unit and E2E tests
- [ ] Web version

## 📚 Documentation

Complete documentation available in the `/docs` folder:

- **README.md** - Overview and features
- **INSTALLATION.md** - Step-by-step installation guide
- **ARCHITECTURE.md** - Detailed architecture documentation
- **RESUMO_EXECUTIVO.md** - Executive summary (Portuguese)

## 📄 License

This project was developed as a technical challenge for Seiwa.

## 👨‍💻 Author

By William FS

---

<p align="center">
  Don't forget to leave a ⭐ if you liked the project!
</p>