import React from 'react'
import Header from './header'
import Footer from './footer'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <>
        <Header />
        <div className='container text-light'>
            <div className="row justify-content-center">
                <div className="col-md-6 bg-light-dark p-5 rounded">
                    <h3>Username or Email<input type='text' placeholder='username or email' /></h3><br />
                    <h3>Password <input type='password' /></h3> <br />
                <p>don't hava an account please<Link to='register'>Register Here</Link></p>
                <p>forgot password</p>
            <button type='submit'>Submit</button>
            </div>
            </div>
            </div>
        <Footer />
    </>
  )
}

export default Login