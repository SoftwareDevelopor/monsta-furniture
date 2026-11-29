const TestimonialModel = require("../../models/Testimonial")

require("dotenv").config()

function fileToDataUrl(file){
  if(!file || !file.buffer) return undefined
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
}

exports.createTestimonial = async (request, response) => {

    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "Testimonial data are required. Yoy have to fill up the details...!",
            _data: null
        }
        response.send(obj)
    }
    let existingTestimonial = await TestimonialModel.findOne({ name: request.body.name, deleted_at: "" })
    if (existingTestimonial) {
        const obj = {
            status: false,
            msg: "This Testimonial is already existed...!",
            _data: null
        }
        response.send(obj)
    }

    let data = request.body
    if (request.file) {
        data.image = fileToDataUrl(request.file)
    }

    try {
        const insertdata = await TestimonialModel(data)
        const savedata = await insertdata.save()
        const obj = {
            status: true,
            msg: "Testimonial is inserted Successfully...!",
            _data: savedata
        }
        response.send(obj)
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

exports.viewTestimonial = async (request, response) => {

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
        if (request.body.rating != undefined) {
            if (request.body.rating != "") {
                var nameRegex = new RegExp(request.body.rating, "i"); // 'i' for case-insensitive
                orCondition.push({ rating: nameRegex });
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

    var total_records = await TestimonialModel.find(filter).countDocuments();
    var total_pages = Math.ceil(total_records / limit);
    if (request.body != undefined) {
        var current_page = request.body.page ? request.body.page : current_page;
        var limit = request.body.limit ? request.body.limit : limit;
        var skip = (current_page - 1) * limit;
    }

    try {
        await TestimonialModel.find(filter).skip(skip).limit(limit).then((result) => {
            const obj = {
                status: true,
                msg: "Testimonials found...!",
                _data: result,
                pagination: {
                    total_page: total_pages,
                    page: current_page,
                    total_record: total_records,
                },
                imagePath: "http://localhost:8000/upload/testimonial/"
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "Testimonials not found...!",
                _data: null
            }
            response.send(obj)
        })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong..!",
            _data: null
        }
        response.send(obj)
    }


}

exports.updateTestimonial = async (request, response) => {
    let data = request.body
    if (request.file) {
        data.image = fileToDataUrl(request.file)
    }
    try {
        await TestimonialModel.updateOne(
            {
                _id: request.params.id
            },
            {
                $set: data
            }
        ).then((result) => {
            const obj = {
                status: true,
                msg: "Testimonial Updated Successfully...!",
                _data: result
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "Either Image Uploading Error or You do not enter the details...!",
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

exports.detailsTestimonial = async (request, response) => {
    try {
        await TestimonialModel.findOne({ _id: request.body.id })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "Testimonial found Successfully...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/testimonial/",
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "Testimonial does not found...!",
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

exports.changeStatusTestimonial = async (request, response) => {

    await TestimonialModel
        .updateMany(
            {
                _id: {
                    $in: request.body.id, // Assuming ids is an array of color IDs
                },
            },
            {
                $set: {
                    status: request.body.status
                },
            }
        )
        .then((result) => {
            const output = {
                status: true,
                msg: "Status Changes Successfully !",
                _data: result,
            };
            response.send(output);
        })
        .catch(() => {
            const output = {
                status: false,
                msg: "Something went wrong !",
                _data: null,
            };
            response.send(output);
        });
}

exports.deleteTestimonial = async (request, response) => {

    try {
        await TestimonialModel.updateMany({
            _id: {
                $in: request.body.id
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
            response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Records do not found...!",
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
