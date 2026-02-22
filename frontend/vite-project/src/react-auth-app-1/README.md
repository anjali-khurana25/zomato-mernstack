# React Auth App

This project is a simple authentication application built with React. It includes pages for user registration, user login, food partner registration, and food partner login. The application is designed to be minimal and seamless, with support for light and dark modes based on system settings.

## Project Structure

```
react-auth-app
├── index.html          # Main HTML file
├── package.json        # npm configuration file
├── vite.config.js      # Vite configuration file
├── .gitignore          # Git ignore file
├── src
│   ├── main.jsx        # Entry point for the React application
│   ├── App.jsx         # Main application component with routing
│   ├── routes
│   │   └── appRoutes.jsx # Defines application routes
│   ├── pages
│   │   ├── UserRegister.jsx    # User registration page
│   │   ├── UserLogin.jsx       # User login page
│   │   ├── FoodPartnerRegister.jsx # Food partner registration page
│   │   └── FoodPartnerLogin.jsx # Food partner login page
│   ├── components
│   │   └── Layout.jsx          # Layout component for consistent structure
│   └── styles
│       └── theme.css           # CSS styles with theme variables
└── README.md                   # Project documentation
```

## Features

- User Registration
- User Login
- Food Partner Registration
- Food Partner Login
- Light and Dark Mode Support
- Customizable Theme with CSS Variables

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd react-auth-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm run dev
```

Open your browser and navigate to `http://localhost:3000` to view the application.

## Customization

You can customize the theme by modifying the CSS variables defined in `src/styles/theme.css`. The application will automatically adapt to light and dark modes based on your system settings.

## License

This project is licensed under the MIT License.