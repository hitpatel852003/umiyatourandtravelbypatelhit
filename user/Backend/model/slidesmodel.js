const mongoose = require('mongoose');

const imageslideschema = new mongoose.Schema({
  image : {type:String, required:true},
  title : {type:String, required:true}
})

module.exports = mongoose.model("imageslides", imageslideschema);