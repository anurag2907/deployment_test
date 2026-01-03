
require('dotenv').config()
const express = require('express');
const app = express();
const port = 8000

app.get('/', (req, res) => {
  res.send('<h1>Dream Big. Work Hard. Never Give Up.</h1>')
})

app.get('/anu', (req, res) => {
    res.send("how are u bro");
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
