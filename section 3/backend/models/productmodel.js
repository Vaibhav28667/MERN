const {Schema,model} = require('../connection');

const productSchema = new Schema ({

    name: String,
    addDate: { type: Date, default: Date.now },
    description: {type: String, required:true},
    price: {type: Number, required:true, min:0},
    category: {type: String},
    stock: {type: Boolean, required:true },
})

module.exports = model('Products',productSchema)