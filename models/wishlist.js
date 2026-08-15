const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const wishlistSchema = Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    products:[
           {
            type:Schema.Types.ObjectId,
            ref:"Listing",
        }
    ]
});

const Wishlist = mongoose.model("Wishlist",wishlistSchema);
module.exports = Wishlist;