import React from 'react'

const Navbar = () => {
  return (
    <div className='h-16 bg-zinc-900 border-b border-zinc-800 flext items-center justify-between px-6'>
        <h1 className="text-2xl font-bold text-white">
            StockAssist AI
        </h1>

        <div className="flex items-center gap-4">
            <input type="text"
            placeholder='search Stock.. ' 
            className = "bg-zinc-800 text-white px-4 py-2 rounded-lg outline-none"
            />
          
          <div className='w-10 h-10 rounded-full bg-blue-500'></div>
            
        </div>

    </div>
  )
}

export default Navbar