import { onAuthStateChanged } from '@firebase/auth';
import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase/auth';

// 1. create context
export const AuthContext = createContext();

// 2. define provider for context
export const UserContext = ({children}) => {
    const [session, setSession] = useState(null);
    useEffect(() => {
        const subscribe = onAuthStateChanged(auth, (currentUser) => {
            setSession(currentUser);
        });

        return () => subscribe();
    }, [])

  return (
    <AuthContext.Provider value={{ session }}>
        {children}
    </AuthContext.Provider>
  )
}
