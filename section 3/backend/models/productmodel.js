const {Schema,model} = require('../connection');

const productSchema = new Schema ({

    name: String,
    addDate: {type: String, required:true},
    price: {type: Number, required:true, min:0},
    category: {type: String},
    stock: {type: Number, default:0, min:0},
})

module.exports = model('Products',productSchema)