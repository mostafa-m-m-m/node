// core module
const http = require('http');


const books = [
    {
        id: 1,
        name: "Book 1",
    },
    {
        id: 2,
        name: "Book 2",
    },
    {
        id: 3,
        name: "Book 3",
    }               
]

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.write('<h1> welcome to home page</h1>');
        res.end();
    }
    if(req.url === "/api/books"){
        res.write(JSON.stringify(books));
        res.end();
    }
    });

 const PORT = 5000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

