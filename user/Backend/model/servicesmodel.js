const mongoose = require('mongoose');

const servicesschema = new mongoose.Schema({
  title : {type:String, required:true},
  description : {type:String, required:true},
  icon : {type:String, required:true}
})

module.exports = mongoose.model("services", servicesschema);