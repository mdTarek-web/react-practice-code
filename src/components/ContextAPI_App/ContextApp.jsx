import React from 'react'

import Users from './Users';

import NewUser from './NewUser';
import UsersProvider from './context/UsersContext';


 function ContextAPP() {

  return (
   <UsersProvider>
        <div>
        <NewUser/>
        <Users/>
    </div>
   </UsersProvider>
  );
};
export default ContextAPP;

// CRD - create ,Read, Delete User
// useContext()
// createContext()

// ContextAPP -> Users -> User
// ContextAPP-> NewUser

// 1. create context
// 2. provide the context
// 3. use the context

//56
//57