const Order = require("../models/orderModel");

exports.createOrder = async (req,res)=>{

try{

const body=req.body;

const mappedOrder={
orderId:body.numeroPedido,
value:body.valorTotal,
creationDate:body.dataCriacao,
items:body.items.map(item=>({
productId:Number(item.idItem),
quantity:item.quantidadeItem,
price:item.valorItem
}))
};

const order=await Order.create(mappedOrder);

return res.status(201).json(order);

}catch(error){

return res.status(500).json({error:error.message});

}

};

exports.getOrder = async (req,res)=>{

try{

const order=await Order.findOne({orderId:req.params.id});

if(!order){
return res.status(404).json({message:"Pedido não encontrado"});
}

return res.json(order);

}catch(error){

return res.status(500).json({error:error.message});

}

};

exports.listOrders = async (req,res)=>{

const orders=await Order.find();

res.json(orders);

};

exports.deleteOrder = async (req,res)=>{

await Order.deleteOne({orderId:req.params.id});

res.json({message:"Pedido removido"});

};
