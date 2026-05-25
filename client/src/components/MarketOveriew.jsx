import React from 'react'

const MarketOverView = () => {
  return (
    <div className='grid grid-cols-3 gap-4'>
        <div className="bg-zinc-900 p-5 rounded-2xl">
            <h3 className="text-zinc-400">NIFITY 50</h3>
            <p className="text-2xl text-green-400 font bold">24,850</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
            <h3 className="text-zinc-400">BANK NIFITY</h3>
            <p className="text-2xl text-green-400 font-bold">53,100</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
            <h3 className='text-zinc-400'>SENSEX</h3>
            <p className="text-2xl text-green-400 font-bold">81,250</p>
        </div>

    </div>
    
  )
}

export default MarketOverView