import React, { useState } from 'react'
import User from './User'



const Users = () => {
    // const [userName, setUserName] = useState("Md Tarek Rahman");
    // const [userId, setUserId] = useState(101);

     const [user, setUser] = useState({
            id: 1236245,
            name: "Md Tarek Rahman",
        });

  return (
    <>
        {/* <User userName={userName} userId={userId}/> */}
        <User user={user}/>
    </>
  );
};

export default Users
//49