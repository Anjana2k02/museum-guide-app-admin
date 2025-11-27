# Museum Admin Web Application

A modern, responsive museum administration panel built with React and Material UI, featuring a dark brown and white theme.

## Features

- **Simple Login Page** - Secure authentication with email and password
- **Dashboard** - Overview with statistics and visitor metrics
- **User Management** - Create, read, update, and delete users
- **Settings & Configurations** - Manage museum information and system settings
- **About Us** - Information about the application and technology stack

## Technology Stack

- **React 18.x** - Modern React with hooks
- **Material UI 5.x** - Component library with custom dark brown theme
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool and dev server

## Project Structure

```
Museum-Admin-FE/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # Main layout with sidebar and header
│   │   └── ProtectedRoute.jsx  # Route guard for authentication
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Dashboard.jsx       # Dashboard with stats
│   │   ├── Users.jsx           # User management
│   │   ├── Settings.jsx        # Settings & configurations
│   │   └── About.jsx           # About page
│   ├── theme/
│   │   └── theme.js            # Material UI theme configuration
│   ├── utils/
│   │   └── axios.js            # Axios configuration and API methods
│   ├── App.jsx                 # Main App component with routes
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── vite.config.js
└── .env.example
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your API base URL:
   ```
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

## Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## API Integration

The application uses Axios for API calls. All API methods are centralized in `src/utils/axios.js`.

### Available API Methods

- **Auth**: `login`, `logout`, `refreshToken`, `getProfile`
- **Users**: `getAll`, `getById`, `create`, `update`, `delete`, `updateStatus`
- **Dashboard**: `getStats`, `getRecentActivities`, `getChartData`
- **Settings**: `getAll`, `update`, `getByKey`, `updateByKey`
- **Museum**: `getExhibitions`, `getArtifacts`, `getVisitors`, `getCollections`

### Example Usage

```javascript
import api from './utils/axios';

// Login
const response = await api.auth.login({ email, password });

// Get all users
const users = await api.users.getAll();

// Update settings
await api.settings.update(settingsData);
```

## Theme Customization

The theme is configured in [src/theme/theme.js](src/theme/theme.js) with dark brown and white colors:

- **Primary Color**: Dark Brown (#5D4037)
- **Secondary Color**: White (#FFFFFF)
- **Background**: Light Gray (#FAFAFA)

## Authentication

The application uses token-based authentication:

1. User logs in via the Login page
2. Token is stored in `localStorage`
3. Token is automatically added to API requests via Axios interceptor
4. Protected routes check for token presence
5. Unauthorized requests (401) automatically redirect to login

## Pages Overview

### Login
- Email and password authentication
- Password visibility toggle
- Error handling
- Responsive design

### Dashboard
- Statistics cards (Visitors, Exhibitions, Artifacts, Active Users)
- Charts and visualizations (placeholder)
- Recent activities section

### Users
- User list with table view
- Add/Edit user dialog
- Delete user functionality
- Role and status management

### Settings
- Museum information
- Operating hours
- System configuration toggles
- Save changes with success notification

### About
- Application information
- Feature highlights
- Technology stack details

## License

This project is licensed under the MIT License.
