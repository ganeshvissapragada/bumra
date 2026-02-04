# 🚀 CodeCompiler - Online Code Editor & Compiler

A production-quality **MERN stack Online Compiler Web Application** with TypeScript that allows users to write, compile, and execute code in C, C++, Java, Python, and JavaScript directly in the browser.

![CodeCompiler](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)

## ✨ Features

### 🔐 User Authentication
- JWT-based authentication with secure token management
- Password hashing using bcrypt (12 rounds)
- Protected routes with middleware

### 📝 Online Code Editor
- Monaco Editor (VS Code style) with syntax highlighting
- Support for 5 languages: C, C++, Java, Python, JavaScript
- Dark/Light theme toggle
- Code templates for each language

### ⚡ Code Execution (No Docker)
- Real-time code compilation and execution
- Uses `child_process.spawn()` for secure execution
- Captures stdout, stderr, and execution time
- Timeout protection (10 seconds default)
- Automatic cleanup of temporary files

### 💾 Snippet Management
- Save code snippets per user
- View, edit, and delete saved programs
- Stores language, code, input, and timestamps

### 🛡️ Security
- No `eval()` usage
- File system cleanup after execution
- Input size limits (50KB code, 10KB input)
- Timeout protection
- User isolation with UUID-based directories

---

## 🗂 Project Structure

```
bumra/
├── backend/                      # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── config/              # Database configuration
│   │   ├── controllers/         # Request handlers
│   │   ├── middleware/          # Auth & error middleware
│   │   ├── models/              # Mongoose models
│   │   ├── routes/              # Express routes
│   │   ├── services/            # Business logic
│   │   ├── types/               # TypeScript definitions
│   │   ├── utils/               # Utilities
│   │   └── index.ts             # Entry point
│   ├── temp/                    # Temporary execution files
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                     # React + Vite + TypeScript
│   ├── src/
│   │   ├── api/                 # Axios configuration
│   │   ├── components/          # React components
│   │   ├── context/             # React context providers
│   │   ├── hooks/               # Custom hooks
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   ├── types/               # TypeScript definitions
│   │   ├── utils/               # Constants & utilities
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── .env                     # Environment variables
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local or Atlas)
- **Compilers/Interpreters**:
  - GCC/G++ for C/C++
  - JDK for Java
  - Python 3
  - Node.js (already required)

### Installation

#### 1. Clone the repository

```bash
cd /Users/ganeshv/bumra
```

#### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

#### 3. Configure Backend Environment

The `.env` file is already created. Update if needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/onlinecompiler
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
EXECUTION_TIMEOUT=10000
MAX_CODE_SIZE=51200
MAX_INPUT_SIZE=10240
```

#### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

#### 5. Configure Frontend Environment

The `.env` file is already created:

```env
VITE_API_URL=http://localhost:5000/api
```

### Running the Application

#### 1. Start MongoDB

```bash
# If using local MongoDB
mongod
```

#### 2. Start Backend Server

```bash
cd backend
npm run dev
```

The backend will start at `http://localhost:5000`

#### 3. Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will start at `http://localhost:5173`

---

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Code Execution Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/execute` | Execute code | Yes |
| GET | `/api/execute/languages` | Get supported languages | No |

### Snippet Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/snippets` | Get user's snippets | Yes |
| POST | `/api/snippets` | Create snippet | Yes |
| GET | `/api/snippets/:id` | Get snippet by ID | Yes |
| PUT | `/api/snippets/:id` | Update snippet | Yes |
| DELETE | `/api/snippets/:id` | Delete snippet | Yes |

---

## 🔄 API Flow

### Registration Flow
```
User → POST /api/auth/register → Validate → Hash Password → Create User → Generate JWT → Return Token
```

### Login Flow
```
User → POST /api/auth/login → Validate → Compare Password → Generate JWT → Return Token
```

### Code Execution Flow
```
1. User submits code + language + input
2. Backend validates request
3. Create unique temp directory (UUID)
4. Write code to temp file
5. If compiled language (C/C++/Java):
   - Compile using gcc/g++/javac
   - If compilation fails, return error
6. Execute using spawn():
   - C/C++: run compiled binary
   - Java: java Main
   - Python: python3 code.py
   - JavaScript: node code.js
7. Capture stdout, stderr, execution time
8. Clean up temp directory
9. Return result to user
```

---

## 🔐 Security Considerations

### Implemented Security Measures

1. **No eval()** - All code execution uses spawn() with proper arguments
2. **Timeout Protection** - 10-second execution limit
3. **File Cleanup** - Temp directories removed after execution
4. **Input Size Limits** - 50KB code, 10KB input maximum
5. **UUID-based Directories** - Each execution is isolated
6. **JWT Authentication** - Secure token-based auth
7. **Password Hashing** - bcrypt with 12 rounds
8. **Output Limiting** - 100KB output limit to prevent memory issues

### Additional Recommendations for Production

1. Run in isolated containers or VMs
2. Use resource limits (ulimit)
3. Implement rate limiting
4. Add network isolation
5. Use process sandboxing
6. Regular security audits
7. Monitor execution patterns

---

## 🎨 UI Features

- **IDE-style Layout**: Editor on left, panels on right
- **Monaco Editor**: Full VS Code editing experience
- **Dark/Light Theme**: Toggle with persistence
- **Responsive Design**: Works on all screen sizes
- **Loading States**: Spinners during execution
- **Toast Notifications**: Success/error feedback
- **Glassmorphism Effects**: Modern UI design

---

## 🛠 Tech Stack

### Backend
- Node.js + TypeScript
- Express.js
- MongoDB + Mongoose
- JWT + bcrypt
- child_process

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Monaco Editor
- Axios
- React Router

---

## 📝 Scripts

### Backend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

### Frontend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ for academic projects and demos.
