const path = require('path')
const express = require('express')
const app = express()

const mainRouter = require('../framework/mainRoutes')

app.use(mainRouter)

const port = process.env.PORT || 3000
app.listen(port)
console.log('Express server is running on port', port)