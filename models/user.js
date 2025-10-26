const mongoose = require('mongoose');



const userSchema = mongoose.Schema({
    userName:String,
    email:String,
    password:String,
    post:[
        {type: mongoose.Schema.Types.ObjectId, ref:'post'}
    ]
})

module.exports = mongoose.model('user',userSchema)