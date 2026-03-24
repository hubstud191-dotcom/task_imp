import Order from "../models/order.model.js";
import OrderSummary from "../models/orderSummary.model.js";

export const getOrders = async(req,res)=>{
    try{
        const orders = await Order.find();
        res.status(200).json(orders);
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export const getOrderSummary = async(req,res)=>{
    try{
        const orderSummary = await OrderSummary.find();
        res.status(200).json(orderSummary);
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}


export const addOrder = async(req,res)=>{
    try{
        const order = await Order.create(req.body);
        res.status(201).json(order);
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export const addOrderSummary = async(req,res)=>{
    try{
        const orderSummary = await OrderSummary.create(req.body);
        res.status(201).json(orderSummary);
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

