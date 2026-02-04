# 📖 LLM Documentation Reference - CodeCompiler

> **Purpose**: This document provides comprehensive technical documentation for LLM/AI agents working with this codebase. It covers architecture, data flows, code patterns, and implementation details.

---

## 📋 Project Overview

**CodeCompiler** is a full-stack MERN (MongoDB, Express, React, Node.js) online code compiler application built with TypeScript. Users can write, compile, and execute code in multiple languages directly in the browser.

| Aspect | Details |
|--------|---------|
| **Backend** | Node.js + Express + TypeScript |
| **Frontend** | React + Vite + TypeScript + TailwindCSS |
| **Database** | MongoDB with Mongoose ODM |
| **Editor** | Monaco Editor (VS Code engine) |
| **Auth** | JWT + bcrypt (12 rounds) |
| **Languages** | C, C++, Java, Python, JavaScript |

---

## 🗂️ Complete File Structure

### Backend (`/backend/src/`)

```
backend/src/
├── config/
│   └── db.ts                    # MongoDB connection setup
├── controllers/
│   ├── authController.ts        # Auth request handlers
│   ├── executeController.ts     # Code execution handlers
│   └── snippetController.ts     # Snippet CRUD handlers
├── middleware/
│   ├── authMiddleware.ts        # JWT verification middleware
│   └── errorHandler.ts          # Global error handling
├── models/
│   ├── User.ts                  # User Mongoose schema
│   └── Snippet.ts               # Snippet Mongoose schema
├── routes/
│   ├── authRoutes.ts            # /api/auth/* routes
│   ├── executeRoutes.ts         # /api/execute/* routes
│   └── snippetRoutes.ts         # /api/snippets/* routes
├── services/
│   ├── authService.ts           # Auth business logic
│   ├── executionService.ts      # Code execution engine
│   └── snippetService.ts        # Snippet CRUD logic
├── types/
│   └── index.ts                 # TypeScript type definitions
├── utils/
│   ├── cleanup.ts               # Temp file cleanup scheduler
│   ├── fileHandler.ts           # File system operations
│   └── languageConfigs.ts       # Language compiler configs
└── index.ts                     # Express app entry point
```

### Frontend (`/frontend/src/`)

```
frontend/src/
├── api/
│   └── axios.ts                 # Axios instance with interceptors
├── components/
│   ├── Auth/
│   │   ├── LoginForm.tsx        # Login form component
│   │   └── RegisterForm.tsx     # Registration form component
│   ├── Editor/
│   │   ├── CodeEditor.tsx       # Monaco editor wrapper
│   │   └── LanguageSelector.tsx # Language dropdown
│   ├── Layout/
│   │   ├── Header.tsx           # App header/navbar
│   │   ├── MainLayout.tsx       # Page layout wrapper
│   │   └── Sidebar.tsx          # Sidebar navigation
│   ├── Panels/
│   │   ├── InputPanel.tsx       # Input textarea panel
│   │   └── OutputPanel.tsx      # Output display panel
│   ├── Snippets/
│   │   ├── SnippetCard.tsx      # Single snippet card
│   │   └── SnippetList.tsx      # Snippet list container
│   └── common/
│       ├── Button.tsx           # Reusable button
│       ├── Spinner.tsx          # Loading spinner
│       └── Toast.tsx            # Toast notifications
├── context/
│   ├── AuthContext.tsx          # Auth state management
│   └── ThemeContext.tsx         # Theme (dark/light) state
├── hooks/
│   ├── useAuth.ts               # Auth hook
│   └── useExecute.ts            # Code execution hook
├── pages/
│   ├── HomePage.tsx             # Main editor page
│   ├── LoginPage.tsx            # Login page
│   ├── RegisterPage.tsx         # Registration page
│   └── SnippetsPage.tsx         # Saved snippets page
├── services/
│   ├── authService.ts           # Auth API calls
│   ├── executeService.ts        # Execution API calls
│   └── snippetService.ts        # Snippet API calls
├── types/
│   └── index.ts                 # TypeScript type definitions
├── utils/
│   └── constants.ts             # App constants
├── App.tsx                      # Main app with routing
├── main.tsx                     # React entry point
└── index.css                    # Global styles (TailwindCSS)
```

---

## 🔷 TypeScript Type Definitions

### Backend Types (`backend/src/types/index.ts`)

```typescript
// Supported programming languages
type Language = 'c' | 'cpp' | 'java' | 'python' | 'javascript';

// User document interface
interface IUser {
    _id: string;
    email: string;
    password: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}

// JWT payload for authenticated requests
interface UserPayload {
    id: string;
    email: string;
    name: string;
}

// Extended Express Request with user
interface AuthRequest extends Request {
    user?: UserPayload;
}

// Authentication input types
interface RegisterInput {
    email: string;
    password: string;
    name: string;
}

interface LoginInput {
    email: string;
    password: string;
}

interface AuthResponse {
    success: boolean;
    message: string;
    token?: string;
    user?: { id: string; email: string; name: string; };
}

// Code execution types
interface ExecutionRequest {
    code: string;
    language: Language;
    input?: string;
}

interface ExecutionResult {
    success: boolean;
    output: string;
    error: string;
    executionTime: number;
    status: 'success' | 'error' | 'timeout' | 'compilation_error';
}

// Language configuration for compiler/interpreter
interface LanguageConfig {
    extension: string;
    compile?: {
        command: string;
        args: (filename: string, outputFile: string) => string[];
    };
    run: {
        command: string;
        args: (filename: string) => string[];
    };
    needsCompilation: boolean;
}

// Snippet types
interface ISnippet {
    _id: string;
    userId: string;
    title: string;
    code: string;
    language: Language;
    input?: string;
    createdAt: Date;
    updatedAt: Date;
}

interface CreateSnippetInput {
    title: string;
    code: string;
    language: Language;
    input?: string;
}

interface UpdateSnippetInput {
    title?: string;
    code?: string;
    language?: Language;
    input?: string;
}

// Generic API response wrapper
interface ApiResponse<T = unknown> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

// Custom error class
class AppError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(message: string, statusCode: number);
}
```

### Frontend-Specific Types

```typescript
// Additional frontend types
type Theme = 'dark' | 'light';

interface EditorState {
    code: string;
    language: Language;
    input: string;
    output: string;
    error: string;
    isRunning: boolean;
    executionTime: number | null;
    status: ExecutionResult['status'] | null;
}

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface Toast {
    id: string;
    type: ToastType;
    message: string;
    duration?: number;
}

interface LanguageInfo {
    id: Language;
    name: string;
    extension: string;
    monacoLanguage: string;
}
```

---

## 🔌 API Endpoints Reference

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth | Request Body | Response |
|--------|----------|-------------|------|--------------|----------|
| `POST` | `/api/auth/register` | Register new user | No | `{ email, password, name }` | `{ success, message, token, user }` |
| `POST` | `/api/auth/login` | Login user | No | `{ email, password }` | `{ success, message, token, user }` |
| `GET` | `/api/auth/me` | Get current user | Yes | - | `{ success, user }` |

### Code Execution (`/api/execute`)

| Method | Endpoint | Description | Auth | Request Body | Response |
|--------|----------|-------------|------|--------------|----------|
| `POST` | `/api/execute` | Execute code | Yes | `{ code, language, input? }` | `{ success, output, error, executionTime, status }` |
| `GET` | `/api/execute/languages` | Get supported languages | No | - | `{ success, data: [...languages] }` |

### Snippets (`/api/snippets`)

| Method | Endpoint | Description | Auth | Request Body | Response |
|--------|----------|-------------|------|--------------|----------|
| `GET` | `/api/snippets` | Get user's snippets | Yes | - | `{ success, data: [...snippets] }` |
| `POST` | `/api/snippets` | Create snippet | Yes | `{ title, code, language, input? }` | `{ success, data: snippet }` |
| `GET` | `/api/snippets/:id` | Get snippet by ID | Yes | - | `{ success, data: snippet }` |
| `PUT` | `/api/snippets/:id` | Update snippet | Yes | `{ title?, code?, language?, input? }` | `{ success, data: snippet }` |
| `DELETE` | `/api/snippets/:id` | Delete snippet | Yes | - | `{ success, message }` |

---

## ⚙️ Code Execution Engine

### Language Configurations (`utils/languageConfigs.ts`)

```typescript
const languageConfigs = {
    c: {
        extension: 'c',
        needsCompilation: true,
        compile: { command: 'gcc', args: (file, out) => [file, '-o', out, '-lm'] },
        run: { command: '', args: () => [] }  // Uses compiled binary
    },
    cpp: {
        extension: 'cpp',
        needsCompilation: true,
        compile: { command: 'g++', args: (file, out) => [file, '-o', out, '-std=c++17'] },
        run: { command: '', args: () => [] }
    },
    java: {
        extension: 'java',
        needsCompilation: true,
        compile: { command: 'javac', args: (file) => [file] },
        run: { command: 'java', args: () => ['Main'] }
    },
    python: {
        extension: 'py',
        needsCompilation: false,
        run: { command: 'python3', args: (file) => [file] }
    },
    javascript: {
        extension: 'js',
        needsCompilation: false,
        run: { command: 'node', args: (file) => [file] }
    }
};
```

### Execution Flow (`services/executionService.ts`)

```
1. Validate code size (max 50KB) and input size (max 10KB)
2. Create unique temp directory using UUID
3. Write code to temp file with language extension
4. If compiled language (C/C++/Java):
   - Compile using gcc/g++/javac
   - Return compilation_error if fails
5. Execute using child_process.spawn():
   - C/C++: Run compiled binary
   - Java: java Main
   - Python: python3 file.py
   - JavaScript: node file.js
6. Pass stdin input if provided
7. Capture stdout, stderr with size limits (100KB/50KB)
8. Apply timeout (default 10 seconds)
9. Calculate execution time
10. Cleanup temp directory (async, non-blocking)
11. Return ExecutionResult
```

### Key Functions

```typescript
// Main execution function
executeCode(code: string, language: Language, input?: string): Promise<ExecutionResult>

// Execute shell command with timeout
executeCommand(command: string, args: string[], options: {
    cwd: string;
    input?: string;
    timeout?: number;
}): Promise<{ stdout: string; stderr: string; executionTime: number }>

// Compile code (C/C++/Java)
compileCode(dirPath: string, codePath: string, language: Language): Promise<{ success: boolean; error?: string }>

// Run compiled/interpreted code
runCode(dirPath: string, codePath: string, language: Language, input?: string): Promise<{ stdout: string; stderr: string; executionTime: number }>

// Validate language is supported
validateLanguage(language: string): Language
```

---

## 🔐 Authentication System

### Password Hashing (User Model)

```typescript
// Pre-save hook in User model
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Password comparison method
userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
};
```

### JWT Token Flow

```typescript
// Generate token (in authService)
const token = jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
);

// Verify token (in authMiddleware)
const decoded = jwt.verify(token, process.env.JWT_SECRET) as UserPayload;
req.user = decoded;
```

### Auth Middleware Pattern

```typescript
export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'No token provided' });
    }
    
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as UserPayload;
    req.user = decoded;
    next();
};
```

---

## 🗄️ Database Models

### User Schema

```typescript
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^\S+@\S+\.\S+$/
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false  // Excluded from queries by default
    },
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50
    }
}, { timestamps: true });
```

### Snippet Schema

```typescript
const snippetSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 100
    },
    code: {
        type: String,
        required: true,
        maxlength: 50000
    },
    language: {
        type: String,
        required: true,
        enum: ['c', 'cpp', 'java', 'python', 'javascript']
    },
    input: {
        type: String,
        default: '',
        maxlength: 10000
    }
}, { timestamps: true });

// Compound index for efficient user queries
snippetSchema.index({ userId: 1, createdAt: -1 });
```

---

## 🌐 Frontend Architecture

### State Management

| Context | Purpose | Key Values |
|---------|---------|------------|
| `AuthContext` | User authentication state | `user`, `token`, `isAuthenticated`, `login()`, `logout()`, `register()` |
| `ThemeContext` | Theme toggle | `theme`, `toggleTheme()` |

### Custom Hooks

```typescript
// useAuth - Authentication hook
const { user, isAuthenticated, login, logout, register, loading } = useAuth();

// useExecute - Code execution hook
const { execute, isRunning, result, error } = useExecute();
```

### Axios Instance Configuration

```typescript
const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 30000,
    headers: { 'Content-Type': 'application/json' }
});

// Request interceptor - adds JWT token
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Response interceptor - handles 401 errors
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
```

---

## 🛡️ Security Implementation

| Measure | Implementation | Location |
|---------|----------------|----------|
| Password Hashing | bcrypt with 12 salt rounds | `models/User.ts` |
| JWT Auth | Signed tokens with expiry | `services/authService.ts`, `middleware/authMiddleware.ts` |
| Input Validation | Size limits (50KB code, 10KB input) | `services/executionService.ts` |
| Execution Timeout | 10 second default | `services/executionService.ts` |
| Output Limiting | 100KB stdout, 50KB stderr | `services/executionService.ts` |
| File Cleanup | Async cleanup after execution | `utils/cleanup.ts`, `utils/fileHandler.ts` |
| UUID Isolation | Each execution in unique directory | `utils/fileHandler.ts` |
| No eval() | Uses `child_process.spawn()` | `services/executionService.ts` |
| CORS | Configured origin | `index.ts` |
| Password Protection | `select: false` in schema | `models/User.ts` |

---

## 📝 Environment Variables

### Backend (`.env`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/onlinecompiler
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
EXECUTION_TIMEOUT=10000
MAX_CODE_SIZE=51200
MAX_INPUT_SIZE=10240
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Running the Application

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- GCC/G++ (for C/C++)
- JDK (for Java)
- Python 3

### Commands

```bash
# Backend
cd backend
npm install
npm run dev     # Development with ts-node-dev
npm run build   # Compile TypeScript
npm start       # Production with compiled JS

# Frontend
cd frontend
npm install
npm run dev     # Vite dev server (localhost:5173)
npm run build   # Production build
npm run preview # Preview production build
```

---

## 🔄 Data Flow Diagrams

### Authentication Flow

```
Register:
Client → POST /api/auth/register → Validate → Hash password → Save User → Generate JWT → Return token

Login:
Client → POST /api/auth/login → Find user → Compare password → Generate JWT → Return token

Protected Route:
Client (with token) → authMiddleware → Verify JWT → Attach user to req → Controller
```

### Code Execution Flow

```
Client → POST /api/execute { code, language, input }
    ↓
executeController.execute()
    ↓
executionService.executeCode()
    ↓
createExecutionDir() → UUID-based temp folder
    ↓
writeCodeFile() → Write code with correct extension
    ↓
[If compiled] compileCode() → gcc/g++/javac
    ↓
runCode() → spawn() with stdin input
    ↓
Capture stdout/stderr (with limits)
    ↓
cleanupExecutionDir() → Remove temp files (async)
    ↓
Return { success, output, error, executionTime, status }
```

### Snippet CRUD Flow

```
Create: POST /api/snippets → Validate → Save with userId → Return snippet
Read:   GET /api/snippets → Find by userId → Return array
Update: PUT /api/snippets/:id → Verify ownership → Update fields → Return snippet
Delete: DELETE /api/snippets/:id → Verify ownership → Remove → Return success
```

---

## 📌 Key Implementation Patterns

### Error Handling (Global)

```typescript
// Custom AppError class
throw new AppError('Message', statusCode);

// Error handler middleware catches all errors
app.use(errorHandler);
```

### Request Validation Pattern

```typescript
// In controllers
if (!requiredField) {
    return res.status(400).json({ success: false, message: 'Field is required' });
}
```

### Service Layer Pattern

```
Route → Controller → Service → Model/Utility
         (HTTP)     (Business)  (Data/IO)
```

### Mongoose Query Patterns

```typescript
// Find with password included
const user = await User.findOne({ email }).select('+password');

// Find user's snippets sorted by date
const snippets = await Snippet.find({ userId }).sort({ createdAt: -1 });

// Update with new data returned
const updated = await Snippet.findByIdAndUpdate(id, data, { new: true });
```

---

## 📚 Additional Resources

- **Main README**: `/Users/ganeshv/bumra/README.md` - User-facing documentation
- **Backend Package**: `/Users/ganeshv/bumra/backend/package.json`
- **Frontend Package**: `/Users/ganeshv/bumra/frontend/package.json`
- **TypeScript Config**: `tsconfig.json` in both directories

---

*Last updated: January 2026*
