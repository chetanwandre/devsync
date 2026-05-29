const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    githubID: {
        type: String,
        required: true,
        unique: true
    },
    username: {
        type: String,
        required: true
    },
    displayName: {
        type: String
    },
    avatarURL: {
        type: String
    },
    createdAt: {
        type:Date,
        default: Date.now
    }
})

module.exports = mongoose.model('user', userSchema)