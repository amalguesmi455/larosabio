const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  unitPriceMillimes: { type: Number, required: true, min: 1 },
  quantity: { type: Number, required: true, min: 1, max: 5 }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 120 },
  phone: { type: String, required: true, trim: true, maxlength: 32 },
  city: { type: String, required: true, trim: true, maxlength: 100 },
  address: { type: String, required: true, trim: true, maxlength: 240 },
  items: { type: [orderItemSchema], required: true, validate: (items) => items.length > 0 && items.length <= 10 },
  deliveryFeeMillimes: { type: Number, required: true, min: 0 },
  total: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'new' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
