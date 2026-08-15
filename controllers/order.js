const Cart = require("../models/cart");
const Order = require("../models/order");

module.exports.orderCheckout = async (req, res) => {

    const cart = await Cart.findOne({
        user: req.user._id
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {

        req.flash("error", "Your cart is empty");

        return res.redirect("/cart");
    }

    let total = 0;

    cart.items.forEach(item => {

        const price =
            item.product.discountPrice ||
            item.product.actualPrice;

        total += price * item.quantity;

    });

    res.render("orders/checkout.ejs", {
        cart,
        total
    });

}


module.exports.orderCreate = async (req, res) => {

    const cart = await Cart.findOne({
        user: req.user._id
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {

        req.flash("error", "Your cart is empty");

        return res.redirect("/cart");
    }

    let totalAmount = 0;

    const orderItems = cart.items.map(item => {

        const price =
            item.product.discountPrice ||
            item.product.actualPrice;

        totalAmount += price * item.quantity;

        return {
            product: item.product._id,
            quantity: item.quantity,
            price: price
        };

    });

    const order = new Order({

        user: req.user._id,

        items: orderItems,

        totalAmount: totalAmount,

        address: {

            name: req.body.name,

            phone: req.body.phone,

            address: req.body.address,

            city: req.body.city,

            state: req.body.state,

            pincode: req.body.pincode

        }

    });

    await order.save();

    // Cart empty

    cart.items = [];

    await cart.save();

    req.flash(
        "success",
        "Order placed successfully!"
    );

    res.redirect(`/orders/${order._id}`);

}


module.exports.orderDetails  =  async (req, res) => {

    const order = await Order.findOne({
        _id: req.params.id,
        user: req.user._id
    }).populate("items.product");

    if (!order) {

        req.flash(
            "error",
            "Order not found"
        );

        return res.redirect("/orders");
    }

    res.render("orders/show.ejs", {
        order
    });

}


module.exports.orderPage =  async (req, res) => {

    const orders = await Order.find({
        user: req.user._id
    })
    .populate("items.product")
    .sort({
        createdAt: -1
    });

    res.render("orders/index.ejs", {
        orders
    });

}


module.exports.admin = async (req, res) => {

    const orders = await Order.find({})
        .populate("user")
        .populate("items.product")
        .sort({ createdAt: -1 });

    res.render("orders/admin.ejs", {
        orders
    });

}


module.exports.changeStatus = async (req, res) => {

    const { status } = req.body;

    await Order.findByIdAndUpdate(
        req.params.id,
        {
            status: status
        }
    );

    req.flash(
        "success",
        "Order status updated successfully"
    );

    res.redirect("/admin/orders");

}