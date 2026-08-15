///////     models backend validation schema     ////////

const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        image:Joi.allow("",null),
        actualPrice: Joi.number().required().min(2),
        discountPrice: Joi.number().required().min(1),
        totalItems: Joi.number().required().min(1),
        category: Joi.string()
        .valid(
        "Mobile",
        "Laptop",
        "TV",
        "Headphone",
        "Speaker",
        "Watch",
      )
      .required()
    }).required(),
});


module.exports.reviewSchema = Joi.object({
      review: Joi.object({
        comment:Joi.string().required(),
        rating:Joi.number().required().min(1).max(5)
      }).required()
});