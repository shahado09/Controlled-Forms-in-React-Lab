import { useState } from 'react'

function Bookshelf(){

const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);

const [newBook , setNewBook]=useState({title:'',author:'',});
const [allBooks,setAllBooks]=useState(books);


function handleInputChange(event){
    const name= event.target.name;
    const value=event.target.value;

    setNewBook({...newBook, [name]: value,})
}

function handleSubmit(event){
    event.preventDefault()
    setAllBooks([...books,allBooks,]);
    setNewBook({title:'',author:''})
}

return(
    <div className="bookshelfDiv">
  <div className="formDiv">
    <h3>Add a Book</h3>
    <form onSubmit={handleSubmit}>

        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={newBook.title} type="text" onChange={handleInputChange}/>

        <label htmlFor="author">Author</label>
        <input id="author" name="author" value={newBook.author} type="text"onChange={handleInputChange} />

        
        <button type="submit">Add Book</button>
    </form>
  </div>

<div className="bookCardsDiv">
  <h2>my books</h2>

  {allBooks.map((oneBook) => (
    <div key={oneBook.title}>
      title: {oneBook.title}
      author: {oneBook.author}
    </div>
  ))}
</div>
</div>

)


}

export default Bookshelf