import React from 'react'

const Header = () => {
  return (
    <div className='flex items-end justify-between '>
        <h1 className='text-2xl text-white font-semibold font-body'>Hello <br /> <span className='text-3xl font-semibold font-body'>Md Irfan✋</span></h1>
        <button className='text-l cursor-pointer font-display bg-emerald-900 py-2 px-5 rounded-small text-blue-50 hover:bg-red-800'>Logout</button>
    </div>
  )
}

export default Header