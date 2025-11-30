const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

//Criação de Pedidos
router.post("/order", controller.create);

//Listagem de pedidos
router.get("/order/list", controller.list); 

//Buscar pedido pelo número
router.get("/order/:id", controller.getById);  

//Atualizar informações do Pedido
router.put("/order/:id", controller.update);

//Deletar Pedido
router.delete("/order/:id", controller.remove);

module.exports = router;