import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const submitHandler = (e)=>{
         e.preventDefault()
         handleLogin(email,password)
        //  console.log('Submit email',email);
        //  console.log('Submit password',password);
         setEmail('');
         setPassword('')
         
    }
  return (
    <div className='flex h-screen w-screen justify-center items-center'>
              <div className='border-2 rounded-2xl border-emerald-950'>
                <form 
                onSubmit={(e)=>{
                    submitHandler(e)
                }}
                 className='flex  flex-col p-20 gap-3'>
                    <h1 className='text-center text-2xl'>EMS</h1>
                    <input
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value)
                    }}
                     required
                     className='px-5 py-3 outline-none text-lg border-2 rounded-full' type="email" placeholder='Enter your email' />
                    <input 
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}
                    required 
                    className='px-5 py-3 outline-none text-lg border-2 rounded-full' type="password" placeholder='Enter your password' />
                    <button className='bg-emerald-600 cursor-pointer outline-none rounded-full py-3 px-5 text-xl'>Login</button>
                </form>
              </div>
    </div>
  )
}

export default Login