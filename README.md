# Airbnb-Inspired Lodging Marketplace

A web application inspired by Airbnb that allows users to explore property listings, view detailed information about homes, manage their own hosted properties, and save or remove favourite homes.

Built using **Node.js, Express.js, MongoDB, and EJS**.

## Features

- Browse available homes and property listings.
- View individual property details.
- User authentication with signup and login.
- Add new home listings.
- Edit existing home details.
- Manage hosted properties.
- Add homes to favourites.
- Remove homes from favourites.
- Upload property images.
- Server-side rendering using EJS templates.
- Responsive user interface with CSS and Tailwind CSS.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Templating Engine:** EJS
- **Frontend:** HTML, CSS, Tailwind CSS
- **Authentication:** User authentication
- **Development Tools:** npm, Nodemon

## Project Structure

```text
Airbnb-Home-Type-Project/
├── controllers/
├── data/
├── models/
├── public/
├── routes/
├── uploads/
├── utils/
├── views/
├── app.js
├── nodemon.json
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd Airbnb-Home-Type-Project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MongoDB

Create a `.env` file in the project root and add your MongoDB connection string:

```env
DB_PATH=your_mongodb_connection_string
```

Make sure your MongoDB database and network access are configured correctly.

The application uses `dotenv` to load environment variables.

### 5. Run the application

```bash
npm start
```

Open your browser and visit:

[http://localhost:3004](http://localhost:3004)

## Environment Variables

| Variable | Description |
|---|---|
| `DB_PATH` | MongoDB connection string |

**Security:** Never commit your `.env` file, database password, or other secret credentials to GitHub.

## Future Improvements

- Property booking functionality.
- Search and filtering options.
- User reviews and ratings.
- Improved property management.
- Enhanced user profiles.

## Author

**Rajneesh Verma**

B.Tech Computer Science and Engineering Student

## License

This project is created for learning and educational purposes.
