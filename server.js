const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const swaggerUi = require("swagger-ui-express");
const swaggerDocs = require("./swagger");

const orderRoutes = require("./routes/orderRoutes");

const app = express();

// Middleware para JSON
app.use(bodyParser.json());

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Rotas da API
app.use("/order", orderRoutes);

// Conectar ao MongoDB
mongoose.connect("mongodb://localhost:27017/orders")
  .then(() => {
    console.log("Conectado ao MongoDB");
  })
  .catch((error) => {
    console.error("Erro ao conectar no MongoDB:", error);
  });

// Rota inicial para teste
app.get("/", (req, res) => {
  res.json({
    message: "API de pedidos funcionando",
    endpoints: {
      criarPedido: "POST /order",
      buscarPedido: "GET /order/:id",
      listarPedidos: "GET /order/list",
      atualizarPedido: "PUT /order/:id",
      deletarPedido: "DELETE /order/:id"
    },
    swagger: "http://localhost:3000/api-docs"
  });
});

// Porta do servidor
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});