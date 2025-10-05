import { createContext } from "react";
import { useState } from "react";

export const UserContext=createContext();

export function CartProvider({children}){
 const[cart,setCart]=useState([]);

 return(
    <UserContext.Provider value={{cart,setCart}}>
        {children}
    </UserContext.Provider>
 );
}