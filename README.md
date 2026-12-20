# React Login & Personal Portfolio

A simple and responsive personal portfolio website built using **React.js, React Router DOM, and Bootstrap**. The application starts with a login page and, after successful authentication, navigates to a portfolio dashboard containing Home, About, and Contact pages.

## Features

- **Login Page:** Username and password-based login.
- **Login Validation:** Displays an error message when incorrect credentials are entered.
- **Dashboard:** Provides a navigation bar to access different sections.
- **Home Page:** Introduces the portfolio owner.
- **About Page:** Displays information about skills and interests.
- **Contact Page:** Shows contact information.
- **React Router:** Enables navigation between pages without reloading the application.
- **Logout:** Allows users to log out and return to the login page.
- **Bootstrap Styling:** Provides a clean and responsive user interface.

## Technologies Used

- React.js
- JavaScript (ES6)
- React Router DOM
- Bootstrap 5
- HTML5
- CSS3
- Vite

## Project Structure

```text
my-react-app/
│
├── public/
│
├── src/
│   ├── Login_page/
│   │   ├── login.jsx
│   │   ├── dashboard.jsx
│   │   ├── home.jsx
│   │   ├── about.jsx
│   │   └── contact.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### 2. Navigate to the Project Folder

```bash
cd your-repository-name
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173/`) in your browser.

## Login Credentials

The current project uses hardcoded credentials for demonstration purposes.

| Field | Value |
|---|---|
| Username | `kanish` |
| Password | `kanish@17` |

**Note:** This is a frontend demonstration project. The login system does not use a backend or secure authentication service.

## Application Navigation

| Route | Description |
|---|---|
| `/` | Login Page |
| `/home` | Home Page |
| `/about` | About Page |
| `/contact` | Contact Page |

## Concepts Practised

Through this project, I practised:

- Creating reusable React functional components.
- Managing component state using the `useState` hook.
- Handling form submissions and user input.
- Passing functions through props.
- Implementing client-side routing using React Router DOM.
- Using nested routes and the `Outlet` component.
- Styling components with Bootstrap classes.
- Managing login and logout navigation.

## Future Improvements

- Add backend-based user authentication.
- Improve the overall UI and responsiveness.
- Add a projects section to showcase development work.
- Include a working contact form.
- Add a dark/light theme toggle.

## Author

**Kanishwar**

Student at IIIT Trichy | Aspiring Software Developer

---

*Built as a learning project to practise React, routing, component-based development, and Bootstrap.*
