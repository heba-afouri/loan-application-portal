# 💳 LoanFlow — Modern Loan Application Portal

A high-performance, interactive Loan Application Portal built with **React 19**, **Vite**, and **React Context API**. Designed with a modern FinTech aesthetic, comprehensive form validation, and accessible modal feedback.

![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)
![Context API](https://img.shields.io/badge/State-Context_API-blueviolet?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)

---

## 🌟 Key Features

- **⚡ Reactive Form Management**: Controlled form inputs with smooth state updates and validation.
- **🛡️ Comprehensive Validation**:
  - **Full Name**: Verified for non-empty input (min 2 characters).
  - **Applicant Age**: Strictly constrained between 18 and 100 years.
  - **Phone Number**: Validates 10 to 12 digit standard phone formats.
  - **Smart Submission**: Submit button automatically activates only when required fields are completed.
- **🌐 Global State Architecture**: Leverages React's **Context API** (`UserContext`) to provide seamless session and profile data across components without prop drilling.
- **✨ Accessible Animated Modal**:
  - Displays instant visual feedback (Success summary or detailed error message).
  - Supports dismissal via click-outside, close button, or the `Escape` key.
- **🎨 Glassmorphism FinTech UI**: Custom dark-mode design with glowing focus accents, custom select menus, and styled toggles.

---

## 🏗️ Project Architecture

```plaintext
loan-application-react/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── InputField.jsx     # Reusable custom input with icons & validation hints
│   │   ├── LoanForm.jsx       # Core loan application form logic & state
│   │   ├── Modal.jsx          # Accessible feedback modal dialog
│   │   └── Navbar.jsx         # Header featuring logged-in user context
│   ├── contexts/
│   │   ├── LoanFormContext.jsx
│   │   └── UserContext.jsx    # User session data provider
│   ├── App.jsx                # Main application layout & providers
│   ├── App.css                # Polished component styling & animations
│   ├── index.css              # Global tokens & typography
│   └── main.jsx               # Application entry point
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher recommended)
- npm or pnpm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/loan-application-portal.git
   cd loan-application-portal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 👩‍💻 Author

**Heba Afouri**  
- GitHub: [@heba-afouri](https://github.com/heba-afouri)
- Project: LoanFlow (Loan Application Portal)
