# Bhejaafry - Video Authentication App

A modern, responsive React application featuring video-based landing page with authentication system. Built with React 19, React Router, and Framer Motion for smooth animations.

---

## 📋 Project Overview

**Bhejaafry** is a full-stack frontend application that provides:
- A visually stunning home page with background video
- User authentication (Login & Sign In)
- Social login integration (Google & Apple)
- Responsive navigation system
- Modern UI with smooth animations

This project serves as a template for building media-rich authentication platforms.

---

## 🎯 Features

### ✅ Home Page
- Full-screen background video (auto-play, muted, looping)
- Integrated navigation bar
- Professional landing experience

### ✅ Authentication Pages
- **Login Page**: Email/password authentication with social login options
- **Sign In Page**: Registration form with full name, email, password
- Social authentication buttons (Google & Apple)
- Links to switch between Login and Sign In

### ✅ Navigation
- Responsive navigation bar with F1 branding
- Home link (redirects to home page)
- About Us link (placeholder for future implementation)
- Quick access to Sign In and Login pages

### ✅ Modern Stack
- React Router for seamless page navigation
- Framer Motion for elegant animations
- React Icons for consistent iconography
- Responsive CSS styling

---

## 📁 Project Structure

```
bhejaafry/
├── public/
│   ├── index.html          # Main HTML file
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # SEO robots configuration
│
├── src/
│   ├── App.js              # Main app component with routing
│   ├── App.css             # App styles
│   ├── index.js            # React entry point
│   ├── index.css           # Global styles
│   │
│   ├── Home.js             # Home component (renders Video)
│   ├── Home.css            # Home styles
│   │
│   ├── Video.js            # Home page with background video
│   ├── Video.css           # Video page styles
│   ├── Video Project.mp4   # Background video asset
│   │
│   ├── Login.js            # Login authentication page
│   ├── Login.css           # Login styles
│   │
│   ├── Signin.js           # Sign up/registration page
│   ├── Signin.css          # Sign up styles
│   │
│   ├── Nav.js              # Navigation component
│   ├── Nav.css             # Navigation styles
│   │
│   ├── setupTests.js       # Test configuration
│   ├── reportWebVitals.js  # Performance monitoring
│   └── App.test.js         # App component tests
│
├── package.json            # Project dependencies & scripts
├── README.md               # This file
└── .gitignore             # Git ignore rules
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14.0.0 or higher)
- **npm** or **yarn**
- Modern web browser

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd bhejaafry
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open in browser**:
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The page automatically reloads on code changes

---

## 📦 Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode. Open http://localhost:3000 to view it in your browser. The page reloads when you make changes.

### Production Build
```bash
npm run build
```
Builds the app for production to the `build` folder. The build is optimized and minified.

### Testing
```bash
npm test
```
Launches the test runner in interactive watch mode.

### Eject Configuration
```bash
npm run eject
```
⚠️ **Warning**: This is a one-way operation. Once ejected, you cannot go back.

---

## 🛠️ Tech Stack

### Core Framework
- **React** (v19.2.1) - UI library
- **React DOM** (v19.2.1) - DOM rendering
- **React Router DOM** (v7.10.1) - Client-side routing

### Animations & UI
- **Framer Motion** (v12.23.26) - Smooth animations and transitions
- **React Icons** - Icon library (Google, Apple, F1 Car icons)

### Development & Testing
- **React Scripts** (v5.0.1) - Create React App tooling
- **Testing Library** - Component and DOM testing
  - @testing-library/react (v16.3.0)
  - @testing-library/jest-dom (v6.9.1)
  - @testing-library/dom (v10.4.1)
  - @testing-library/user-event (v13.5.0)

### Performance
- **Web Vitals** (v2.1.4) - Performance metrics

---

## 🔗 Routing Configuration

The app uses React Router with the following routes:

| Path | Component | Purpose |
|------|-----------|---------|
| `/` | `Home` (Video) | Landing page with background video |
| `/Login` | `Login` | User login page |
| `/Sign` | `Signin` | User registration page |

---

## 🎨 Component Hierarchy

```
App
├── Home
│   └── Video
│       └── Nav
├── Login
│   └── Nav
└── Signin
    └── Nav
```

---

## 📝 Key Components

### App.js
Main component that sets up routing with React Router. Defines routes for Home, Login, and Sign In pages.

### Home.js
Wrapper component that renders the Video component.

### Video.js
Displays the full-screen background video with the navigation bar overlay.

### Login.js
User login form with:
- Email input
- Password input
- Login button
- Social login options (Google, Apple)
- Link to Sign In page

### Signin.js
User registration form with:
- Full Name input
- Email input
- Password input
- Sign In button
- Social authentication options
- Link to Login page

### Nav.js
Navigation bar component featuring:
- Home link
- About Us link
- F1 Car icon branding
- Sign In link
- Login link

---

## 💻 Browser Support

Based on the browserslist configuration:

**Production:**
- >0.2% market share
- Not dead browsers
- Not opera mini

**Development:**
- Latest Chrome version
- Latest Firefox version
- Latest Safari version

---

## 🔐 Authentication Notes

⚠️ **Current Status**: The authentication forms are currently **frontend only**. 

To make this fully functional, you'll need to:
1. Set up a backend API (Node.js/Express, Python/Django, etc.)
2. Implement JWT or session-based authentication
3. Add password validation and security measures
4. Integrate with Google OAuth and Apple Sign In
5. Add error handling and user feedback

---

## 📂 Asset Management

### Video File
- **Location**: `src/Video Project.mp4`
- Used as the background video on the home page
- Properties: Auto-play, muted, looping

---

## 🎯 Future Enhancements

- [ ] Implement backend authentication API
- [ ] Add OAuth integration (Google & Apple)
- [ ] Implement "About Us" page
- [ ] Add password reset functionality
- [ ] Email verification system
- [ ] User profile management
- [ ] Add state management (Redux/Context API)
- [ ] Implement error boundaries
- [ ] Add loading states and spinners
- [ ] Form validation
- [ ] Mobile app version

---

## 🧪 Testing

The project includes testing setup with:
- Jest (via React Scripts)
- React Testing Library
- User Event testing utilities

Run tests with:
```bash
npm test
```

---

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Recommended for React apps
- **Netlify**: Easy deployment from Git
- **GitHub Pages**: Free static hosting
- **AWS S3 + CloudFront**: Scalable solution
- **Azure Static Web Apps**: Microsoft cloud option

### Deployment Checklist
- [ ] Set environment variables
- [ ] Optimize bundle size
- [ ] Implement proper error logging
- [ ] Set up CDN for assets
- [ ] Configure CORS if using external API
- [ ] Test on production build (`npm run build` + local serve)

---

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is in use:
```bash
npm start -- --port 3001
```

### Module Not Found
Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Video Not Playing
- Ensure `Video Project.mp4` file exists in `src/` directory
- Check browser console for errors
- Verify video format is compatible

---

## 📄 License

This project is private. For licensing inquiries, contact the project owner.

---

## 👤 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📞 Support

For issues or questions about this project, please refer to:
- React Documentation: [react.dev](https://react.dev)
- React Router: [reactrouter.com](https://reactrouter.com)
- Framer Motion: [framer.com/motion](https://www.framer.com/motion/)

---

## 🔄 Version History

**v0.1.0** (Current)
- Initial project setup
- Home page with video
- Login and Sign In pages
- Navigation component
- Basic routing

---

## 📌 Quick Links

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Create React App Documentation](https://create-react-app.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)

---

**Last Updated**: May 31, 2026
