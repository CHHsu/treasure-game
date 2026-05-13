# 🏴‍☠️ Treasure Box Game

An interactive treasure hunting game built with React, TypeScript, and Vite. Players click three treasure chests to find hidden treasure (+$100) and avoid skeletons (-$50). Track your best scores with persistent local authentication.

**🎮 Demo**: Try it locally with `npm run dev`

---

## ✨ Features

- 🎯 **Interactive Gameplay** - Click treasure chests to discover their contents
- 💰 **Score Tracking** - Earn points for treasures, lose points for skeletons
- 👤 **User Accounts** - Register and login to save your game scores
- 🏆 **Personal Best** - Track your highest score
- 🎨 **Beautiful UI** - Smooth animations with Framer Motion
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🔊 **Sound Effects** - Audio feedback for each interaction

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/uopsdod/claude_code_treasure_game.git
cd claude_code_treasure_game

# Install dependencies
npm install

# Start development server
npm run dev
```

The game will open at `http://localhost:3000` automatically.

### Build for Production

```bash
npm run build
```

Output: `build/` folder with optimized production build

---

## 📚 Project Structure

```
src/
├── App.tsx                 # Main game component with core logic
├── main.tsx               # React entry point
├── contexts/
│   └── AuthContext.tsx    # User authentication & session management
├── components/
│   ├── AuthModal.tsx      # Login/Register dialog
│   ├── UserPanel.tsx      # User info display
│   └── ui/                # shadcn/ui components (30+ available)
├── types/
│   └── auth.ts            # TypeScript interfaces
├── assets/                # Images and icons
└── audios/                # Sound effects
```

---

## 🎮 How to Play

1. **Register/Login** - Create account or login with existing credentials
2. **Open Chests** - Click three treasure chests in any order
3. **Find Treasure** - Discover one treasure chest (+$100)
4. **Avoid Skeletons** - Two chests contain skeletons (-$50 each)
5. **Game Ends** - When treasure is found OR all chests are opened
6. **View Score** - Your final score is automatically saved

### Scoring
- 💰 Treasure Chest: +$100
- 💀 Skeleton Chest: -$50

---

## 🔒 Security & Authentication

**⚠️ IMPORTANT**: This project uses client-side authentication with localStorage. It's suitable for **demo/local play only**. 

### Current Implementation
- ✅ User registration and login
- ✅ Session persistence
- ✅ Local score storage
- ❌ **NOT** production-ready

### Known Security Issues
- Passwords stored in plain text (not hashed)
- No backend validation
- Sessions stored in localStorage (not HTTP-only cookies)

**For Production Use**: See [SECURITY.md](./SECURITY.md) for remediation roadmap and best practices.

### Quick Security Check
Run the security scanner:
```bash
/sensitive_check
```

This generates a detailed security report and saves it to `SECURITY_REPORT.md`.

---

## 🛣️ Enhancement Roadmap

### Phase 1: Security Hardening (High Priority)
- [ ] Implement bcryptjs password hashing
- [ ] Add password validation (min 8 chars, complexity requirements)
- [ ] Migrate to backend authentication
- [ ] Use HTTP-only cookies for sessions
- [ ] Implement HTTPS enforcement

### Phase 2: Backend Integration
- [ ] Build Node.js/Express backend
- [ ] Create PostgreSQL/MongoDB database
- [ ] Implement RESTful API
- [ ] Add user profiles and statistics
- [ ] Implement rate limiting

### Phase 3: Enhanced Features
- [ ] Leaderboard system (global & friends)
- [ ] Achievement badges
- [ ] Multiple game modes (difficulty levels)
- [ ] Multiplayer support
- [ ] Power-ups and special items

### Phase 4: User Experience
- [ ] Dark mode toggle
- [ ] Sound settings
- [ ] Difficulty levels
- [ ] Tutorial/onboarding
- [ ] Game statistics and analytics

### Phase 5: Deployment & Monitoring
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Automated testing (Jest, React Testing Library)
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring
- [ ] Analytics integration

---

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **Build**: Vite (ultra-fast dev server)
- **State**: React Hooks (useState, useContext)
- **Storage**: Browser localStorage

### Key Design Patterns

**State Management**
```typescript
const [boxes, setBoxes] = useState<Box[]>([]);
const [score, setScore] = useState(0);
const [gameEnded, setGameEnded] = useState(false);
```

**Authentication Context**
```typescript
interface AuthContextType {
  currentUser: Member | null;
  login: (username: string, password: string) => { success: boolean; error?: string };
  register: (username: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  saveScore: (score: number, result: 'win' | 'loss') => void;
}
```

---

## 📖 Documentation

- **[SECURITY.md](./SECURITY.md)** - Detailed security findings and remediation roadmap
- **[CLAUDE.md](./CLAUDE.md)** - Project context and development guidelines
- **[SECURITY_REPORT.md](./SECURITY_REPORT.md)** - Auto-generated security scan results

---

## 🛠️ Development

### Available Commands

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Production build
npm run preview  # Preview production build locally
```

### Code Style

- Single-line comments for function usage and parameters
- TypeScript interfaces for all data structures
- Path alias `@` maps to `src/` directory

### Dependencies

**Production**
- react, react-dom (UI framework)
- tailwind-css, shadcn/ui (styling)
- framer-motion (animations)
- sonner (toast notifications)
- lucide-react (icons)

**Development**
- vite (build tool)
- typescript (type checking)
- tailwind-css (utility-first CSS)

### Non-Obvious Details

⚠️ **Important Notes:**

1. **Framer Motion**: Import as `import { motion } from 'motion/react'` (package name is `motion`, not `framer-motion`)

2. **shadcn/ui Aliases**: Vite aliases strip version suffixes from internal imports (e.g., `vaul@1.1.2` → `vaul`)

3. **Audio**: Uses `new Audio(src).play()` with no pooling or cleanup

4. **Custom Cursor**: Key icon appears when hovering closed chests

5. **Component Scaffolding**: 30+ UI components are available but only `Button` is used in game code

---

## 🐛 Known Issues

- Passwords stored in plain text (security issue - see SECURITY.md)
- No backend validation (not suitable for production)
- Audio can play multiple times if clicked rapidly
- localStorage only (no persistent server storage)

---

## 🤝 Contributing

This is an educational/demo project. Contributions are welcome!

### To Contribute

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Guidelines
- Use TypeScript for all new code
- Add single-line comments on functions
- Follow existing code style
- Test your changes manually before submitting PR

---

## 📄 License

MIT License - feel free to use this project for learning and personal projects.

---

## 🚨 Security Considerations

### For Demo/Local Use Only ✅
- Learning purposes
- Local development
- Educational projects
- Personal testing

### NOT Suitable For ❌
- Production deployment
- Real user data
- Public-facing applications
- Production databases

**Before deploying to production**, thoroughly review [SECURITY.md](./SECURITY.md) and implement the recommended security enhancements.

---

## 📞 Support

- 🔍 Run `/sensitive_check` to scan for security issues
- 📖 Read [SECURITY.md](./SECURITY.md) for detailed guidance
- 💬 Check existing GitHub issues
- 🐛 Report bugs via GitHub Issues

---

## 🎯 Project Goals

- ✨ Demonstrate React fundamentals
- 🎨 Showcase Vite + Tailwind CSS
- 🔐 Illustrate authentication concepts (with noted limitations)
- 📱 Build responsive, interactive UI
- 🎮 Create engaging user experience

---

**Happy treasure hunting! 🏴‍☠️💰**

*Last Updated: 2026-05-13*
