import React from 'react'
import {
  LayoutDashboard,
  LineChart,
  Wallet,
  Bell,
  Settings
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className='w-64 bg-zinc-900 border-r border-zinc-800 min-h-screen p-4'>
        <h2 className="text-zinc-400 uppercase text-sm mb-6">Navigation</h2>

        <div className="space-y-4">
            <div className="flex items-center gap-3 text-white hover:text-blue-400 cursor-pointer">
                <LayoutDashboard size={20}/>
                <span>Dashboard</span>
            </div>

            <div className="flex items-center gap-3 text-white hover:text-blue-400 cursor-pointer">
                <LineChart size={20}/>
                <span>Portfolio</span>
            </div>

            <div className="flex items-center gap-3 text-white hover:text-blue-400 cursor-pointer">
                <Bell size ={20}/>
                <span>Alerts</span>
            </div>

            <div className='flex items-center gap-3 text-white hover:text-blue-400 cursor-pointer'>
                <Settings size ={20}/>
                <span>Settings</span>
            </div>
        </div>
        
    </div>
  )
}

export default Sidebar