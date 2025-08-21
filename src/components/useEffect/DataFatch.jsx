import React, { useEffect, useState } from 'react'

 const loadingMessage = <p>todos is loading</p> 

const DataFatch = () => {

    const [todos, setTodos] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() =>{
        setTimeout(()=>{
             fetch("https://jsonplaceholder.typicode.com/todos").then((res) => {
                if(!res.ok){
                    throw Error("faching is not successful");
                }else{
                    return res.json();
                }
         })
         .then((data) => {
            setTodos(data);
            setIsLoading(false);
            setError(null)
         })
         .catch((error)=>{
           setError(error.message);
           setIsLoading(false);
         })
        }, 2000);
    }, []);

    const todosElement = todos && todos.map((todo) => {
               return <p key={todo.id}>{todo.title}</p>
            });
   
  return (
    <div>
        <h1>Todos</h1>
        {error && <p>{error}</p>}
        {isLoading && loadingMessage}
        { todosElement }
    </div>
  );
};

export default DataFatch


// 40