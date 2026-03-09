const express = require('express');
const app = express();
const PORT = 3000;

let books = [{
    "id": "1",
    "title": "To Kill a Mockingbird",
    "details": [
        {
            "id": "1",
            "author": "Harper Lee",
            "genre": "Fiction",
            "publicationYear": 1960
        }
    ]
}
]

//Book


app.use(express.json());
// Your routes here

app.get('/whoami', (req, res)=>{
    res.json({studentNumber : "2688904"})
});

app.get('/books', (req, res)=>{
    res.json(books);   
});

app.get('/books/:id', (req, res)=>{
    const bookId = req.params.id;
    const book = books.find(b => b.id===bookId);
    if(book){
        res.status(200).json(book);
    }
    else{
        res.status(404).json({
            error : "Book not found",
        });
    }

});

app.post('/books', (req, res)=>{
    const newBook = req.body;
    if(newBook){
        books.push(newBook);
        res.status(201).json(newBook); 
    }
    else{
        res.status(400).json({
            error : "Missing required fields",
        });
    }
});

app.put('/books/:id', (req, res)=>{
    const bookId = req.params.id;
    const book = books.find(b => b.id===bookId);


    if(!book){
        return res.status(404).json({ error: "Book not found" });
    }

    const { title } = req.body;

    if(title){
        book.title = title;
    }

    res.status(200).json(book);
});

app.delete('/books/:id', (req, res)=>{
    const bookId = req.params.id;
    const index = books.findIndex(b => b.id === bookId);

    if(index === -1){
        return res.status(404).json({ error: "Book not found" });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json(deletedBook);       

});

app.post('/books/:id/details', (req, res)=>{
    const bookId = req.params.id;
    const book = books.find(b => b.id === bookId);

    if(!book){
        return res.status(404).json({ error: "Book not found" });
    }

    const { id, author, genre, publicationYear } = req.body;

    if(!id || !author){
        return res.status(400).json({ error: "Missing required fields" });
    }

    const newDetail = {
        id,
        author,
        genre,
        publicationYear
    };

    book.details.push(newDetail);

    res.status(201).json(newDetail);

});

app.delete('/books/:id/details/:detailId', (req, res)=>{
    const bookId = req.params.id;
    const detailId = req.params.detailId;

    const book = books.find(b => b.id === bookId);

    if(!book){
        return res.status(404).json({ error: "Book not found" });
    }

    const index = book.details.findIndex(d => d.id === detailId);

    if(index === -1){
        return res.status(404).json({ error: "Detail not found" });
    }

    const deletedDetail = book.details.splice(index, 1);

    res.status(200).json(deletedDetail);       

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});