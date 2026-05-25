import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import MarketOverview from "../components/MarketOveriew";
import TopStocks from "../components/TopStocks";
import AIActivityFeed from "../components/AIactivity";
import LiveStockCard from "../components/LiveStockCard";
import { useState } from "react";
import StockSearch from "../components/StockSearch";

const Dashboard = () => {
  
  const [selectedStock,setSelectedStock] = useState("RELIANCE")

  return (
    <div className="bg-black min-h-screen">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-6 space-y-6">

          <MarketOverview />

          <StockSearch onSearch={setSelectedStock}/>
          <LiveStockCard symbol={selectedStock}/>

          <div className="grid grid-cols-2 gap-6">
            <TopStocks />
            <AIActivityFeed />
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;