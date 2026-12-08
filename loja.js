const express = require('express');
const app = express();
app.use(express.json());

let papelaria = [
    {id: 0, nome: "Caderno Azul", preco: 120},
    {id: 1, nome: "Caneta Preta", preco: 50},
    {id: 2, nome: "Lápis Tabuada", preco: 30},
]
let proximoId= 3;

app.get("/papelaria", (req, res) => {
  res.status(200).json(papelaria);  
});
 
app.get("/papelaria/:id", (req, res) => {
  let id = Number(req.params.id);  
  let posicao = -1; 
  for (let i = 0; i < papelaria.length; i++) {  
    if (papelaria[i].id === id) {      
      posicao = i;                  
      break;                      
    }
  }
  if (posicao !== -1) {            
    res.status(200).json(papelaria[posicao]);   
  } else {                       
    res.status(404).json({ mensagem: "Produto não encontrado" }); 
  }
});


app.post("/papelaria", (req, res) => {
    let addProduto = {
        id: proximoId,
        nome: req.body.nome,
        preco: req.body.preco,
    };

    if (addProduto.preco < 100){
        addProduto.promocao = true;
    } else {
        addProduto.promocao = false;
    }

    proximoId++;
    papelaria.push(addProduto);
    return res.status(201).json(addProduto);
});

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000"); 
});
