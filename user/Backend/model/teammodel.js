const mongoose = require('mongoose');

const teamschema = new mongoose.Schema({
  name : {type:String, required:true},
  image : {type:String, required:true},
})

module.exports = mongoose.model("team", teamschema);