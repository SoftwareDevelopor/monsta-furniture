require("dotenv").config()
const jwt = require("jsonwebtoken");
const OrderModel = require("../../models/Order");
const Razorpay = require("razorpay");
require("dotenv").config()
const nodemailer = require("nodemailer")

var instance = new Razorpay({
    key_id: process.env.KEY_ID,
    key_secret: process.env.SECRET_KEY
})

exports.orderPlaced = async (request, response) => {

    let token = request.headers.authorization;

    if (!token) {
        const obj = {
            status: false,
            msg: "No Token Provided. So, Token is required",
            _data: [],
        }
        return response.send(obj);
    }

    try {
        token = token.split(" ")[1];
        let decoded = jwt.verify(token, "123456");
        var total_records = await OrderModel.find().countDocuments()
        let data = request.body
        data.user_id = decoded.userdata._id
        data.order_number = total_records + 1

        const insertdata = await OrderModel(data)

        await insertdata.save().then(async (result) => {

            var orderinfo = await instance.orders.create({
                "amount": request.body.net_amount * 100,
                "currency": "INR",
                "receipt": `Monsta_Furniture_${result._id}`,
                "partial_payment": false
            })

            await OrderModel.updateOne(
                {
                    _id: result._id
                },
                {
                    $set: {
                        order_id: orderinfo.id
                    }
                }
            )

            var orderdata = await OrderModel.findById(result._id)



            const obj = {
                status: true,
                msg: "Order Placed...!",
                _data: orderdata,
                orderInfo: orderinfo
            }

            response.send(obj)

        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Order save failed..!",
                _data: null,
                errormsg: error
            }
            response.send(obj)
        })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }
        response.send(obj)
    }
}

exports.changeOrderStatus = async (request, response) => {
    var payment_info = await instance.payments.fetch(request.body.payment_id)
    if (payment_info.status == 'captured') {
        var orderdata = {
            payment_id: request.body.payment_id,
            payment_status: 2,
            order_status: 2
        }
    }
    else {
        var orderdata = {
            payment_id: request.body.payment_id,
            payment_status: 3,
            order_status: 3
        }
    }
    await OrderModel.updateOne(
        {
            order_id: request.body.order_id
        },
        {
            $set: orderdata
        }
    ).then(async () => {

        var orderinfo = await OrderModel.findOne({ order_id: request.body.order_id }).populate("user_id")

        if (orderinfo.order_status == 2 && orderinfo.payment_status == 2) {

            var transport = await nodemailer.createTransport({
                service: "gmail",
                port: 587,
                secure: false, // true for 465, false for other ports
                host: "smtp.gmail.com",
                auth: {
                    user: process.env.EMAIL, // generated ethereal user
                    pass: process.env.PASSWORD, // generated ethereal password
                },
            })

            var mailOptions = {
                from: `Monsta Furniture <${process.env.EMAIL}>`,
                to: orderinfo.billing_address.billing_email,
                replyTo: orderinfo.user_id.email,
                subject: "Your Order has been Successfully Placed",
                html: emailordertempl(orderinfo),
            };

            await transport.sendMail(mailOptions, function (error, info) {
                if (error) {
                    console.log(error);
                } else {
                    console.log("Email sent");
                }
            });

        }

        const obj = {
            status: true,
            msg: "order status changed Successfull...!",
            _data: orderinfo
        }

        response.send(obj)

    }).catch((error) => {

        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }

        response.send(obj)

    })
}

exports.viewOrders = async (request, response) => {
    let token = request.headers.authorization

    if (!token) {
        const obj = {
            status: false,
            msg: "No Token is sending..!",
            _data: null
        }
        response.send(obj)
    }

    try {
        token = token.split(" ")[1]
        let decoded = jwt.verify(token, "123456");
        await OrderModel.findOne({ user_id: decoded.userdata._id })
            .then((result) => {

                // var onderinfo = await OrderModel.find({ product_info: result.product_info })
                const obj = {
                    status: true,
                    msg: "These orders are available...!",
                    _data: result,
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "No any orders available...!",
                    _data: null
                }
                response.send(obj)
            })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }
        response.send(obj)
    }
}

let emailordertempl = (order) => {
    const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
    const formatAmount = (amount) => new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(amount) || 0);
    const orderDate = new Date(order.order_date).toLocaleDateString("en-IN");
    const orderUrl = `${process.env.WEBSITE_FRONTEND_URL}my-dashboard/#orders`;
    const productRows = (order.product_info).map((item) => {
        const imageUrl = `${item.imagepath}${item.image}`;
        return `
            <div style="display: flex; align-items: center; gap: 12px; margin-top: 16px;">
                <img src="${escapeHtml(imageUrl)}" alt="" style="width: 50px; height: auto;" />
                <span>${escapeHtml(item.name)}</span>
            </div>
        `;
    }).join("");

    return `
        <div style="width: 100%; padding: 12px; margin: 12px; background: #f0f4f9; color: black; border-radius: 8px;">
            <h1>You have ordered these products</h1>
            ${productRows}
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                <div>
                    <h1>Order Placed</h1>
                    <p>Placed on ${escapeHtml(orderDate)}</p>
                </div>
                <div>
                    <h1>Order Number</h1>
                    <p>#${escapeHtml(order.order_number)}</p>
                </div>
            </div>
            <a href="${escapeHtml(orderUrl)}" style="display: inline-block; padding: 10px 16px; color: white; background: #1f2937; text-decoration: none; border-radius: 4px;">
                View Order
            </a>
        </div>
        <div style="max-width: 420px; padding: 16px; margin: 12px; border: 1px solid #d1d5db; border-radius: 8px; color: #111827;">
            <h2 style="margin-top: 0;">Payment Receipt</h2>
            <p style="margin: 8px 0;"><strong>Order number:</strong> #${escapeHtml(order.order_number)}</p>
            <p style="margin: 8px 0;"><strong>Order date:</strong> ${escapeHtml(orderDate)}</p>
            <p style="margin: 8px 0;"><strong>Payment ID:</strong> ${escapeHtml(order.payment_id)}</p>
            <hr style="border: 0; border-top: 1px solid #d1d5db; margin: 16px 0;" />
            <p style="display: flex; justify-content: space-between; margin: 8px 0;">
                <span>Subtotal</span><strong>${escapeHtml(formatAmount(order.total_amount))}</strong>
            </p>
            <p style="display: flex; justify-content: space-between; margin: 8px 0;">
                <span>Discount</span><strong>-${escapeHtml(formatAmount(order.discount_amount))}</strong>
            </p>
            <p style="display: flex; justify-content: space-between; margin: 8px 0; font-size: 18px;">
                <strong>Total paid</strong><strong>${escapeHtml(formatAmount(order.net_amount))}</strong>
            </p>
            <p style="margin-bottom: 0; color: #15803d;"><strong>Payment status: Paid</strong></p>
        </div>
    `
}