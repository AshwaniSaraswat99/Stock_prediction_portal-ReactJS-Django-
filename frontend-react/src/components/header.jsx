import React from 'react'
import {useContext} from 'react'
import Button from './button'
import { Link ,Navigate,useNavigate} from 'react-router-dom'
import { AuthContext } from '../AuthProvider'


const Header = () => {
  const{isloggedin, Setloggedin}=useContext(AuthContext)
  const navigate= useNavigate()

  const handlelogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    Setloggedin(false)
    navigate('/login')
  }

  return (
    <>
        <nav className='navbar container pt-3 pb-3 align-items-start'>
          <Link className='navbar-brand text-light' to="/">Stock Prediction Portal</Link>
        {isloggedin ?(
          <button className="btn-danger" onClick={handlelogout} >Logout</button>

        ): (
          <>
          <Button text='Login' className="btn-outline-info" url="/login" />
          <Button text='Register' className="btn-info" url="/register" />
          </>
        )}
    </nav>
    </>
  )
}

export default Header