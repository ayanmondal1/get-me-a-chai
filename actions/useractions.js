"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"


export const initiate = async ({ amount, to_username, paymentform }) => {
    await connectDb()
    // Get the secret of the user who is getting the payment
    let user = await User.findOne({ username: to_username })
    const secret = user.razorpaysecret

    const instance = new Razorpay({ key_id: user.razorpayid, key_secret: secret })
    const options = {
        amount: Number.parseInt(amount),
        currency: "INR",
    }
    const x = await instance.orders.create(options)

    // Create a payment object which shows a pending payment in the database
    await Payment.create({ oid: x.id, amount: amount / 100, to_user: to_username, name: paymentform.name, message: paymentform.message })

    return x
}

export const fetchpayments = async (username) => {
    await connectDb()
    let payments = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(5).lean()
    return Array.isArray(payments) ? payments : []
}

export const fetchuser = async (username) => {
    await connectDb()
    let user = await User.findOne({ username: username }).lean({ flattenObjectIds: true })
    return user
}

export const updateProfile = async (data, oldusername) => {
    await connectDb()
    let ndata = Object.fromEntries(data)

    // If the username is being updated, check if username is available
    if (oldusername !== ndata.username) {
        let u = await User.findOne({ username: ndata.username })
        if (u) {
            return { error: "Username already exists" }
        }
        await User.updateOne({ email: ndata.email }, ndata)
        // Now update all the usernames in the Payments table 
        await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })

    }
    else {


        await User.updateOne({ email: ndata.email }, ndata)
    }

}
