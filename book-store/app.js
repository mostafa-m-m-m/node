const express = require('express');
const booksPath = require('./routes/books');
const authorsPath = require('./routes/authors');
const authPath = require('./routes/auth');
const usersPath = require('./routes/users');
const mongoose = require('mongoose');
const logger = require('./middlewares/logger');
const { notFound, errorHandler } = require('./middlewares/errors');
const dotenv = require('dotenv');
dotenv.config(); // Load environment variables from .env file
//Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

const app = express();

app.use(express.json());
app.use(logger);



app.use("/api/books", booksPath);
app.use("/api/authors", authorsPath);
app.use("/api/auth", authPath)
app.use("/api/users", usersPath)
// handel error 404  
app.use(notFound);


//Error Handling Middleware
app.use(errorHandler)

// Error Handling Middleware for JSON Syntax Errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: "Invalid JSON payload: " + err.message });
  }
  next(err);
});

// // Custom 404 Handler for Unhandled Routes
// app.use((req, res) => {
//   console.log(`Unhandled Request: ${req.method} ${req.url}`);
//   res.status(404).json({ message: `Cannot ${req.method} ${req.url}` });
// });

// // General Error Handler
// app.use((err, req, res, next) => {
//   if (err.name === "ValidationError" || err.name === "CastError") {
//     return res.status(400).json({ message: "Data Validation Error", error: err.message });
//   }
//   console.error("Internal Server Error:", err);
//   res.status(500).json({ message: "Internal server error", error: err.message });
// });



const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}!`);
}); 