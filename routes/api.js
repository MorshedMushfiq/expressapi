const express = require('express');
const router = express.Router();

router.get('/', (req, res)=> {
    res.send('API Is learning.');
})

router.get('/status', (req, res)=> {
    res.send('api is running on status')
})
 

router.get("/getImg", (req, res)=> {
    res.sendFile("man.jpg", {root: "public/images"});
})

router.get('/getImg2', (req, res)=> {
    res.sendFile("men2.jpg", {root: 'public/images'});
})



module.exports = router;