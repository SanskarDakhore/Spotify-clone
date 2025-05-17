const mongoose = require("mongoose")

const user = new mongoose.Schema({
    firstName:{
        type:String,
        require:true,
    },
    lastName:{
        type: String,
        require: false,
    },

    email :{
        type: String,
        require: true,
    },

    userName:{
        type:String,
        require:true,
    },

    likedSong:{
        type:String,
        default: "",
    },

    likedPlaylists:{
        type:String,
        default : "",
    },
    subscribedArtist:{
        type:String,
        default:"",
    },
});

const userModel = mongoose.model("user", user);

module.exports=userModel;