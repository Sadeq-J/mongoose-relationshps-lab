const express = require('express')

const router = express.Router()

const Listing = require('../models/Listing')
const User = require('../models/User')

router.get('/listings', async(req, res)=>{
    const allListing = await Listing.find().populate('owner')
    res.render('listing/listings.ejs', {listings: allListing})
})

router.get('/listings/new', async(req, res)=>{
    const foundUser = await User.find()
    res.render('listing/create-listing.ejs', {user: foundUser})
})


router.post('/listings', async(req, res)=>{
    const createListing = await Listing.create(req.body)
    res.redirect('listings')
})

router.get('/listings/:id', async (req, res)=>{
    const foundListing = await Listing.findById(req.params.id).populate('owner')
    res.render('listing/listing-details.ejs', {listing: foundListing})
})

router.delete('/listings/:id', async(req, res)=>{
    await Listing.findByIdAndDelete(req.params.id)
    res.redirect('/listings')
})











module.exports = router