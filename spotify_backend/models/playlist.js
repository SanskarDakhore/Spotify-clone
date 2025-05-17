const mongoose = require("mongoose");

const Playlist  = new mongoose.Schema({
    Name:{
        type:String,
        require:true,
    },
    thumbnail:{
        type: String,
        require: true,
    },

    // track :{
    //     type: String,
    //     require: true,
    // },

    owner:{
        type:mongoose.Types.ObjectId,
        ref: "User",
        
    },
    
    // 1. playlist mein songs konse hai;
    // 2. playlist collaborator

    songs:[
        {
        type:mongoose.Types.ObjectId,
        ref : "song",
    },
],
    collaborators: [
        {
        type: mongoose.Types.ObjectId,
        ref : "user",
    }
],
});


const PlaylistModel = mongoose.model("Playlist", Playlist);

module.exports(SongModel);