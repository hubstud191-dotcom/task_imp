import mongoose from "mongoose";

const orderSummarySchema = new mongoose.Schema({
    Allorders:{
        type:Array,
        required:true
    },
    totalAmount:{
        type:Number,
        required:true
    },
    totalQuantity:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    }
})