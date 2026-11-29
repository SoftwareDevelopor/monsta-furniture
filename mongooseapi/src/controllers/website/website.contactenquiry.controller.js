const contactenquiry = require("../../models/ContactEnquiry")
require("dotenv").config()
const nodemailer = require("nodemailer")

exports.create = async (request, response) => {

    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "No required data is entered. Please enter those data...!",
            _data: null
        }
        return response.send(obj)
    }

    let data = {
        name: request.body.name,
        email: request.body.email,
        phone_number: request.body.phone_number,
        subject: request.body.subject,
        message: request.body.message
    }

    let existingContactEnquiry = await contactenquiry.findOne({ email: data.email, name: data.name, phone_number: data.phone_number, deleted_at: "" })

    if (existingContactEnquiry) {
        const obj = {
            status: false,
            msg: "You have already enquired to us. Please enquire to us with another details...!",
            _data: null
        }
        return response.send(obj)
    }

    try {

        const insertdata = await contactenquiry(data)
        await insertdata.save().then(async (result) => {

            var transport = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.EMAIL,
                    pass: process.env.PASSWORD
                },
                host: "smtp.gmail.com",
                secure: false
            })
            var mailOptions = {
                from: result.email,
                to: process.env.EMAIL,
                subject: result.subject,
                html: `
                  <div style="background-color: #f9f9f9; padding: 20px; font-family: Arial, sans-serif;">
                    
                    <div style="background-color: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); max-width: 400px; margin: auto;">
                      <h1 style="font-size: 24px; color: #333; text-align: center; margin-bottom: 20px;">Hi ${result.name}!</h1>
                      <p style="font-size:30px; font-weight: bold; margin-bottom: 10px">${result.email}</p>
                    
                      <p style="font-size: 18px; color: #666; margin-bottom: 20px;">${result.message}</p>
                    </div>
                  </div>
                  `
            }

            await new Promise((resolve, reject) => {
                transport.sendMail(mailOptions, (error, info) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(info);
                        const obj = {
                            status: true,
                            msg: "Well done.. You are enquired to us...!",
                            _data: result
                        }
                        return response.send(obj)
                    }
                });
            });

        })
    } catch (error) {
        console.log(error)
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }
        return response.send(obj)
    }
}
