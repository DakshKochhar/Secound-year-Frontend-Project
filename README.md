# 🎓 Student Profile Management System (SPMS)

> A modern, fast, and responsive web application engineered for managing student records, academic tracking, and campus workflows.

🔗 **Live Demo:** [https://secound-year-frontend-project.vercel.app](https://secound-year-frontend-project.vercel.app?_vercel_share=3eiqWbsCgsmfixDTTPFI27wbyFIl9CAh)

---

## 🌟 Key Features

- **⚡ Fluid & Modern UI**: Built with a sleek glassmorphic aesthetic, DM Mono & Manrope typography, and smooth micro-animations.
- **🌓 Light / Dark Mode**: Integrated theme toggle persisted in `localStorage` with automatic system theme detection.
- **🔐 User Authentication**: Complete registration, login, session validation, and protected routes.
- **📊 Real-time Dashboard**: Overview cards displaying total students, courses, recent entries, and quick actions.
- **📋 Student Directory & Management**:
  - **View & Search**: Filter and search students by name, roll number, or department.
  - **Add & Edit**: Form validation for updating student records, contact information, and courses.
  - **Delete & Manage**: Confirmation dialogs and bulk/individual record management.
- **⏳ Session Welcome Loader**: Subtle initial entrance animation shown once per session to introduce the hub.
- **📱 Fully Responsive**: Optimized layouts across desktop, tablet, and mobile screens.
- **🌐 Expanded Site Footer**: Multi-column footer with platform navigation, workspace links, operational status badge, and social media connectivity.

---

## 🚀 Pages Overview

| Page | Description |
| :--- | :--- |
| **`index.html`** | Public landing page featuring platform highlights and statistics. |
| **`about.html`** | Information about the SPMS platform, mission, and architecture. |
| **`contact.html`** | Inquiries and support form with real-time feedback. |
| **`signup.html`** | User registration portal with input validation. |
| **`login.html`** | Secure login portal for authorized users. |
| **`dashboard.html`** | Admin workspace showcasing metrics and quick action buttons. |
| **`viewStudents.html`** | Searchable directory of all student profiles. |
| **`addStudent.html`** | Form interface for adding new student records. |
| **`editStudent.html`** | Editing interface for updating existing student details. |

---

## 🛠️ Technology Stack

- **Frontend**: Semantic HTML5, Vanilla JavaScript (ES6+)
- **Styling**: Vanilla CSS3 (Custom Properties / Design Tokens, Grid, Flexbox, Glassmorphism, Responsive Media Queries)
- **Data Persistence**: Browser `localStorage` and `sessionStorage`
- **Deployment**: [Vercel](https://secound-year-frontend-project.vercel.app?_vercel_share=3eiqWbsCgsmfixDTTPFI27wbyFIl9CAh)

---

## 📁 Project Structure

```text
FEE-Team-Project/
├── assets/             # Images and visual media assets
├── css/
│   ├── about.css       # Styles for About page
│   ├── auth.css        # Styles for login, signup, and contact forms
│   ├── dashboard.css   # Dashboard layout and metric cards
│   ├── home.css        # Hero and landing page layout
│   ├── modern.css      # Core design tokens, theme engine, and expanded footer
│   ├── students.css    # Student directory and form styling
│   └── style.css       # Base styles and reset
├── js/
│   ├── addStudent.js   # Logic for adding new students
│   ├── auth.js         # Authentication helpers and user state management
│   ├── contact.js      # Contact form handling
│   ├── dashboard.js    # Metric computations and recent activity
│   ├── editStudent.js  # Record editing and update handlers
│   ├── login.js        # Login validation
│   ├── script.js       # Main shared script, loader, theme toggle, and nav sync
│   ├── signup.js       # Registration validation
│   ├── student.js      # Student data CRUD operations and storage
│   └── viewStudents.js # Table search, filter, and rendering logic
├── index.html          # Landing page
├── about.html          # About page
├── contact.html        # Contact page
├── login.html          # Login page
├── signup.html         # Signup page
├── dashboard.html      # Main dashboard
├── viewStudents.html   # Student directory
├── addStudent.html     # Add student form
├── editStudent.html    # Edit student form
└── README.md           # Project documentation
```

---

## 💻 Getting Started Locally

1. Clone or download the repository:
   ```bash
   git clone https://github.com/your-username/FEE-Team-Project.git
   ```
2. Open the project folder:
   ```bash
   cd FEE-Team-Project
   ```
3. Open `index.html` directly in your browser or serve it using any local static server (such as Live Server in VS Code, Python HTTP server, or `npx serve`):
   ```bash
   # Example using Python:
   python -m http.server 3000
   ```
4. Access the application in your browser at `http://localhost:3000`.

---

## 📄 License & Credits

© 2026 **Student Profile Management System**. All rights reserved.  
Live deployment hosted on [Vercel](https://secound-year-frontend-project.vercel.app?_vercel_share=3eiqWbsCgsmfixDTTPFI27wbyFIl9CAh).
