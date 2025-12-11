import React from 'react'
import Form from '../components/Form'

const Login = () => {
    const login = true
  return (
   <>
     <div className="w-full h-screen flex justify-center items-center bg-black">
       <Form login = {login}/>

     </div>
   </>
  )
}

export default Login