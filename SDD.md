# Software Design Document: TaskPulse

## 1. Executive Summary

### 1.1 Product Overview
TaskPulse is a gesture-driven, offline-first task and reminder management application for iOS devices. The application emphasizes fluid animations, intuitive gesture-based interactions, and a polished user experience that rivals premium productivity applications. Built with React Native, the app leverages react-native-reanimated and react-native-skia for high-performance animations and visual effects.

### 1.2 Key Differentiators
- Physics-based animations throughout the entire application
- Gesture-first navigation requiring minimal button taps
- Completely offline functionality with zero network dependencies
- Premium visual experience with sophisticated animation choreography
- Haptic feedback integration for tactile user experience

### 1.3 Monetization Strategy
The application follows a freemium model with In-App Purchases (IAP):
- Free tier: Core functionality with basic features
- Premium tier (one-time purchase): Advanced features, themes, widgets, and unlimited lists
- Optional theme packs (consumable IAPs): Additional visual customization options

## 2. Technical Architecture

### 2.1 Technology Stack

**Core Framework:**
- React Native 0.75+
- TypeScript 5.0+ for type safety
- React 18+ with Concurrent Features

**Animation Libraries:**
- react-native-reanimated v3 (worklet-based animations)
- react-native-skia (custom canvas rendering and effects)
- react-native-gesture-handler v2 (gesture recognition)

**State Management:**
- Zustand (lightweight, performant state management)
- Immer (immutable state updates)
- React Context API (theme and settings)

**Data Persistence:**
- WatermelonDB (reactive SQLite wrapper)
- react-native-mmkv (high-performance key-value storage for settings)
- AsyncStorage fallback for legacy compatibility

**UI Components:**
- react-native-vector-icons (Ionicons, MaterialCommunityIcons)
- Custom components built with Reanimated and Skia

**Utilities:**
- date-fns (date manipulation)
- uuid (unique identifier generation)
- react-native-haptic-feedback (tactile feedback)
- react-native-share (system share sheet integration)

### 2.2 Project Structure

```
/src
  /components
    /common           # Reusable UI components
    /animations       # Specialized animation components
    /gestures         # Gesture-enabled components
  /screens
    /home             # Main lists screen
    /list-detail      # Individual list view
    /task-detail      # Task editing screen
    /settings         # App settings
    /onboarding       # First-time user experience
  /navigation         # Navigation configuration
  /store              # State management
    /tasks            # Task-related state
    /lists            # List-related state
    /settings         # App settings state
  /database           # WatermelonDB schemas and models
  /services           # Business logic layer
    /notifications    # Local notification handling
    /backup           # Export/import functionality
    /haptics          # Haptic feedback service
  /hooks              # Custom React hooks
  /utils              # Helper functions
  /constants          # App constants and configuration
  /assets             # Static assets
    /animations       # Lottie files and animation assets
  /types              # TypeScript type definitions
```

### 2.3 Data Architecture

**Database Schema:**

```typescript
// Lists Table
interface List {
  id: string;              // UUID
  name: string;            // List name
  icon: string;            // Icon identifier
  color: string;           // Hex color code
  order: number;           // Display order
  isDefault: boolean;      // System default list flag
  createdAt: number;       // Unix timestamp
  updatedAt: number;       // Unix timestamp
}

// Tasks Table
interface Task {
  id: string;              // UUID
  listId: string;          // Foreign key to Lists
  title: string;           // Task title
  notes: string;           // Additional notes
  priority: 0 | 1 | 2 | 3; // None, Low, Medium, High
  isCompleted: boolean;    // Completion status
  isFlagged: boolean;      // Starred/flagged status
  dueDate: number | null;  // Unix timestamp
  reminderDate: number | null; // Unix timestamp
  repeatInterval: string | null; // Recurrence pattern
  tags: string[];          // Tag array
  attachments: string[];   // Attachment references
  order: number;           // Display order within list
  completedAt: number | null; // Completion timestamp
  createdAt: number;       // Unix timestamp
  updatedAt: number;       // Unix timestamp
}

// Subtasks Table
interface Subtask {
  id: string;              // UUID
  taskId: string;          // Foreign key to Tasks
  title: string;           // Subtask title
  isCompleted: boolean;    // Completion status
  order: number;           // Display order
  createdAt: number;       // Unix timestamp
  updatedAt: number;       // Unix timestamp
}

// Tags Table
interface Tag {
  id: string;              // UUID
  name: string;            // Tag name
  color: string;           // Hex color code
  createdAt: number;       // Unix timestamp
}

// Settings Table
interface Settings {
  id: string;              // UUID (singleton)
  theme: string;           // "light" | "dark" | "auto"
  accentColor: string;     // Hex color code
  defaultList: string;     // Default list ID
  sortBy: string;          // Sort preference
  notificationsEnabled: boolean;
  hapticEnabled: boolean;
  soundEnabled: boolean;
  badgeCount: boolean;
  firstLaunch: boolean;
  premiumUnlocked: boolean;
  version: string;         // App version
}
```

**Relationships:**
- List → Tasks (one-to-many)
- Task → Subtasks (one-to-many)
- Task → Tags (many-to-many through task.tags array)

### 2.4 State Management Architecture

**Zustand Store Structure:**

```typescript
// Global App Store
interface AppStore {
  // UI State
  activeScreen: string;
  isLoading: boolean;
  showModal: boolean;
  modalContent: React.ReactNode | null;

  // User Preferences
  theme: ThemeConfig;
  hapticEnabled: boolean;

  // Actions
  setActiveScreen: (screen: string) => void;
  setLoading: (loading: boolean) => void;
  showModal: (content: React.ReactNode) => void;
  hideModal: () => void;
  updateTheme: (theme: ThemeConfig) => void;
}

// Lists Store
interface ListsStore {
  lists: List[];
  selectedListId: string | null;

  // Actions
  fetchLists: () => Promise<void>;
  createList: (list: Partial<List>) => Promise<string>;
  updateList: (id: string, updates: Partial<List>) => Promise<void>;
  deleteList: (id: string) => Promise<void>;
  reorderLists: (fromIndex: number, toIndex: number) => Promise<void>;
  selectList: (id: string) => void;
}

// Tasks Store
interface TasksStore {
  tasks: Map<string, Task[]>; // Keyed by listId
  selectedTask: Task | null;
  filter: TaskFilter;

  // Actions
  fetchTasksForList: (listId: string) => Promise<void>;
  createTask: (task: Partial<Task>) => Promise<string>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  reorderTasks: (listId: string, fromIndex: number, toIndex: number) => Promise<void>;
  selectTask: (task: Task) => void;
  clearSelection: () => void;
  setFilter: (filter: TaskFilter) => void;
}
```

## 3. Visual Design System

### 3.1 Color Palette

**Light Mode:**
```typescript
const lightColors = {
  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F5F5F7',
  backgroundTertiary: '#EFEFF0',

  // Surfaces
  surface: '#FFFFFF',
  surfaceElevated: '#FAFAFA',

  // Text
  textPrimary: '#000000',
  textSecondary: '#3C3C43',
  textTertiary: '#A1A1A6',
  textDisabled: '#D1D1D6',

  // Accents
  primary: '#007AFF',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',

  // Priority Colors
  priorityNone: '#A1A1A6',
  priorityLow: '#007AFF',
  priorityMedium: '#FF9500',
  priorityHigh: '#FF3B30',

  // List Colors (12 options)
  red: '#FF3B30',
  orange: '#FF9500',
  yellow: '#FFCC00',
  green: '#34C759',
  mint: '#00C7BE',
  teal: '#30B0C7',
  cyan: '#32ADE6',
  blue: '#007AFF',
  indigo: '#5856D6',
  purple: '#AF52DE',
  pink: '#FF2D55',
  brown: '#A2845E',

  // System
  separator: '#C6C6C8',
  separatorOpaque: 'rgba(60, 60, 67, 0.29)',
  overlay: 'rgba(0, 0, 0, 0.4)',
  shadow: 'rgba(0, 0, 0, 0.1)',
};
```

**Dark Mode:**
```typescript
const darkColors = {
  // Backgrounds
  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  backgroundTertiary: '#2C2C2E',

  // Surfaces
  surface: '#1C1C1E',
  surfaceElevated: '#2C2C2E',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textTertiary: '#8E8E93',
  textDisabled: '#48484A',

  // Accents
  primary: '#0A84FF',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',

  // Priority Colors
  priorityNone: '#8E8E93',
  priorityLow: '#0A84FF',
  priorityMedium: '#FF9F0A',
  priorityHigh: '#FF453A',

  // List Colors (adjusted for dark mode visibility)
  red: '#FF453A',
  orange: '#FF9F0A',
  yellow: '#FFD60A',
  green: '#30D158',
  mint: '#63E6E2',
  teal: '#40CBE0',
  cyan: '#64D2FF',
  blue: '#0A84FF',
  indigo: '#5E5CE6',
  purple: '#BF5AF2',
  pink: '#FF375F',
  brown: '#AC8E68',

  // System
  separator: '#38383A',
  separatorOpaque: 'rgba(84, 84, 88, 0.65)',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: 'rgba(0, 0, 0, 0.5)',
};
```

### 3.2 Typography

```typescript
const typography = {
  // Large Title
  largeTitle: {
    fontFamily: 'System',
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 41,
    letterSpacing: 0.37,
  },

  // Title 1
  title1: {
    fontFamily: 'System',
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    letterSpacing: 0.36,
  },

  // Title 2
  title2: {
    fontFamily: 'System',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: 0.35,
  },

  // Title 3
  title3: {
    fontFamily: 'System',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 25,
    letterSpacing: 0.38,
  },

  // Headline
  headline: {
    fontFamily: 'System',
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: -0.41,
  },

  // Body
  body: {
    fontFamily: 'System',
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: -0.41,
  },

  // Callout
  callout: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 21,
    letterSpacing: -0.32,
  },

  // Subheadline
  subheadline: {
    fontFamily: 'System',
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: -0.24,
  },

  // Footnote
  footnote: {
    fontFamily: 'System',
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: -0.08,
  },

  // Caption 1
  caption1: {
    fontFamily: 'System',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0,
  },

  // Caption 2
  caption2: {
    fontFamily: 'System',
    fontSize: 11,
    fontWeight: '400',
    lineHeight: 13,
    letterSpacing: 0.07,
  },
};
```

### 3.3 Spacing System

```typescript
const spacing = {
  xs: 4,    // Tight spacing
  sm: 8,    // Small spacing
  md: 12,   // Medium spacing
  lg: 16,   // Large spacing (default)
  xl: 24,   // Extra large spacing
  xxl: 32,  // 2X large spacing
  xxxl: 48, // 3X large spacing
};

// Screen padding
const screenPadding = {
  horizontal: 16,
  vertical: 16,
  top: 8,
  bottom: 34, // Safe area bottom padding
};
```

### 3.4 Elevation & Shadows

```typescript
const shadows = {
  // Small shadow (cards, buttons)
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  // Medium shadow (floating action button)
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  // Large shadow (modals, sheets)
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },

  // Modal backdrop shadow
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.24,
    shadowRadius: 24,
    elevation: 16,
  },
};
```

### 3.5 Border Radius

```typescript
const borderRadius = {
  none: 0,
  sm: 6,     // Small elements
  md: 10,    // Default
  lg: 14,    // Cards
  xl: 20,    // Sheets
  xxl: 28,   // Large modals
  round: 999, // Fully rounded (badges, pills)
};
```

### 3.6 Animation Timing

```typescript
const animationDurations = {
  instant: 100,     // Very quick feedback
  fast: 200,        // Quick transitions
  normal: 300,      // Standard animations
  slow: 500,        // Emphasized animations
  verySlow: 800,    // Dramatic effects
};

const easings = {
  // Standard easing functions
  easeOut: [0.25, 0.1, 0.25, 1],
  easeIn: [0.42, 0, 1, 1],
  easeInOut: [0.42, 0, 0.58, 1],

  // Spring configurations
  springGentle: {
    damping: 20,
    stiffness: 120,
    mass: 1,
  },
  springBouncy: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
  springSnappy: {
    damping: 25,
    stiffness: 200,
    mass: 0.8,
  },
};
```

## 4. Component Specifications

### 4.1 Core Components

All component specifications and detailed screen layouts are documented in sections 4-8 of the full SDD. Key components include:

- **Button Components**: PrimaryButton, IconButton, FloatingActionButton
- **Input Components**: TextInput, SearchInput, Checkbox, Switch
- **List Components**: TaskItem, ListCard, SectionHeader
- **Modal Components**: BottomSheet, ActionSheet, Dialog
- **Feedback Components**: Toast, LoadingIndicator, ProgressBar, EmptyState
- **Navigation Components**: TabBar, Header

### 4.2 Screen Implementations

**Key Screens:**
1. Animated Splash Screen (Skia-based)
2. Home Screen (Lists Overview)
3. List Detail Screen
4. Task Detail Screen
5. Settings Screen
6. Search Screen
7. Onboarding Flow
8. Premium Upsell Screen

## 5. Gesture System

### 5.1 Core Gestures

- **Tap**: Button activation, item selection (200ms max)
- **Long Press**: Context menus, drag initiation (500ms delay)
- **Swipe**: Horizontal actions (complete, delete), vertical navigation
- **Pan (Drag)**: Reordering items, custom sliders
- **Pinch**: [Future] Image zoom, view scaling

### 5.2 Gesture-Action Mappings

**Task List Gestures:**
- Swipe Right: Quick complete task
- Swipe Left: Delete task or show action menu
- Long Press + Drag: Reorder tasks
- Tap Checkbox: Toggle completion
- Tap Task: Open detail view

**List Screen Gestures:**
- Pull Down: Refresh lists
- Swipe Horizontal: Navigate between lists
- Long Press Card: Context menu
- Drag Card: Reorder lists

## 6. Animation Specifications

### 6.1 Animation Categories

**Micro-Interactions:**
- Button press (scale 0.96)
- Checkbox animation (scale + rotation + checkmark draw)
- Toggle switch (thumb slide + color transition)
- Input focus (border highlight)

**List Animations:**
- Task appear (fade + slide)
- Task completion (checkbox → strikethrough → compress → move)
- Task deletion (shrink → collapse → gap close)
- Reorder (lift → shift others → drop)

**Navigation Transitions:**
- Screen push/pop (slide + fade)
- Modal present/dismiss (bottom sheet)
- Shared element transitions

**Advanced Skia Animations:**
- Particle systems (completion celebration)
- Wave propagation (pull to refresh)
- Morphing shapes (logo transformations)
- Liquid button effects

### 6.2 Performance Targets

- Target: 60fps (16.67ms per frame)
- All gestures run on UI thread via Reanimated worklets
- Skia renders at 60fps natively
- Dynamic particle count based on device performance

## 7. Premium Features

### 7.1 Free vs Premium

**Free Tier:**
- Up to 5 custom lists
- Unlimited tasks
- Basic themes
- Core gestures and animations
- Local notifications
- Basic statistics

**Premium Tier ($4.99 one-time):**
- Unlimited lists
- Advanced themes (15+)
- Custom app icons (12+)
- Location-based reminders
- Collaboration features
- Advanced statistics
- Smart lists
- Widgets
- Siri shortcuts
- Priority support

### 7.2 Premium Implementation

- IAP integration with StoreKit
- Feature gating with upgrade prompts
- Restore purchases functionality
- Premium badge UI indicators

## 8. Technical Implementation

### 8.1 Key Services

**Notification Service:**
- Local notification scheduling
- Recurring reminder support
- Badge count management
- Deep linking to tasks

**Haptic Service:**
- Feedback mapping for all interactions
- Light/Medium/Heavy impact
- Selection feedback (ratcheting)
- Notification feedback

**Backup Service:**
- JSON export (complete backup)
- CSV export (spreadsheet compatible)
- Import validation and processing
- Share sheet integration

### 8.2 Performance Optimizations

- WatermelonDB lazy loading and indexes
- Reanimated worklets for 60fps
- Virtualized lists (FlashList)
- Code splitting for features
- Memory management and cleanup
- Frame budget monitoring

### 8.3 Error Handling

- Global error boundaries
- Graceful degradation
- User-friendly error screens
- Crash reporting (Sentry)
- Local analytics (privacy-respecting)

## 9. Testing Strategy

### 9.1 Test Coverage

- Unit tests: Database, business logic, utilities
- Integration tests: Navigation, gestures
- E2E tests: Critical user flows (Detox)
- Animation performance tests
- Accessibility tests (VoiceOver/TalkBack)

### 9.2 CI/CD

- GitHub Actions workflow
- Automated testing on PR
- Fastlane for builds
- App Store Connect integration

## 10. Deployment

### 10.1 App Store Requirements

- Screenshots for all device sizes
- App icon (1024x1024)
- App description and keywords
- Privacy policy
- Age rating: 4+
- Category: Productivity

### 10.2 Release Process

- Semantic versioning (MAJOR.MINOR.PATCH)
- Release checklist
- Staged rollout
- Crash monitoring
- User feedback monitoring

## 11. Future Enhancements

### 11.1 Roadmap

**v1.1 (3 months):**
- iPad optimization
- Apple Watch app
- More themes

**v1.2 (6 months):**
- Advanced collaboration
- Task templates
- Bulk editing

**v2.0 (12 months):**
- AI-powered suggestions
- Natural language input
- Voice task creation
- Time tracking

### 11.2 Potential Features

- Advanced automation (IFTTT-style)
- Enterprise features
- Third-party integrations (Calendar, Email, Slack)
- API access

## 12. Documentation

### 12.1 User Documentation

- In-app tutorials
- Interactive gesture guide
- FAQ section
- Video tutorials
- User guide website

### 12.2 Developer Documentation

- Inline code documentation
- Architecture documentation
- API documentation
- Contributing guidelines
- README with setup instructions

## 13. Conclusion

TaskPulse represents a modern approach to task management on iOS, emphasizing:

1. **Gesture-First Interaction**: Optimized for touch
2. **Animation Excellence**: 60fps throughout
3. **Offline-First Architecture**: Full functionality without network
4. **Premium Polish**: Every detail crafted for delight
5. **Privacy-Respecting**: All data stays on device

The technical implementation uses battle-tested libraries (React Native, Reanimated, WatermelonDB) and follows best practices for performance, accessibility, and user experience.

---

**Document Version**: 1.0
**Last Updated**: October 2025
**Target Platform**: iOS 15.0+
**Framework**: React Native 0.75+
**License**: Proprietary
