const passport = require('passport')
const githubStrategy = require('passport-github2').Strategy
const User = require('../models/userModel')

// passport.use(new githubStrategy({}, async() => {}))
passport.use(new githubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackID: process.env.GITHUB_CALLBACK_URL
}, 

async(accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({githubID: profile.id})

        if(user) {
            return done(null, user)
        }

        user = await User.create({
          githubID: profile.id,
          username: profile.username,
          displayName: profile.displayName || profile.username,
          avatarUrl: profile.photos[0].value,
        });

        return done(null ,user)
    } catch (error) {
        return done(error, null)
    }
}))

passport.serializeUser((user, done) => {
    done(null, user._id)
})

passport.deserializeUser(async (id, done) => {
    try {
        user = await User.findById(id)
        done(null, user)
    } catch (error) {
        done(error, null)
    }
})

module.exports = passport