const express = require('express')
const app = express.Router()

let usuario = [
    {
        id: 1,
        nome: "Nivaldo",
        email: "nivaldo@gmail.com.br"
    },
    {
        id: 2,
        nome: "Gabriel",
        email: "gabriel@gmail.com.br"
    }
]


app.get("/inicio", (req, res) => {
    res.send("Página inicial")
})

app.get("/usuario", (req, res) => {
    res.json(usuario)
})

app.get("/usuario/:id", (req, res) => {
    const id = req.params.id
    sonst
})

module.exports = app