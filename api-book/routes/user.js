const express = require('express');
const UserController = require('../controllers/UserConroller')
const router = express.Router();
router.post('/admin/login', (req, res) => {
    UserController.doAdminLogin(req, res);
})
router.post('/add/user', (req, res) => {
    UserController.addUser(req, res)
})
router.post('/send/otp/for/signup', (req, res) => {
    UserController.sendOtpForSignup(req, res)
})
router.post('/user/login', (req, res) => {
    UserController.doLogin(req, res)
})
module.exports = router