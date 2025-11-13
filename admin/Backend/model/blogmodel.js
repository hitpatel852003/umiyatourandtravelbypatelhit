const mongoose = require('mongoose');

const blogschema = new mongoose.Schema({
  image : {type:String, required:true},
  tags : {type:String, required:true},
  title: {type:String, required:true },
  description: {type:String, required:true},
  link : {type:String, required:true}
})

module.exports = mongoose.model("blog", blogschema)