import React from 'react'
import { useState } from 'react'



const StockSearch = ({onSearch}) => {

    const [symbol,setSymbol] = useState("")

    const handleSearch = ()=>{
        if(!symbol.trim()) return ;
        onSearch(symbol.toUpperCase());
        setSymbol("")
    }

  return (
    <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
        <h2 className="text-white text-xl font-bold mb-4">Search Stock</h2>

        <div className="flex gap-3">
            <input type='text' value={symbol} onChange={(e)=>setSymbol(e.target.value)}
            placeholder='Enter stock symbol'
            className='flex-1 bg-zinc-800 text-white px-4 py-3 rounded-xl outline-none' />

            <button onClick={handleSearch} className='bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-white font-semibold transition-all'>Search</button>
            
        </div>
    </div>
  )
}

export default StockSearch