# Code Assessment Tool - Frontend

A modern web application designed to help company members grow professionally through code challenges and assessments. This tool enables developers to take on coding challenges, submit solutions, and receive evaluations from reviewers.

**Backend Repository**: [CodeAssessmentBackend](https://github.com/AndreLami/CodeAssessmentBackend)

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Code Challenges**: Browse and access coding challenges
- **Assignment Management**: Track personal assignments and submissions
- **Code Editor**: Integrated Monaco Editor for in-browser code editing
- **Review System**: Admin interface for reviewing and evaluating submissions
- **Skills Evaluation**: Track and assess technical skills
- **Real-time Feedback**: Interactive UI with immediate feedback

## 🛠 Technologies & Architecture

### Core Technologies

- **React 18.3** - UI framework
- **TypeScript 5.6** - Type-safe development
- **Vite 6.0** - Fast build tool and dev server

### State Management & Data Fetching

- **MobX 6.13** - Reactive state management for UI stores
- **TanStack React Query 5.74** - Server state management, caching, and data synchronization
- **React Router 7.1** - Client-side routing

### Dependency Injection

- **InversifyJS 6.2** - IoC container for dependency injection
- **inversify-react** - React bindings for Inversify
- **reflect-metadata** - Metadata reflection API for decorators

The application uses a service-based architecture with singleton managers injected throughout the component tree.

### UI & Styling

- **Tailwind CSS 4.0** - Utility-first CSS framework
- **DaisyUI 5.0** - Component library built on Tailwind
- **Headless UI 2.2** - Unstyled, accessible UI components
- **Heroicons 2.2** - Icon library

### Code Editing

- **Monaco Editor 4.7** - Browser-based code editor (powers VS Code)

### HTTP & Validation

- **Axios 1.7** - Promise-based HTTP client
- **Zod 3.24** - TypeScript-first schema validation

### Development Tools

- **ESLint 9.17** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
src/
├── components/                # Reusable React components
│   ├── AppContainer/         # Main app wrapper with auth and layout
│   │   └── components/       # Top bar, sidebar, auth guard
│   ├── Assignment/           # Assignment-related components
│   ├── FileEditor/           # Monaco editor wrapper
│   ├── RouteGuards/          # Route protection components
│   ├── SkillsInput/          # Skills selection UI
│   ├── Snackbar/            # Toast notifications
│   └── Spinner/             # Loading indicators
│
├── pages/                    # Page components (routes)
│   ├── Auth/                # Login and registration
│   ├── Challenges/          # Challenge CRUD and assignment
│   ├── Home/                # Dashboard
│   ├── MyAssignments/       # User's assignments
│   ├── ReviewAssignments/   # Admin review interface
│   └── NotFound/            # 404 page
│
├── managers/                 # Business logic layer (DI services)
│   ├── api/                 # API client and feature endpoints
│   │   ├── features/        # Feature-specific API calls
│   │   └── models/          # TypeScript models/interfaces
│   ├── assignments/         # Assignment business logic
│   ├── auth/                # Authentication management
│   ├── challenges/          # Challenge management
│   ├── config/              # App configuration
│   ├── evaluation-skills/   # Skills evaluation logic
│   ├── playground/          # Code playground management
│   ├── router/              # Router management
│   ├── user/                # User management
│   └── services.ts          # DI container setup
│
├── routing/                 # Routing configuration
│   ├── router.tsx           # Router component
│   ├── routes.ts            # Route definitions
│   └── navigation.ts        # Navigation utilities
│
├── services/                # Application services
│   └── snackbar/           # Global notification service
│
├── utils/                   # Utility functions
│   ├── event-bus/          # Event-driven communication
│   └── promise.ts          # Promise utilities
│
├── main.tsx                 # Application entry point
└── index.css                # Global styles

```

### Architecture Patterns

1. **Dependency Injection**: Services (managers) are registered in a singleton IoC container using InversifyJS
2. **Manager Pattern**: Business logic is encapsulated in manager classes (AuthManager, ChallengesManager, etc.)
3. **Store Pattern**: Each page/feature has a MobX store for local state management
4. **API Layer**: Centralized API client with feature-specific endpoints
5. **Route Guards**: HOC pattern for protecting routes based on authentication/authorization

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ (recommended: use nvm or fnm)
- npm, yarn, or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AndreLami/CodeAssessmentFrontend.git
   cd CodeAssessmentFrontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure the API endpoint**
   
   Update the backend URL in `src/managers/services.ts`:
   ```typescript
   config.setConfig(ApiConfiguration, {
       baseUrl: 'http://localhost:3000/api'  // Change to your backend URL
   })
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The application will be available at `http://localhost:5173` (default Vite port)

### Building for Production

```bash
npm run build
# or
yarn build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## 🧪 Development

### Linting

```bash
npm run lint
# or
yarn lint
```

### Project Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (includes TypeScript compilation)
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## 🏗 Key Implementation Details

### Service Container Bootstrap

The application uses a custom hook `useServiceBootstrap()` to initialize the dependency injection container before rendering the app. This ensures all services are ready and authentication state is restored from local storage.

### State Management Strategy

- **Local UI State**: MobX stores (e.g., `login-store.ts`, `challenges-store.ts`)
- **Server State**: TanStack React Query with 5-minute stale time
- **Global Services**: Singleton managers via InversifyJS

### Authentication Flow

1. User logs in via `AuthManager`
2. Session token stored in local storage
3. `AuthGuard` component protects authenticated routes
4. `AdminRouteGuard` component protects admin-only routes
5. API client automatically includes auth token in requests

## 🔐 Environment Configuration

Make sure your backend is running and accessible at the configured URL. The default configuration expects the backend at `http://localhost:3000/api`.

## 📝 Contributing

1. Follow TypeScript best practices
2. Use MobX for component-level state
3. Use React Query for server data
4. Keep business logic in manager classes
5. Follow the established folder structure

## 📄 License

UNLICENSED - Private internal project

