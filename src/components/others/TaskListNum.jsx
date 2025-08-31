import React from 'react'

const TaskListNum = () => {
  return (
    <div className='flex screen justify-between gap-5 mt-10'>
        <div className='h-40 mt-10 w-[45%] bg-red-600 rounded-xl  py-6 px-9'>
            <h1 className='text-2xl font-body font-semibold '>0</h1>
            <h2 className='text-xl font-body font-semibold  '>New Task</h2>
        </div>
         <div className='h-40 mt-10 w-[45%] bg-blue-600 rounded-xl py-6 px-9'>
            <h1 className='text-2xl font-body font-semibold'>0</h1>
            <h2 className='text-xl font-body font-semibold '>New Task</h2>
        </div>
         <div className='h-40 mt-10 w-[45%] bg-green-600 rounded-xl py-6 px-9'>
            <h1 className='text-2xl font-body font-semibold'>0</h1>
            <h2 className='text-xl font-body font-semibold'>New Task</h2>
        </div>
         <div className='h-40 mt-10 w-[45%] bg-yellow-600 rounded-xl py-6 px-9'>
            <h1 className='text-2xl font-body font-semibold'>0</h1>
            <h2 className='text-xl font-body font-semibold'>New Task</h2>
        </div>
    </div>
  )
}

export default TaskListNum