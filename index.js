const express = require('express');
const app = express()
const cors = require("cors");
const port = process.env.PORT || 8000;

//middleware

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send("Hello World!")
})

const users = [
    {id:1, name: "pervez", email: "pervez@gmail.com"},
    {id:2, name: "Kabir", email: "kabir@gmail.com"},
    {id:3, name: "Sohag", email: "sohag@gmail.com"}
]

app.get('/users', (req, res) => {
    res.send(users)
})

app.post("/users", (req, res) => {
    console.log("data in the request: ", req.body);


    const newUser = req.body
    newUser.id = users.length + 1;
    users.push(newUser);

    res.send({success: true, data: newUser, message : "Post method is working"})
})

app.get("/about", (req, res) => {
    res.send("This is about page!");
})
app.get("/products", (req, res) => {
    res.send("This is projects page!");
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
})