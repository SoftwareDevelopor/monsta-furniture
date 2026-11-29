const nodemailer = require("nodemailer")
const newsletter = require("../../models/Newsletter")
require("dotenv").config()

exports.subscription = async (request, response) => {

    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "No required data is entered. Please enter those data...!",
            _data: null
        }
        return response.send(obj)
    }

    let existingContactEnquiry = await newsletter.findOne({ email: request.body.email, deleted_at: "" })

    if (existingContactEnquiry) {
        const obj = {
            status: false,
            msg: "You have already subscribed to us. Updates will send on your email address when it comes...!",
            _data: null
        }
        return response.send(obj)
    }

    try {

        const insertdata = await newsletter(request.body)
        await insertdata.save().then(async (result) => {

            var transport = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.EMAIL,
                    pass: process.env.PASSWORD
                },
                secure: true,
                port: 465,
            })
            var mailOptions = {
                from: result.email,
                to: process.env.EMAIL,
                subject: "Regarding Subscription.",
                html: `
                  <div style="background-color: #f9f9f9; padding: 20px; font-family: Arial, sans-serif;">
                    
                    <div style="background-color: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); max-width: 400px; margin: auto;">
                      <h1 style="font-size: 15px; color: #333; text-align: center; margin-bottom: 20px;">Hi Dear !</h1>
                      <p style="font-size: 14px; font-weight: bold; margin-bottom: 10px">"Thanking you a lot for subscribing to us..!"</p>
                      <p style="font-size: 20px; color: #666; margin-bottom: 20px;">"Please be updated and watching on our website to grab the offers."</p>
                    </div>
                  </div>
                  `
            }

            await new Promise((resolve, reject) => {
                transport.sendMail(mailOptions, (error, info) => {
                    if (error) {
                        reject(error);
                        const obj={
                            status:false,
                            msg:"Check Internet Connection. Make sure You are connected to Internet...!",
                            _data:null,
                            errormsg:error
                        }
                       return response.send(obj)
                    } else {
                        resolve(info);
                        const obj = {
                            status: true,
                            msg: "Well done.. You are Subscribed now to us. Please watch on our company website to grab the offers...!",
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
