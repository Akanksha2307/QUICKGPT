/* eslint-disable no-unused-vars */
import { useContext, createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats, dummyUserData } from "../assets/assets";

const AppContext=createContext()

export const AppContextProvider = ({ children })=>{
    const navigate = useNavigate()
    const [user,setUser]= useState(null);
    const [chats,setChats]=useState([]);
    const [selectedChat, setSelectedChat] =useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme')|| 'light');

    const fetchUser = async()=>{
        setUser(dummyUserData)
    }

    const fetchUsersChats = async()=>{
        setChats(dummyChats)
        setSelectedChat(dummyChats[0])
    }

    useEffect(()=>{
        if(theme==='dark'){
            document.documentElement.classList.add('dark');

        }else{
             document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme',theme)
    },[theme])

    useEffect(()=>{
if(user){
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsersChats()
}else{
    setChats([])
    setSelectedChat(null)
}
    },[user])

    useEffect(()=>{
         // eslint-disable-next-line react-hooks/set-state-in-effect
         fetchUser()
    },[])

    const value={
        navigate,user,setUser,fetchUser,chats,setChats,
        setSelectedChat,selectedChat,theme,setTheme
    }
return (
    <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
)
}
// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext =() => useContext(AppContext)