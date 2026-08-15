const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const cartSchema = Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    items:[
      {
        product:{
            type:Schema.Types.ObjectId,
            ref:"Listing",
            required:true,
        },
        quantity:{
            type:Number,
            default:1,
            min:1,
        }
      }
    ]
});


const Cart=mongoose.model("Cart",cartSchema);
module.exports=Cart;