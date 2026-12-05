# React Login Page

## About the Project
This project is a simple and responsive Login Page developed using React.js and Bootstrap. It allows users to enter a username and password and validates the credentials before providing access to the dashboard.

After successful login, the application displays a welcome message on the dashboard. If incorrect credentials are entered, an "Invalid Details" error message is displayed.

## Features
- Simple and user-friendly login interface.
- Username and password validation.
- Hardcoded credentials for demonstration purposes.
- Error message for invalid login details.
- Welcome dashboard after successful login.
- Responsive design using Bootstrap.

## Technologies Used
- React.js
- JavaScript
- Bootstrap
- HTML
- CSS
- Vite

## Project Structure

```text
my-react-app/
│
├── public/
├── src/
│   ├── assets/
│   ├── Login_page/
│   │   └── login.jsx
│   ├── App.jsx
│   ├── Card.jsx
│   ├── Student.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd my-react-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## How It Works

1. Open the login page.
2. Enter the username and password.
3. Click the Login button.
4. If the credentials are correct, the dashboard displays a welcome message.
5. If the credentials are incorrect, an error message is displayed.

## Future Improvements
- User registration functionality.
- Database integration.
- Secure authentication.
- Password encryption.
- Logout functionality.

## Note
This project uses hardcoded login credentials for learning and demonstration purposes. It is not intended for production-level authentication.

## Author
Developed as a beginner React.js project to practice React components, state management, event handling, conditional rendering, and Bootstrap styling.
