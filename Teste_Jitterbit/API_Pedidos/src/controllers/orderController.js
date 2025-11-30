const Order = require("../models/Order");
const Item = require("../models/Item");

module.exports = {
   
    //Função para criação do Pedido
    async create(req, res) {
        try {
            const body = req.body;
        
            //Mapeia os dados    e transforma os 
            const mappedOrder = {
                orderId: body.numeroPedido,
                value: body.valorTotal,
                creationDate: new Date(body.dataCriacao)
            };

            //cria o registro principal
            const order = await Order.create(mappedOrder);

            //cria os itens 
            for (const i of body.items) {
                await Item.create({
                    orderId: order.orderId,
                    productId: Number(i.idItem),
                    quantity: i.quantidadeItem,
                    price: i.valorItem
                });
            }

            //retorno para criação bem sucedida do pedido
            res.status(201).json({ message: "Pedido criado!", order });

            //retorno erro 
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    //Função para visualizar o pedido 
    async getById(req, res) {
        try {
            const order = await Order.findByPk(req.params.id, { include: Item });

            //retorno caso o pedido não exista.
            if (!order) return res.status(404).json({ message: "Pedido não encontrado" });
            res.json(order);

            //Retorno caso o pedido exista
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    //Função para listar os pedidos
    async list(req, res) {
        try {
            const orders = await Order.findAll({ include: Item });
            res.json(orders);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    //Função para atualizar informações do Pedido
    async update(req, res) {
        try {
            const { id } = req.params;

            const updated = await Order.update(req.body, {
                where: { orderId: id }
            });

            //Retorno caso o pedido não exista
            if (!updated[0]) return res.status(404).json({ message: "Pedido não encontrado" });

            //Retorno caso o pedido exista e tenha exito na atualização de alguma informação
            res.json({ message: "Pedido atualizado!" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
 
    //Função para deletar pedido
    async remove(req, res) {
        try {
            await Item.destroy({ where: { orderId: req.params.id } });
            const deleted = await Order.destroy({ where: { orderId: req.params.id } });

            ////Retorno caso o pedido não exista
            if (!deleted) return res.status(404).json({ message: "Pedido não encontrado" });

            //Retorno caso o pedido exista e tenha exito na exclusão
            res.json({ message: "Pedido deletado com sucesso" });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};