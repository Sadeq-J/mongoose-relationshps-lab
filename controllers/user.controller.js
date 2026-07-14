const express = require('express')

const router = express.Router()

const User = require('../models/User')

router.get('/user/new', (req, res)=>{
    res.render('create-user.ejs')
})

router.post('/user', async(req, res)=>{
    const createUser = await User.create(req.body)
    res.redirect('/user')
})














module.exports = router