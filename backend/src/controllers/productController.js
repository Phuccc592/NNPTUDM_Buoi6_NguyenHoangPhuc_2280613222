const Product = require("../models/Product")

// GET ALL PRODUCT
exports.getProducts = async (req, res) => {
    try {

        const products = await Product.find({ isDeleted: false })

        res.json(products)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {

        const product = new Product(req.body)

        await product.save()

        res.json(product)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.json(product)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


// DELETE PRODUCT (soft delete)
exports.deleteProduct = async (req, res) => {
    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { isDeleted: true },
            { new: true }
        )

        res.json({
            message: "Delete success",
            product
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}