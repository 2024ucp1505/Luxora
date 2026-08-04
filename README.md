# Luxora

Luxora is a property listing platform built with the MERN stack (MongoDB, Express, React, Node.js). It allows users to browse, list, and review properties with a modern, user-friendly interface.

## Live Demo

[View Luxora Live](https://luxora-362e.onrender.com/listings)

## Platform Workflow

```mermaid
flowchart TD
    A[User visits Luxora] --> B[Browse Listings]
    B --> C[View Listing Details]
    C --> D[Login/Signup]
    D --> E[Create Listing]
    D --> F[Leave Review]
    E --> G[Listing Added]
    F --> H[Review Added]
    G --> B
    H --> C
```

## Features

- Browse property listings
- View detailed property information
- User authentication (signup/login)
- Add new property listings
- Leave reviews for properties
- Responsive design

## Tech Stack

- **MongoDB**: Database
- **Express.js**: Backend framework
- **React.js**: Frontend library
- **Node.js**: Server runtime

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repo-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables as needed (see `cloudConfig.js`).
4. Start the server:
   ```bash
   npm start
   ```

## Folder Structure

- `controllers/` - Route handlers for listings, reviews, users
- `models/` - Mongoose schemas for listings, reviews, users
- `routes/` - Express routes
- `views/` - EJS templates
- `public/` - Static assets (CSS, JS, images)
- `utils/` - Utility functions and error handling

## License

MIT

## Project Structure
```
app.js                # Main application entry point
cloudConfig.js        # Cloudinary configuration for image uploads
middlewares.js        # Custom Express middlewares
package.json          # Project dependencies and scripts
schema.js             # Joi validation schemas

controllers/          # Route controllers for listings, reviews, users
init/                 # Database seeding and initialization
models/               # Mongoose models for listings, reviews, users
public/               # Static assets (CSS, JS, images)
routes/               # Express route definitions
utils/                # Utility classes and functions
views/                # EJS templates (layouts, partials, pages)
```

## Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd majorProject1
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up environment variables:**
   - Create a `.env` file in the root directory.
   - Add your MongoDB URI, session secret, and Cloudinary credentials:
     ```env
     MONGO_URI=your_mongodb_uri
     SESSION_SECRET=your_secret
     CLOUDINARY_CLOUD_NAME=your_cloud_name
     CLOUDINARY_KEY=your_key
     CLOUDINARY_SECRET=your_secret
     ```
4. **Seed the database (optional):**
   ```bash
   node init/index.js
   ```
5. **Start the application:**
   ```bash
   npm start
   ```
   The app will run on `http://localhost:3000` by default.

## Dependencies
- express
- mongoose
- ejs
- joi
- dotenv
- cloudinary
- multer
- connect-flash
- express-session
- passport
- passport-local

## Folder Details
- **controllers/**: Business logic for routes
- **models/**: Mongoose schemas
- **routes/**: Express routers
- **public/**: Static files (CSS, JS, images)
- **views/**: EJS templates
- **utils/**: Error handling and async wrappers

## License
MIT
