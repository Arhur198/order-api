const Order = require("../models/Order");

// Criar pedido
exports.createOrder = async (req, res) => {
  try {

    const body = req.body;

    const order = new Order({
      orderId: body.numeroPedido.split("-")[0],
      value: body.valorTotal,
      creationDate: new Date(body.dataCriacao),
      items: body.items.map(i => ({
        productId: Number(i.idItem),
        quantity: i.quantidadeItem,
        price: i.valorItem
      }))
    });

    await order.save();

    res.status(201).json(order);

  } 
  
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao criar pedido", error: error.message });
    }

};

// Buscar pedido
exports.getOrder = async (req, res) => {
  try {

    const order = await Order.findOne({ orderId: req.params.id });

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar pedido" });
  }
};

// LISTAR TODOS OS PEDIDOS
exports.listOrders = async (req, res) => {
  try {

    const orders = await Order.find();

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: "Erro ao listar pedidos" });
  }
};

// ATUALIZAR PEDIDO
exports.updateOrder = async (req, res) => {
  try {

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      req.body,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar pedido" });
  }
};

// DELETAR PEDIDO
exports.deleteOrder = async (req, res) => {
  try {

    const result = await Order.deleteOne({ orderId: req.params.id });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json({ message: "Pedido removido com sucesso" });

  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar pedido" });
  }
};