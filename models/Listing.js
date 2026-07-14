const mongoose = require('mongoose')



// Schema

const listingSchema = new mongoose.Schema({
    streetAddress:{
        type: String,
        required: true
    },
    city:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    size:{
        type: Number,
        required: true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, {timestamps: true})



// model

const Listing = mongoose.model('Listing', listingSchema)

module.exports = Listing