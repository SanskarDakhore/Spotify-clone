const mongoose = require("mongoose");

const song  = new mongoose.Schema({
    Name:{
        type:String,
        require:true,
    },
    thumbnail:{
        type: String,
        require: true,
    },

    track :{
        type: String,
        require: true,
    },

    artist:{
        type:mongoose.Types.ObjectId,
        ref: "user",
       
    },


});


const SongModel = mongoose.model("song", song);

module.exports(SongModel);