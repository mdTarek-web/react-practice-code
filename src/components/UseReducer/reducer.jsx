export const reducer = (state, action) =>{
   
    if(action.type == "ADD"){
         const allBooks = [...state.books,action.payload]
         return {
            ...state,
            books: allBooks,
            isModalOpan: true,
            modalText: "book is added"
         }
    }
    if(action.type == "REMOVE"){
        const filteredBooks = [...state.books].filter((book) => book.id != action.payload);
        return {
            ...state,
            books:filteredBooks,
            isModalOpan: true,
            modalText: "book is removed",
        };
    }
    return state;
}

//53