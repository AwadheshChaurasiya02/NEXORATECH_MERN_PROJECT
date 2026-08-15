const mongoose=require("mongoose");
const listing=require("../models/listings.js");
const { sampleListings } = require("./data.js");

const mongoUrl='mongodb://127.0.0.1:27017/nexora';

main()
.then(() =>{
    console.log("sucessful connected to db");
})
.catch((err) => {
    console.log(err);
});


async function main() {
  await mongoose.connect(mongoUrl);
}

const saveListing = async () => {
   await listing.deleteMany({});
   await listing.insertMany(sampleListings);
}

saveListing();