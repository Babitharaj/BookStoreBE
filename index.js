//import express from express - es moduling
//const express = require('express')-common js moduling

require('dotenv').config()

const express = require('express');
const cors = require('cors')

//import router from routes.js
const router = require('./routes')

require('./dbConfig')

const server = new express();

server.use(cors())
server.use(express.json())
server.use('/uploads',express.static("./uploads"))
server.use(router)


const port = 3000 || process.env.PORT;
server.listen(port,()=>{
    console.log(`Server is listening to ${port}`)
})