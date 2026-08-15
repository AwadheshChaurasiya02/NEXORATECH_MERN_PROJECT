const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = Schema({
    author:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    comment:{
        type:String
    },
    rating:{
        type:Number,
        min:1,
        max:5
    }
})


const Review = mongoose.model("Review",reviewSchema);
module.exports=Review;