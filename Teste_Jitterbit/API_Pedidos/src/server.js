//Importação de Módulos.
const express = require("express");
const cors = require("cors");
const sequelize = require("./database/database");
require("dotenv").config();

const orderRoutes = require("./routes/orderRoutes");

//Configuração do Express.
const app = express();
app.use(cors());
app.use(express.json());
app.use("/", orderRoutes);

//Sincronização do Banco e Inicialização do Servidor.
sequelize.sync().then(() => {
    console.log("Banco sincronizado!");
    app.listen(process.env.PORT, () =>
        console.log("Servidor rodando na porta " + process.env.PORT)
    );
});