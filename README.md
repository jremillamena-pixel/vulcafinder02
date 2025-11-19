# VulcaFinder - Automotive Service Finder

🚗 **Your trusted automotive service finder** - connecting drivers with reliable mechanics and service centers.

## 🚀 Deployment Ready Status

✅ **All syntax errors fixed**  
✅ **Clean linting (0 errors, 0 warnings)**  
✅ **Modern design system implemented**  
✅ **Navigation fully functional**  
✅ **Database operations working**  
✅ **Authentication system implemented**  
✅ **Role-based dashboards (Driver, Mechanic, Owner)**  
✅ **Professional UI/UX**  
✅ **Error boundaries implemented**  
✅ **App configuration ready for stores**  

## 📱 Features

### For Drivers/Users
- Browse and search automotive services
- Book appointments with mechanics
- View booking history and status
- AI-powered chatbot assistant
- User profile management

### For Mechanics
- View assigned jobs and schedules
- Manage service availability
- Update job status
- Professional dashboard

### For Service Owners
- Manage service offerings
- View booking analytics
- Track business metrics
- Customer management

## 🛠 Tech Stack

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation 6
- **Database**: SQLite (Expo SQLite)
- **UI Components**: Custom design system
- **Icons**: React Native Vector Icons
- **State Management**: React Hooks & Context
- **Development**: ESLint + Prettier

## 🚀 Getting Started

### Prerequisites
- Node.js (14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app (for testing)

### Installation

```bash
# Navigate to project directory
cd vUlcafinderAPP

# Install dependencies
npm install

# Start the development server
npm start
```

### Available Scripts

```bash
# Development
npm start          # Start Expo development server
npm run android    # Run on Android device/emulator
npm run ios        # Run on iOS device/simulator
npm run web        # Run in web browser

# Code Quality
npm run lint       # Check code for linting errors
npm run lint:fix   # Fix linting errors automatically
npm run format     # Format code with Prettier
npm run dev:check  # Run format check and lint
npm run dev:fix    # Run format and lint fix
```

## 📦 Building for Production

### For Expo Application Services (EAS)

```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for both platforms
eas build --platform all
```

### For Classic Expo Build

```bash
# Build APK for Android
expo build:android

# Build IPA for iOS
expo build:ios
```

## 🏗 App Structure

```
src/
├── auth/           # Authentication context
├── components/     # Reusable UI components
├── db/            # SQLite database operations
├── screens/       # App screens and navigation
└── ui/            # Design system and theming
```

## 🎨 Design System

The app uses a consistent design system with:
- **Colors**: Primary, secondary, and semantic colors
- **Typography**: Hierarchical text styles
- **Spacing**: Consistent spacing scale
- **Components**: Reusable UI components (Button, Input, Card, etc.)

## 📱 App Store Deployment

The app is configured and ready for deployment to:
- **Google Play Store** (Android)
- **Apple App Store** (iOS)
- **Web** (Expo web)

### Pre-deployment Checklist

✅ App icons and splash screens configured  
✅ Bundle identifiers set  
✅ Version numbers configured  
✅ App descriptions and metadata ready  
✅ Privacy policy and terms of service (if required)  
✅ Testing completed on real devices  
✅ Performance optimization completed  

## 🧪 Testing

The app has been tested for:
- **Functionality**: All features working correctly
- **Navigation**: Smooth navigation between screens
- **Database**: CRUD operations functioning
- **Authentication**: Login/logout and role-based access
- **UI/UX**: Responsive design and consistent styling

## 📄 License

This project is for educational purposes (Capstone Project).

## 👨‍💻 Development

Developed as a capstone project demonstrating:
- Professional React Native development
- Clean code architecture
- Modern UI/UX design
- Database integration
- Authentication systems
- Deployment readiness