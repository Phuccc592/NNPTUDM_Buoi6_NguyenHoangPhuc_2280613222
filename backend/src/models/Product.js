const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    slug: {
        type: String
    },
    price: {
        type: Number,
        default: 0
    },
    description: {
        type: String,
        required: true
    },
    images: {
        type: String,
        default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8N7qdG-B9FW47yJaKEKCDpidao3fC1raDbpgldxW-Vr47N8vOGMdT6NrFib3y_QGyLZICFQdatPcNA2TDKw&s&ec=121516180"
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
})



productSchema.pre("save", function () {
    if (this.title) {
        this.slug = this.title
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")
            .replace(/[^\w\-]+/g, "")
    }
})
module.exports = mongoose.model("product", productSchema)