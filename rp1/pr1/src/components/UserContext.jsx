import React from 'react'

function UserContext() {

  const userContext=React.createContext();


  return (
    <div>
      <UserContext.Provider value={"hello"}>
        
       </UserContext.Provider>
    </div>
  )
}

export default UserContext

