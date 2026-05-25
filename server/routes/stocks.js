import express from "express";
import yahooFinance from "yahoo-finance2";

const router = express.Router();

const yf = new yahooFinance();

router.get("/:symbol", async (req,res)=>{

    try{

        const {symbol}=req.params;

        const result = await yf.quote(symbol);

        res.json(result);

    }catch(error){

        console.log("FULL ERROR:");

        console.log(error);

        res.status(500).json({
            message:"error fetching stock data"
        });

    }

});

export default router;