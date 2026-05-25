import React from 'react'

const TopStocks = () => {
  return (
    <div className='bg-zinc-900 p-5 rounded-2xl'>

        <h2 className="text-white text-xl font-bold mb-4">Top 3 AI picks</h2>
        <div className="space-y-4">
            <div className="bg-zinc-800 p-4 rounded-xl">
                <h3 className='text-white font-bold'>HDFC bank</h3>

                <p className="text-gree-400">confidence:90%</p>

                <p className='text-zinc-400 mt-2'>
                    RSI breakout + strong volume +banking momentum
                </p>
            </div>

        </div>
    </div>
  )
}

export default TopStocks