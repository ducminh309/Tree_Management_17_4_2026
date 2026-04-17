const express = require('express');
const router = express.Router();
const Tree = require('../models/Tree');

// SHOW ALL
router.get('/', async (req, res) => {
    const trees = await Tree.find();
    res.render('client/home', { trees });
});

// ADD
router.post('/add', async (req, res) => {
    const { treename, description, image } = req.body;

    if (!treename || !description) {
        return res.send("Missing required fields");
    }

    // xử lý ảnh
    let finalImage = '/images/image.png';

    if (image && image.startsWith('http')) {
        finalImage = image;
    }

    await Tree.create({ 
        treename, 
        description, 
        image: finalImage
    });

    res.redirect('/');
});

// RESET
router.get('/reset', async (req, res) => {
    await Tree.deleteMany({});
    res.redirect('/');
});

module.exports = router;