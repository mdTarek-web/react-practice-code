import React, { useState } from 'react'
import Component2 from './Component2'

import { UserContext } from './UserContext';

const Component1 = () => {
    const [user, setUser] = useState({id: 101, name: "Md Tarek Rahman"});
    const [text, setText] = useState("hello I am text");
  return (
    <UserContext.Provider value={{user, text}}>
        <Component2 />
    </UserContext.Provider>
  )
}

export default Component1

//global state
//Component1 -> Component2 -> Component3 -> Component4

//55