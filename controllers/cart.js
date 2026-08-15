const Cart = require("../models/cart");

module.exports.createCart = async(req,res) => {
    let productId=req.params.id;
    let userId=req.user._id;

    let cart=await Cart.findOne({user:userId});

    if(!cart){
        cart=new Cart({
            user:userId,
            items:[
                {
                    product:productId,
                    quantity:1,
                }
            ]
        });
    }

    else{
       const existingItem = cart.items.find((item) => item.product.toString() === productId);

       if(existingItem){
        existingItem.quantity+=1;
       }
       else{
        cart.items.push({
            product:productId,
            quantity:1
        });
       }

    }

    await cart.save();
    req.flash("success","Product added to cart");
    res.redirect("/cart");

}


module.exports.cartPage = async (req,res) => {
    let userId = req.user._id;
    let cart=await Cart.findOne({user:userId}).populate("items.product");
    res.render("cart/cart.ejs",{cart});
}


module.exports.increaseItemQuantity = async (req, res) => {

    const productId = req.params.id;

    const cart = await Cart.findOne({
        user: req.user._id
    });

    const item = cart.items.find(
        item => item.product.toString() === productId
    );

    if (item) {
        item.quantity += 1;
    }

    await cart.save();

    res.redirect("/cart");
}


module.exports.decreaseItemQuantity = async (req, res) => {

    const productId = req.params.id;

    const cart = await Cart.findOne({
        user: req.user._id
    });

    const item = cart.items.find(
        item => item.product.toString() === productId
    );

    if (item) {

        item.quantity -= 1;

        if (item.quantity <= 0) {

            cart.items = cart.items.filter(
                item => item.product.toString() !== productId
            );

        }
    }

    await cart.save();

    res.redirect("/cart");
}


module.exports.removeCart = async (req, res) => {

    const productId = req.params.id;

    const cart = await Cart.findOne({
        user: req.user._id
    });

    cart.items = cart.items.filter(
        item => item.product.toString() !== productId
    );

    await cart.save();

    req.flash("success", "Product removed from cart");

    res.redirect("/cart");
}