const express = require('express');
const booksPath = require('./routes/books');
const authorsPath = require('./routes/authors');

const app = express();

// Apply middleware to parse JSON request bodies
app.use(express.json());

app.use("/api/books",booksPath);
app.use("/api/authors",authorsPath);



const PORT   = 5000;

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}!`);
}); 