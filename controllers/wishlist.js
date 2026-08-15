const Wishlist = require("../models/wishlist");

module.exports.renderWishlistPage = async (req, res) => {

    const wishlist = await Wishlist.findOne({
        user: req.user._id
    }).populate("products");

    res.render("wishlist/wishlist", {wishlist});
}

module.exports.addWishlist = async (req, res) => {
    let productId = req.params.id;
    let userId = req.user._id;

    let wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
        wishlist = new Wishlist({
            user: userId,
            products: [productId]
        });
    } else {
        let index = wishlist.products.findIndex(
            product => product.toString() === productId
        );

        if (index === -1) {
            // wishlist mein nahi hai → add
            wishlist.products.push(productId);
        } else {
            // wishlist mein already hai → remove
            wishlist.products.splice(index, 1);
        }
    }

    await wishlist.save();
    res.redirect(req.get("Referer") || "/listings");
}

module.exports.removeWishlist =  async (req, res) => {

    const productId = req.params.id;

    const wishlist = await Wishlist.findOne({
        user: req.user._id
    });

    if (wishlist) {

        wishlist.products = wishlist.products.filter(
            product => product.toString() !== productId
        );

        await wishlist.save();
    }

    req.flash("success", "Product removed from wishlist");

    res.redirect("/wishlist");
}

