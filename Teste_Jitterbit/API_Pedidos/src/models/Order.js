//especifica as colunas na tabela de pedido
const { DataTypes } = require("sequelize");
const sequelize = require("../database/database");

const Order = sequelize.define("Order", {
    orderId: { type: DataTypes.STRING, primaryKey: true },
    value: DataTypes.FLOAT,
    creationDate: DataTypes.DATE
});

module.exports = Order;