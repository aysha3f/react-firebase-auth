import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';

const AuthProvider = ({children}) => {
   const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
const googleProvider = new GoogleAuthProvider();

       const createUser = (email, password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password)
    }
   
    const signInUser =(email, password) =>{
        setLoading(true);
      return signInWithEmailAndPassword(auth,
            email, password )
          
    }

    const signInwithGoogle = () =>{
       setLoading(true);
        return signInWithPopup(auth, googleProvider);

    }

    const signOutUser =()=>{
        setLoading(true);
  return signOut(auth);
  
    }
//  useEffect(() =>{}, [])
//  useEffect(() =>{
//     // step-1: observer set 
//     // step-2: set in a variable
//     // step-3: return and call the variable  so that you can clear the ref
//  }, [])
 
useEffect(() => {
  const unsubscribe = onAuthStateChanged  (auth, (currentUser) =>{
console.log('current user in auth state change',
    currentUser)
    setUser(currentUser);
    setLoading(false);
  })
  // clear the observet on unmount
  return () => {
    unsubscribe();
  }
}, [])

    const authInfo = {
        user,
        loading,
        createUser,
        signInUser,
        signInwithGoogle,
        signOutUser
    }
    return(
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    )
};
export default AuthProvider;