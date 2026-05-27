import {createContext, useContext, useMemo, useState} from 'react';

import {clearSession, getSession, getUserStatus, loginUser, registerUser, setSession} from './authStorage';

const AuthContext=createContext(null);

export function AuthProvider({children}){
  const [user, setUser]=useState(() => getSession());

  const userStatus=getUserStatus(user);

  const value=useMemo(() => ({
    user,
    userStatus,
    isGuest: userStatus==='guest',
    isAdmin: userStatus==='admin',
    isRegular: userStatus==='regular',
    login(email, password){
      const authenticated=loginUser(email, password)
      const session=setSession(authenticated)
      setUser(session)
      return session
    },
    register(formData){
      const created=registerUser(formData)
      const session=setSession(created)
      setUser(session)
      return session
    },
    logout(){
      clearSession()
      setUser(null)
    },
  }), [user, userStatus])

  return(
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  const context=useContext(AuthContext)
  if (!context){
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
