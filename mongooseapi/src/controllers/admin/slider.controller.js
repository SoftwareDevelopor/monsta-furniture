const express = require("express")
const mongoose = require("mongoose")
const SliderModel = require("../../models/Slider")
require("dotenv").config()

function fileToDataUrl(file){
  if(!file || !file.buffer) return undefined
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
}

exports.createSlider = async (request, response) => {

    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "Details are required. Please enter the details...!",
            _data: null
        }
        response.send(obj)
    }

    let existingSlider = await SliderModel.findOne({ title: request.body.title, deleted_at: "" })

    if (existingSlider) {
        const obj = {
            status: false,
            msg: "Slider already existed...!",
            _data: null
        }
        response.send(obj)
    }

    let data = request.body

    if (request.file) {
        data.image = fileToDataUrl(request.file)
    }

    try {
        const insertdata = new SliderModel(data)
        await insertdata.save().then((result) => {
            const obj = {
                status: true,
                msg: "Slider is added...!",
                _data: result,
                imagePath: "http://localhost:8000/upload/slider/"
            }
            response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Error comes When uploading the image...!",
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

exports.viewSlider = async (request, response) => {

    const addCondition = [
        {
            deleted_at: null,
        },
    ];

    const orCondition = [];

    if (request.body != undefined) {
        if (request.body.title != undefined) {
            if (request.body.title != "") {
                var nameRegex = new RegExp(request.body.title, "i"); // 'i' for case-insensitive
                orCondition.push({ title: nameRegex });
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

    var total_records = await SliderModel.find(filter).countDocuments();
    var total_pages = Math.ceil(total_records / limit);
    if (request.body != undefined) {
        var current_page = request.body.page ? request.body.page : current_page;
        var limit = request.body.limit ? request.body.limit : limit;
        var skip = (current_page - 1) * limit;
    }

    try {
        await SliderModel.find(filter).skip(skip).limit(limit).then((result) => {
            const obj = {
                status: true,
                msg: "Sliders found...!",
                _data: result,
                pagination: {
                    total_page: total_pages,
                    page: current_page,
                    total_record: total_records,
                },
                imagePath: "http://localhost:8000/upload/slider/"
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "Sliders not found...!",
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

exports.updateSlider = async (request, response) => {

    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "Details are required. Please enter the details...!",
            _data: null
        }
        response.send(obj)
    }

    let data = request.body
    if (request.file) {
        data.image = fileToDataUrl(request.file)
    }

    try {
        await SliderModel.updateOne(
            {
                _id: request.params.id,
            },
            {
                $set: data,
            }
        ).then((result) => {
            const obj = {
                status: true,
                msg: "Slider Updated Successfully...!",
                _data: result
            }
            response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Error comes When uploading the image...!",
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

exports.detailsSlider = async (request, response) => {

    try {
        await SliderModel.findById(request.body.id)
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "Slider details found...!",
                    _data: result,
                    imagepath: "http://localhost:8000/upload/slider/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "Slider does not existed...!",
                    _data: null
                }
                response.send(obj)
            })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null
        }
        response.send(obj)
    }
}

exports.changeStatusSlider = async (request, response) => {

    try {
        await SliderModel.updateMany(
            {
                _id: {
                    $in: request.body.ids
                },
            },
            {
                $set: {
                    status: request.body.status
                },
            }
        ).then((result) => {
            const obj = {
                status: true,
                msg: "Slider Status Changed Successfully...!",
                _data: result
            }
            response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Error comes When Changing Status...!",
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

exports.deleteSlider = async (request, response) => {

    try {
        await SliderModel.updateMany(
            {
                _id: {
                    $in: request.body.ids
                },
            },
            {
                $set: {
                    deleted_at: new Date()
                },
            }
        ).then((result) => {
            const obj = {
                status: true,
                msg: "Slider Deleted Successfully...!",
                _data: result
            }
            response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "Error comes When Deleted...!",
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