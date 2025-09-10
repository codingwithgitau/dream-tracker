const mongoose = require("mongoose");
mongoose.connect('mongodb://127.0.0.1:27017/Dreams')
  .then(() => {
    console.log("MONGO Connection open");
  })
  .catch((err) => {
    console.log("Oh no MONGO error");
    console.log(err);
  });
const dreamSchema = new mongoose.Schema ({
    name : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true,
    }
})

const Dream = mongoose.model('Dream', dreamSchema)
module.exports= Dream;