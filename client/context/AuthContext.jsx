import { createContext, useEffect, useState } from "react";
import axios from 'axios'
// Axios default header allows us to globally attach headers, such as authentication tokens, to all outgoing HTTP requests. In my project, I used axios.defaults.headers.common to attach the JWT token after login so that protected routes can be accessed without manually adding the token to every request.
import toast from "react-hot-toast";
import { connect, io } from "socket.io-client";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    //if any token available in the local storage then it will get stored in the token state
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null)
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    //check if user is authenticated and if so , set the user data and connect the socket
    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/user/check");
            if (data.success) {
                setAuthUser(data.user);
                connectSocket(data.user);
            }
        }
        catch (error) {
            toast.error(error.message)
        }
    }

    //login fuction to handle user authenctication and socket connection
const login = async (state, credentials) => {
  try {
    const url =
      state === "signup"
        ? "/api/user/signup"
        : "/api/user/login";

    const { data } = await axios.post(url, credentials);

    if (data.success) {
      setAuthUser(data.userData);
      connectSocket(data.userData);
      axios.defaults.headers.common["token"] = data.token;
      setToken(data.token);
      localStorage.setItem("token", data.token);
      toast.success(data.message);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};

    //logout function to handle user logout and socket disconnection
    const logout = async() =>{
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);
        axios.defaults.headers.common["token"] = null;
        toast.success("Logged out successfully")
        socket.disconnect();
    }

    //update profile function to handle user profile updates

    const updateProfile = async(body)=>{
        try {
            const {data} = await axios.put("/api/user/update-profile", body);
            if(data.success){
                setAuthUser(data.user);
                toast.success("Profile updated successfully")
            }
        } catch (error) {
            toast.error(error.message);
        }
    }


    //connect socket function to handle socket connection and online users updates
    const connectSocket = (userData) => {
        if (!userData || socket?.connected) return;

        const newSocket = io(backendUrl, {
            query: {
                userId: userData._id,
            }
        });
        newSocket.connect();
        setSocket(newSocket);

        newSocket.on("getOnlineUsers", (userIds) => {
            setOnlineUsers(userIds);
        })
    }

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;
        }
        checkAuth();
    }, [])

    const value = {
        axios,
        authUser,
        onlineUsers,
        socket,
        login,
        logout,
        updateProfile
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}