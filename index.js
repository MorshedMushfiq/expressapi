const express = require('express');
const app = express();
const cors = require('cors');
const router = require('./routes/api');
app.use(cors());

// cors option 
const corsOptions = {
    origin: 'http://localhost:5000', // Replace with your frontend URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowHeaders: 'Content-Type, Authorization',
};

app.use(cors(corsOptions));

app.use('/api', router)

app.use(express.static("public"))



app.listen(9000, ()=> {
    console.log("Server is running on port 9000");
})

