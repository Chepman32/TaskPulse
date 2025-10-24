# TaskPulse

> Gesture-driven, offline-first task management for iOS

TaskPulse is a premium task and reminder management application built with React Native, emphasizing fluid animations, intuitive gesture-based interactions, and a polished user experience.

## 🌟 Features

### Core Features
- ✨ **Gesture-First Design** - Swipe, drag, and tap your way through tasks
- 🎨 **Beautiful Animations** - Physics-based animations powered by Reanimated v3 and Skia
- 📱 **Offline-First** - Complete functionality without network dependency
- 🗂️ **List Management** - Organize tasks into customizable lists
- ✅ **Task Management** - Full-featured task creation with priorities, tags, and subtasks
- 🔔 **Smart Reminders** - Local notifications with recurring support
- 🎯 **Priority Levels** - None, Low, Medium, High priority tasks
- 🏷️ **Tags** - Organize and filter tasks with custom tags
- 🌓 **Dark Mode** - Automatic theme switching with manual override

### Premium Features ($4.99 one-time)
- 🔓 **Unlimited Lists** - Create as many lists as you need
- 🎨 **Advanced Themes** - 15+ beautiful theme options
- 📱 **Custom App Icons** - Personalize your home screen
- 📍 **Location Reminders** - Get reminded at specific locations
- 👥 **Collaboration** - Share lists with family and colleagues
- 📊 **Advanced Statistics** - Detailed productivity insights
- 🎯 **Smart Lists** - Automatically filtered views
- 📲 **Widgets** - Home screen and lock screen widgets

## 🏗️ Technical Architecture

### Technology Stack

**Core Framework:**
- React Native 0.73+
- TypeScript 5.0+
- React 18+

**Animation & Gestures:**
- react-native-reanimated v3 (60fps animations)
- react-native-skia (canvas rendering)
- react-native-gesture-handler v2

**State Management:**
- Zustand (lightweight state management)
- Immer (immutable updates)

**Data Persistence:**
- WatermelonDB (reactive SQLite database)
- react-native-mmkv (key-value storage)

**Navigation:**
- React Navigation v6 (Stack Navigator)

### Project Structure

```
/TaskPulse
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── common/       # Common components
│   │   ├── animations/   # Animated components
│   │   └── gestures/     # Gesture-enabled components
│   ├── screens/          # Screen components
│   │   ├── splash/       # Splash screen
│   │   ├── home/         # Lists overview
│   │   ├── list-detail/  # Task list view
│   │   ├── task-detail/  # Task editing
│   │   ├── settings/     # App settings
│   │   ├── search/       # Global search
│   │   ├── onboarding/   # First-time user flow
│   │   └── premium/      # Premium features
│   ├── navigation/       # Navigation configuration
│   ├── store/            # State management
│   │   ├── appStore.ts   # Global app state
│   │   ├── lists/        # Lists store
│   │   └── tasks/        # Tasks store
│   ├── database/         # WatermelonDB configuration
│   │   ├── schemas/      # Database schemas
│   │   └── models/       # Data models
│   ├── services/         # Business logic
│   │   ├── notifications/# Notification handling
│   │   ├── haptics/      # Haptic feedback
│   │   └── backup/       # Export/Import
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Helper functions
│   ├── constants/        # App constants
│   │   ├── colors.ts     # Color palette
│   │   ├── typography.ts # Text styles
│   │   ├── spacing.ts    # Spacing system
│   │   └── animations.ts # Animation configs
│   ├── assets/           # Static assets
│   └── types/            # TypeScript types
├── ios/                  # iOS native code
├── android/              # Android native code (future)
├── App.tsx               # Main app component
├── index.js              # Entry point
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── SDD.md                # Software Design Document
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- React Native development environment set up
- For iOS: macOS with Xcode 14+, CocoaPods
- For Android: Android Studio (future support)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/TaskPulse.git
   cd TaskPulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install iOS pods:**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app:**
   ```bash
   # iOS
   npm run ios

   # Start Metro bundler separately (optional)
   npm start
   ```

### Development

```bash
# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix

# Code formatting
npm run format

# Running tests
npm test

# E2E tests
npm run test:e2e:build
npm run test:e2e

# Clean build
npm run clean
```

## 📚 Documentation

### Key Documents
- **[SDD.md](./SDD.md)** - Complete Software Design Document with detailed specifications
- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Technical architecture (coming soon)
- **[API.md](./docs/API.md)** - API documentation (coming soon)
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Contribution guidelines (coming soon)

### Database Schema

The app uses WatermelonDB for offline-first data storage:

**Tables:**
- `lists` - Task lists/collections
- `tasks` - Individual tasks
- `subtasks` - Task checklist items
- `tags` - Task tags
- `settings` - App settings (singleton)

**Key Features:**
- Reactive queries for real-time UI updates
- Optimized indexes for fast queries
- Automatic timestamps
- Relations between tables

### State Management

Zustand stores manage application state:

- **App Store** - Global UI state, theme, loading states
- **Lists Store** - List CRUD operations and caching
- **Tasks Store** - Task operations, filtering, and caching

All stores use Immer for immutable updates and provide TypeScript-first APIs.

## 🎨 Design System

### Color Palette
- **Light Mode** - iOS-style light colors
- **Dark Mode** - Pure black OLED-optimized
- **Accent Colors** - 12 vibrant list colors

### Typography
iOS-native text styles from Caption2 (11pt) to Large Title (34pt).

### Animations
- **Micro-interactions** - Button presses, toggles
- **List animations** - Task appear, complete, delete
- **Gestures** - Swipe actions, drag-to-reorder
- **Advanced** - Particle systems, morphing shapes (Skia)

### Spacing
Consistent 4-point spacing system (4, 8, 12, 16, 24, 32, 48).

## 🧪 Testing

### Test Coverage Goals
- Database operations: 90%+
- Business logic: 85%+
- Utilities: 95%+
- State management: 80%+

### Testing Stack
- **Jest** - Unit and integration tests
- **React Testing Library** - Component tests
- **Detox** - E2E tests

## 📱 Platform Support

### iOS
- **Minimum Version:** iOS 15.0+
- **Target Devices:** iPhone, iPad
- **Optimizations:** Haptic feedback, Safe Areas, Dark Mode

### Android
- Future support planned
- Will require platform-specific adaptations

## 🚢 Deployment

### iOS App Store

1. Update version in `package.json` and `ios/` project
2. Run tests and build
3. Archive and upload to App Store Connect
4. Submit for review

See [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed instructions (coming soon).

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines (coming soon).

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software. All rights reserved.

## 👥 Authors

- **Your Name** - *Initial work*

## 🙏 Acknowledgments

- React Native community
- WatermelonDB team
- Reanimated and Skia developers
- Design inspiration from iOS and premium productivity apps

## 📞 Support

- 📧 Email: support@taskpulse.app
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/TaskPulse/issues)
- 📖 Docs: [Documentation](https://docs.taskpulse.app)

## 🗺️ Roadmap

### Version 1.1 (Q2 2025)
- [ ] iPad optimization with split view
- [ ] Apple Watch companion app
- [ ] Siri Shortcuts enhancements
- [ ] Additional theme options

### Version 1.2 (Q3 2025)
- [ ] Advanced collaboration features
- [ ] Task templates
- [ ] Bulk editing
- [ ] Import from competitors

### Version 2.0 (Q4 2025)
- [ ] AI-powered task suggestions
- [ ] Natural language input
- [ ] Voice task creation
- [ ] Smart scheduling
- [ ] Time tracking

---

**Made with ❤️ for iOS** • Built with React Native • Powered by animations

