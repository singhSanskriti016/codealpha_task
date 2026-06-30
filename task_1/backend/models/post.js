const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

   likes: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
],

    comments: [
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        text: {
            type: String,
            required: true
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }
]

}, {
    timestamps: true
});

module.exports = mongoose.model("Post", postSchema);