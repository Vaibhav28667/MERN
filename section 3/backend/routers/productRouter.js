const express = require('express');

const Model = require('../models/productmodel')

const router = express.Router();

router.post('/add',(req,res) => {
    // res.send("Hello from User's Add Route");
    console.log(req.body);

    new Model(req.body).save()
            .then((result) => {
                res.status(200).json(result);
            }).catch((err) => {
                res.status(500).json(err);
            })
    
    
});

router.get('/getall', (req, res) => {
    Model.find()
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
        });

});

router.get('/getbyid/:id', (req, res) => {
    Model.findById(req.params.id)
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
        });


})

router.get('/getbystock/:stock', (req, res) => {
    Model.find({ stock: req.params.stock })
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
            console.log(err);

        });


})

router.delete('/delete/:id', (req, res) => {
    Model.findByIdAndDelete(req.params.id)
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
            console.log(err);

        });


})

router.put('/update/:id', (req, res) => {
    Model.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
            console.log(err);

        });


})

router.get('/getbycategory/:category', (req, res) => {
    Model.find({ category: req.params.category })
        .then((result) => {
            res.status(200).json(result);
        }).catch((err) => {
            res.status(500).json(err);
            console.log(err);

        });


})


module.exports = router;