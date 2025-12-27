const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main(){
    await mongoose.connect("mongodb://localhost:27017/Luxora");
}

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch(() => {
        console.log(err);
    }); 

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map(listing => {
        return { ...listing, owner: '694b92a95087a96083cc43cd' };
    });
    await Listing.insertMany(initData.data);
} 

initDB();
