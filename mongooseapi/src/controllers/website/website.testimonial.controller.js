
const TestimonialModel = require("../../models/Testimonial")

exports.viewAllwebsitetestimonial = async (request, response) => {
    try {
        await TestimonialModel.find({ deleted_at: "", status: false })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these testimonials are available...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/testimonial/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these testimonials are not available...!",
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