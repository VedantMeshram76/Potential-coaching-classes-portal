import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
    axios.defaults.withCredentials = true;

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(false);

    const getUserData = async () => {
        try {
           
            const { data } = await axios.get(`${backendUrl}/api/auth/check-auth`);
            if (data.success) {
                setUserData(data.user); 
                setIsLoggedin(true);
            }
        } catch (error) {
            setIsLoggedin(false);
            setUserData(false);
        }
    };

    useEffect(() => {
        getUserData();
    }, []);

    const value = {
        backendUrl,
        isLoggedin,
        setIsLoggedin,
        userData,
        setUserData,
        getUserData,
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};