require("dotenv").config()

const express = require("express")
const axios = require("axios")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.post("/pay", async (req, res) => {

try {

const response = await axios.post(
"https://api.lenco.co/v1/checkout/sessions",
{
amount: req.body.amount,
currency: "ZMW"
},
{
headers:{
Authorization:`Bearer ${process.env.LENCO_SECRET}`
}
}
)

res.json(response.data)

} catch(error){

console.log(error)

res.status(500).send("Payment error")

}

})

app.listen(3000, () => {

console.log("Server running on port 3000")

})