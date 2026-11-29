const contactenquiry = require("../../models/ContactEnquiry")
require("dotenv").config()
const nodemailer = require("nodemailer")

exports.view = async (request, response) => {

    const addCondition = [
        {
            deleted_at: null,
        },
    ];

    const orCondition = [];

    if (request.body != undefined) {
        if (request.body.name != undefined) {
            if (request.body.name != "") {
                var nameRegex = new RegExp(request.body.name, "i"); // 'i' for case-insensitive
                orCondition.push({ name: nameRegex });
            }
        }
        if (request.body.email != undefined) {
            if (request.body.email != "") {
                var nameRegex = new RegExp(request.body.email, "i"); // 'i' for case-insensitive
                orCondition.push({ email: nameRegex });
            }
        }
        if (request.body.phone_number != undefined) {
            if (request.body.phone_number != "") {
                var nameRegex = new RegExp(request.body.phone_number, "i"); // 'i' for case-insensitive
                orCondition.push({ phone_number: nameRegex });
            }
        }
        if (request.body.subject != undefined) {
            if (request.body.subject != "") {
                var nameRegex = new RegExp(request.body.subject, "i"); // 'i' for case-insensitive
                orCondition.push({ subject: nameRegex });
            }
        }
    }

    if (addCondition.length > 0) {
        var filter = { $and: addCondition };
    } else {
        var filter = {};
    }

    if (orCondition.length > 0) {
        filter.$or = orCondition;
    }

    var current_page;

    if (request.body.page) {
        current_page = request.body.page;
    } else {
        current_page = 1;
    }

    var skip = (current_page - 1) * 10;

    var limit = 10;

    var total_records = await contactenquiry.find(filter).countDocuments();
    var total_pages = Math.ceil(total_records / limit);
    if (request.body != undefined) {
        var current_page = request.body.page ? request.body.page : current_page;
        var limit = request.body.limit ? request.body.limit : limit;
        var skip = (current_page - 1) * limit;
    }

    try {

        await contactenquiry.find(filter).skip(skip).limit(limit).then((result) => {
            const obj = {
                status: true,
                msg: "Contact Enquiries are found...!",
                _data: result,
                pagination: {
                    total_page: total_pages,
                    total_record: total_records,
                    page: current_page
                }
            }
            return response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "No any Users Contacted or Enquired to us...!",
                _data: null,
                errormsg: error
            }
            return response.send(obj)
        })

    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }
        return response.send(obj)
    }

}

exports.sendReply = async (request, response) => {

    let existingContactEnquiry = await contactenquiry.findOne({ _id: request.body.id, deleted_at: "" })

    if (!existingContactEnquiry) {
        const obj = {
            status: false,
            msg: "No data found...!",
            _data: null
        }
        return response.send(obj)
    }

    let replyMessage = request.body.replymessage

    try {
        await contactenquiry.findById(request.body.id)
            .then(async (result) => {

                var transport = await nodemailer.createTransport({
                    auth: {
                        user: process.env.EMAIL,
                        pass: process.env.PASSWORD
                    },
                    secure: true,
                    service: 'gmail',
                    port: 465,
                })

                var mailOptions = {
                    from: `Reply to You from the email address <${process.env.EMAIL}>`,
                    to: result.email,
                    subject: "Reply the message to you.",
                    html: `
                  <div style="background-color: #f9f9f9; padding: 20px; font-family: Arial, sans-serif;">
                    
                    <div style="background-color: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); max-width: 400px; margin: auto;">
                      <h1 style="font-size: 18px; color: #333; margin-bottom: 20px;">Hi Dear ${result.name}!</h1>
                      <p style="font-size:16px; color: #5c5c5c; marging-bottom: 15px;">Thanking you for contacting or enquiring to us.</p>
                      <p style="font-size: 15px; color: #5c5c5c; margin-bottom: 20px;">${replyMessage}</p>
                    </div>
                  </div>
                  `
                }

                await new Promise((resolve, reject) => {
                    transport.sendMail(mailOptions, async (error, info) => {
                        if (error) {
                            reject(error)
                            console.log("Email sent error: ", error)
                        }
                        else {
                            resolve(info)
                            console.log("Email sent..! ", info)
                            await contactenquiry.findOneAndUpdate(
                                {
                                    _id:request.body.id
                                },
                                {
                                    status:request.body.status    
                                }
                            )
                            const obj = {
                                status: true,
                                msg: "Email sent & Status Changed...!",
                                _data: result
                            }
                            response.send(obj)
                        }
                    })
                })
            }).catch((error) => {
                const obj = {
                    status: false,
                    msg: "Check Internet Connection. You need to Connect with Mobile Internet or WiFi...!",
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
        return response.send(obj)
    }
}

exports.destroy = async (request, response) => {

    let ContactEnquiry = await contactenquiry.find({ _id: request.body.ids })

    if (!ContactEnquiry) {
        const obj = {
            status: false,
            msg: "No data found...!",
            _data: null
        }
        return response.send(obj)
    }

    try {

        await contactenquiry.updateOne({
            _id: {
                $in: request.body.ids
            },
        }, {
            $set: {
                deleted_at: new Date()
            }
        }).then((result) => {
            const obj = {
                status: true,
                msg: "Record Deleted Successfully..!",
                _data: result
            }
            return response.send(obj)

        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Something went wrong...!",
                _data: null,
                errormsg: error
            }
            return response.send(obj)
        })

    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }
        return response.send(obj)
    }
}