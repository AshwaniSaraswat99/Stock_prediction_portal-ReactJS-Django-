import React from 'react'
import Header from './header'
import Footer from './footer'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

const Register = () => {
    const[username, SetName]= useState('')
    const[email, SetEmail]=useState('')
    const[password, SetPassword]=useState('')
    const [confirmPass, setConfirmPass] = useState('')
    const [errors, SetErrors]= useState({})
    const [loading , SetLoading]= useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        SetLoading(true)
    if (password != confirmPass){
        SetErrors({general: 'password and confirm pass dont match'})
        return
    }
    SetErrors('')
    const UserData = {
        username, email, password
    }

    try{
        const response = await axios.post('http://127.0.0.1:8000/api/v1/register/', UserData)
        console.log(UserData, response.data)
    }catch(error){
        SetErrors(error.response.data)
        console.error('registration failed', error.response.data)
    }finally{
        SetLoading(false)
    }
    SetName('')
    SetEmail('')
    SetPassword('')
    setConfirmPass('')
}
  return (
      <>
      <Header />
      <div className='text-light p-5'>
            <div className='container'>
            <div className="row justify-content-center">
            <div className="col-md-6 bg-light-dark p-5 rounded">
                <h3 className='text-center'>Create an account</h3>
            <form action="" onSubmit={handleSubmit}>
            <p>Full name:</p>
            <input type="text" placeholder='username' value={username} onChange={(e) => SetName(e.target.value)} />
             <small>{errors.username && <div className='text-danger'>{errors.username}</div>}</small>
            <p>email:</p>
             
            <input type="email" placeholder='username' value={email} onChange={(e) => SetEmail(e.target.value)} />
            <small>{ errors.email && <div className='text-danger'>{ errors.email}</div>}</small>

        <p>Password</p>
             
            <input type="password" placeholder='username' value={password} onChange={(e) => SetPassword(e.target.value)} />
             
        <p>confirm password:</p>
             
        <input type="password" placeholder='username' value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} />
        <small>{errors.general && <div className='text-danger'>{errors.general}</div>}</small>


        <br />
        <p>already have a account!<Link to="/login" >login here</Link></p>
        {loading ?(
            <button className='btn btn-info' type='submit' disabled>Pleasewait...</button>
        ): (
            <button className='btn btn-info' type='submit'>Submit</button>
        )}
        </form>
    </div>
        </div>
    </div></div>
        <Footer />

    </>
  )
}

export default Register