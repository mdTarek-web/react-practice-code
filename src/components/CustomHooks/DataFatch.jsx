import React, { useEffect, useState } from 'react'
import useFatch from './useFatch';

const DataFatch = () => {

     const {data, isLoading, error} = useFatch("https://jsonplaceholder.typicode.com/todos");

     const loadingMessage = <p>todos is loading</p> 
     const errorMessage = <p>{error}</p>

    const todosElement = data && data.map((todo) => {
               return <p key={todo.id}>{todo.title}</p>
            });
   
  return (
    <div>
        <h1>Todos</h1>
        {error && errorMessage}
        {isLoading && loadingMessage}
        { todosElement }
    </div>
  );
};

export default DataFatch

// 42


