# Major Project 1

A full-stack web application for managing property listings and reviews. Built with Node.js, Express, MongoDB, and EJS templating.

## Features
- User authentication (signup, login, logout)
- Create, edit, and delete property listings
- Add and manage reviews for listings
- Cloud image upload support
- Interactive map integration
- Flash messages for user feedback
- Error handling and custom error pages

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
