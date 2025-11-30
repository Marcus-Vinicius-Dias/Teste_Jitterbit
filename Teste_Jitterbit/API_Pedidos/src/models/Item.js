const { DataTypes } = require("sequelize");
const sequelize = require("../database/database");
const Order = require("./Order");

//definiçao do modelo de item para a tabela no BD
const Item = sequelize.define("Item", {

    //O Id é a chave primaria de cada item da tabela 
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    //Id do Produto
    productId: DataTypes.INTEGER,

    //Quantidade do Produto
    quantity: DataTypes.INTEGER,

    //Preço do produto
    price: DataTypes.FLOAT
});

Order.hasMany(Item, { foreignKey: "orderId", sourceKey: "orderId" });
Item.belongsTo(Order, { foreignKey: "orderId", targetKey: "orderId" });

module.exports = Item;