import React, { useState, useReducer } from 'react'
import { reducer } from './reducer';

const booksData = [
    {id: 1, name: "Pather Panchal"},
    {id: 2, name: "Padma Nadir Majhi"},
    {id: 3, name: "Srikanta"},
];

const Modal = ({modalText}) =>{
   return  <p>{modalText}</p>
}

const UseReducer = () => {
    // const [books, setBooks] = useState(booksData);
    // const [isModalOpan, setIsModalOpan ] = useState(false)
    // const [modalText, setModalText ] = useState("")
    const initialState = {
        books: booksData,
        isModalOpan: false,
        modalText:"",
    }

    const [booKState, dispatch] = useReducer(reducer, initialState)
    const [bookName, setBookName] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        const newBook = {id: new Date().getTime().toString(),name:bookName};
       dispatch({type: "ADD", payload: newBook});
       setBookName("");
        // setBooks((prevState) =>{
        //     const newBook = {id: new Date().getTime().toString(),name:bookName};
        //     return [...prevState,newBook];
        // });
        // setIsModalOpan(true);
        // setModalText("book is added");
    }
    const removeBook = (id) => {
        dispatch({type: "REMOVE", payload: id})
    };
  return (
    <div>
        <h3>Book List</h3>

        <form onSubmit={handleSubmit}>
           <input type="text" value={bookName} 
           onChange={(e) =>{setBookName(e.target.value);}}/>
           <button type='submit'>Add Book</button>
        </form>

        {booKState.isModalOpan && <Modal modalText={booKState.modalText}/>}

        {booKState.books.map((book) => {
            const {id, name} = book;
            return <li key={id}>
                {name}
                <button onClick={() => {removeBook(id)}}>Remove</button>
            </li>
        })}
    </div>
  )
}

export default UseReducer

// 53