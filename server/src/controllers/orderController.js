import { Order } from '../models/Order.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { items, total, shippingAddress } = req.body;

  if (!items || items.length === 0 || !total) {
    return res.status(400).json({ message: 'Please provide order items and total' });
  }

  const order = new Order({
    user: req.user._id,
    items,
    total,
    shippingAddress
  });

  await order.save();
  res.status(201).json(order);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }

  res.json(order);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  res.json(order);
});
