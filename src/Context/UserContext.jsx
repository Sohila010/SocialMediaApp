import { createContext, useState } from "react";
import { set } from "zod";

export let UserContext = createContext();

export default function UserContextProvider(props) {

    
    const [isLogin, setisLogin] = useState(localStorage.getItem("userToken"));

    return <UserContext.Provider value={{isLogin,setisLogin}}>
        {props.children}
    </UserContext.Provider>
}