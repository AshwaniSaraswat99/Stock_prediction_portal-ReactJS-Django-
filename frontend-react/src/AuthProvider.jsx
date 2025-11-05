import React from 'react'
import { Children } from 'react'
import { useContext,createContext, useState } from 'react'

const AuthContext= createContext()
const AuthProvider = ({children}) => {
    const [isloggedin, Setloggedin]=useState(
        !!localStorage.getItem('accessToken')
    )

  return (
    <>
        <AuthContext.Provider value={{isloggedin, Setloggedin}}>
            {children}
        </AuthContext.Provider>
    </>
  )
}

export default AuthProvider
export {AuthContext}