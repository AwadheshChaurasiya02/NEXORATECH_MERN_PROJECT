const mongoose=require("mongoose");
const Cart = require("./cart");
const Wishlist = require("./wishlist");
const Review = require("./review");
const Schema=mongoose.Schema;

const listingSchema = Schema({
    title:{
        type:String,
        required:true,
        
    },
    description:{
        type:String,
        required:true,
    },
    image:{
        url:String,
        filename:String,
    },
    actualPrice:{
        type:Number,
        required:true,
        min:2,
    },
    discountPrice:{
        type:Number,
        required:true,
        min:1,
    },
    totalItems:{
        type:Number,
        required:true,
        min:1,
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    category:{
        type:String,
        enum:["Mobile","Laptop","TV","Headphone","Speaker","Watch"]
    }
});


////////// listing  post middleware  //////////


listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Cart.updateMany(
            { "items.product": listing._id },
            {
                $pull: {
                    items: {
                        product: listing._id
                    }
                }
            }
        );
    


    await Wishlist.updateMany(
        {"products":listing._id},
        {
            $pull:{
                products:listing._id
            }
        }
    )


}


listingSchema.post("findOneAndDelete",async(listing) => {
    if(listing){
      await Review.deleteMany({_id:{$in:listing.reviews}});
    }
});


});

const Listing = mongoose.model("Listing",listingSchema);

module.exports=Listing;
