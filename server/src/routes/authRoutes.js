const express = require('express')
const passport = require('passport')
const router = express.Router()

router.get('/github', passport.authenticate('github', {
    scope: ['user:email']
}))

// router.get('/github/callback', passport.authenticate('github', {}), () => {})
router.get('/github/callback', 
    passport.authenticate('github', {failureRedirect: '/auth/failed'}), 
    (req, res) => {
        res.redirect(`${process.env.CLIENT_URL}/dashboard`)
        // res.json({message: 'GitHub Login Successful'});
    }
)

router.get('/me', (req , res) => {
    if(req.user) {
        res.json({user: req.user})
    } else {
        res.status(401).json({message: 'user not logged in'})
    }
})

router.get('/logout', (req , res) => {
    req.logout((err) => {
        if(err) return res.status(500).json({message: 'logout failed'})
            res.json({message: 'user logged in successfully'})
    })
})

router.get('/failed', (req, res) => {
    res.status(401).json({message: 'github authentication failed'})
})

module.exports = router