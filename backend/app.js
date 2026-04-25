import express from 'express'

const app = express() ; 

app.listen(3000, (req ,res) => {
  console.log(`server is running on http://localhost:3000`) ;
  res.send("maa and mahadev");
})