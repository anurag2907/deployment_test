
require('dotenv').config()
const express = require('express');
const app = express();
const port = 8000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/anu', (req, res) => {
    res.send("how are u bro");
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
