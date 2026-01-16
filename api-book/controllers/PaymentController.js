const Transaction = require('../models/Transaction');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
async function doPayment(req, res) {
    try {
        console.log(req.body, 'body')
        let totalPrice = 0;
        let { products, data } = req.body;
        for (let i = 0; i < products.length; i++) {
            totalPrice = totalPrice + products[i].originalPrice;
        }
        let lineItems = products.map((product) => ({
            price_data: {
                currency: 'inr',
                product_data: {
                    name: product.bookTitle
                },
                unit_amount: parseInt(product.originalPrice) * 100,
            },

            quantity: 1
        }))
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: 'http://localhost:5173/payment/success',
            cancel_url: 'http://localhost:5173/payment/failure',

        })
        if (session) {
            let transaction = new Transaction(data);
            transaction.products = products;
            transaction.transactionId = session.id;
            transaction.totalPrice = totalPrice;
            await transaction.save();
            res.status(200).send({ success: true, data: session.url })

        } else {
            res.status(500).send({ success: false })
        }
    } catch (err) {
        console.log(err.message, 'msg')
        res.status(500).send({ success: false })
    }
}
async function getTransactionsForAdmin(req, res) {
    try {
        let transactions = await Transaction.find({});
        console.log(transactions, 'transactions')
        res.status(200).send({ success: true, data: transactions })
    } catch (err) {
        res.status(500).send({ success: false })
    }
}
module.exports = {
    doPayment,
    getTransactionsForAdmin
}