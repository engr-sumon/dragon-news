import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "./firebase.config";


export const AuthContext = createContext(null);



const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError]=useState('');
  const [loading, setLoading]=useState(true)

  // Register user
  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password)
   
  };

  // login user


  const logIn=(email, password)=>{
    setLoading(true)
  return  signInWithEmailAndPassword(auth, email, password)
  }


// Logout user
  const logOut=()=>{
    setLoading(true)
    return signOut(auth)
  }

  useEffect(()=>{
  
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
      setUser(currentUser)

      setLoading(false)
    });
    return()=>{unsubscribe()}

  },[])

  const authData = {
    user,
    setUser,
    createUser,
    logOut,
    logIn,
    loading,
    setLoading
  };

  return (
    <AuthContext value={authData}>
      {children}
    </AuthContext>
  );
};

export default AuthProvider;