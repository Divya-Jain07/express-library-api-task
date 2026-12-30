// Tasks 2, 3 and 4: write your code here
import express from "express";
import books from "../data/books.js"
const router= express.Router();

router.get("/",(req,res)=>
{
    const {author}= req.query;

    if(author)
    {
        const filteredBooks= books.filter((b)=> b.author.toLowerCase().includes(author.toLowerCase()));
        res.json(filteredBooks);
    }
    else
        res.json(books);
})


router.get("/:id",(req,res)=>
{
    const id=parseInt(req.params.id);
    const book= books.find((b)=>b.id===id);

    if(!book)
    {
        res.status(404).json({message:"Book not found"});
    }
    else{
        res.json({Message: "Book found!", book});
    }
})



export default router;