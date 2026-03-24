import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    CustomerName:{
        type:String,
        required:true
    },
    CustomerEmail:{
        type:String,
        required:true
    },
    CustomerPhoneNo:{
        type:String,
        required:true
    },
    CustomerAddress:{
        type:String,
        required:true
    },
    CustomerCity:{
        type:String,
        required:true
    },
    CustomerState:{
        type:String,
        required:true
    },
    CustomerPincode:{
        type:String,
        required:true
    },
    OrderDate:{
        type:Date,
        default:Date.now
    },
    OrderAmount:{
        type:Number,
        required:true
    },
    OrderStatus:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    }
},{timestamps:true});

export default mongoose.model("Order",orderSchema);