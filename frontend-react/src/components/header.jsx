import React from 'react'
import {useContext} from 'react'
import Button from './button'
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <>
        <nav className='navbar container pt-3 pb-3 align-items-start'>

            <Link className='navbar-brand text-light' to="/">Stock Prediction Portal</Link>
            <Button text='Login' class="btn-outline-info" url="/login" />
            <Button text='Register' class="btn-info" url="/register" />
    </nav>
    </>
  )
}

export default Header