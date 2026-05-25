import {useEffect,useState} from "react";
import {getStockData} from "../services/stockService";

const LiveStockCard = ({symbol})=>{

    const [stock,setStock]=useState(null);

    const [loading,setLoading]=useState(false);

    useEffect(()=>{

        fetchStock();

    },[symbol]);

    const fetchStock = async()=>{

        try{

            setLoading(true);

            const data = await getStockData(`${symbol}.NS`);

            setStock(data);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    if(loading){

        return(

            <div className="bg-zinc-900 p-6 rounded-3xl text-white">

                Loading stock...

            </div>

        );

    }

    if(!stock){

        return null;

    }

    return(

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">

            <div className="flex justify-between items-center">

                <div>

                    <h2 className="text-white text-2xl font-bold">

                        {stock.shortName}

                    </h2>

                    <p className="text-zinc-400 mt-2">

                        {stock.symbol}

                    </p>

                </div>

                <div className="text-right">

                    <p className="text-3xl text-green-400 font-bold">

                        ₹ {stock.regularMarketPrice}

                    </p>

                    <p className="text-zinc-400 mt-2">

                        {stock.regularMarketChangePercent?.toFixed(2)}%

                    </p>

                </div>

            </div>

        </div>

    );

};

export default LiveStockCard;