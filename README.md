# Motion Learning Client

A lightweight, beautiful React Native client for Motion Learning App (JEE/NEET preparation) built with Material 3 Expressive design and Moss Green color palette.

## Features

- **Authentication**: OTP-based login with PIN setup for quick access
- **Tests**: AITS tests with detailed analysis, subject-wise breakdown
- **Practice**: Topic-wise practice sets with timer and review
- **PYQ (Previous Year Questions)**: Topic-wise PYQ with paper-wise solving
- **Analysis**: Performance insights, subject analysis, test analysis, weak/strong areas
- **Profile**: Schedule, notes, doubts, referral program, handbooks, settings

## Design

- **Material 3 Expressive** with custom Moss Green color scheme (#4A7C1E)
- **Trust & Clarity** design direction for education apps
- **Large touch targets** (56dp minimum) for thumb-zone access
- **Skeleton loading** + optimistic UI for perceived speed
- **Full dark mode** support with semantic color tokens
- **System fonts** (Roboto/Google Sans) for performance
- **4px base spacing scale**, 1.25 type scale ratio

## Tech Stack

- React Native 0.73.6
- React Native Paper 5.12 (Material 3 components)
- React Navigation 6 (native stack + bottom tabs)
- Zustand (state management)
- Axios (API client)
- React Native Reanimated 3 (animations)
- Hermes engine enabled
- New Architecture (Fabric) enabled

## API Endpoints Used

Base URL: `https://learning.motion.ac.in/motioneducation/api/v1/`

- Auth: `/auth/send-otp`, `/auth/verify-otp`, `/sdk/auth/verify-pin`
- Tests: `/aits_test_list`, `/get/aits/syllabus`, `/exam_summary`, `/testWiseAnalysis`
- Practice: `/practice_testlist`, `/get/start_practice`, `/practice/list-thumbnail`
- PYQ: `/pyq_topicwise_list`, `/pyq_subjectwise_topicCards`, `/pyq_yearwise_paper`
- Analysis: `/subjectWiseAnalysis`, `/topicWiseComparison`, `/getPerformanceInsights`
- Profile: `/myschedule`, `/mynoteslist`, `/doubt/history`, `/get/referral/data`

## Building the APK

### Prerequisites

- Node.js 18+
- JDK 17
- Android SDK (API 34)
- Gradle 8.2+

### Install Dependencies

```bash
cd motion_client
npm install
```

### Generate Android Project (if needed)

```bash
npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res
```

### Build Debug APK

```bash
cd android
./gradlew assembleDebug
```

Output: `android/app/build/outputs/apk/debug/app-debug.apk`

### Build Release APK

```bash
# Create keystore (first time only)
keytool -genkeypair -v -keystore motion-release.keystore -alias motion -keyalg RSA -keysize 2048 -validity 10000

# Set environment variables or add to gradle.properties
export MYAPP_UPLOAD_STORE_FILE=motion-release.keystore
export MYAPP_UPLOAD_KEY_ALIAS=motion
export MYAPP_UPLOAD_STORE_PASSWORD=your_password
export MYAPP_UPLOAD_KEY_PASSWORD=your_password

cd android
./gradlew assembleRelease
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

### Install on Device

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
# or
adb install android/app/build/outputs/apk/release/app-release.apk
```

## Project Structure

```
motion_client/
├── src/
│   ├── theme/           # Design tokens (colors, spacing, typography)
│   ├── stores/          # Zustand stores (auth, theme)
│   ├── services/        # API service (axios)
│   ├── navigation/      # Navigation types
│   └── screens/         # All screens organized by feature
│       ├── auth/        # Login, OTP, PIN setup
│       ├── tests/       # Tests list, detail, taking, result
│       ├── practice/    # Practice list, detail, taking
│       ├── pyq/         # PYQ subjects, topics, papers, taking
│       ├── analysis/    # Dashboard, test analysis, subject analysis, insights
│       └── profile/     # Home, schedule, notes, doubts, referral, settings, handbook
├── android/             # Android project
└── App.tsx              # Root component with navigation
```

## Design Tokens (src/theme/colors.ts)

All colors, spacing, typography, radius, elevation, and motion tokens defined in one place following Material 3 specification. Components import from `themeTokens` - no raw hex values in components.

## License

MIT