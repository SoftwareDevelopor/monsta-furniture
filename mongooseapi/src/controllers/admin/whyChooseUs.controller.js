const express = require('express')
const mongoose = require('mongoose')
const whyChooseUsModal = require('../../models/WhyChooseUs')
require('dotenv').config()

function fileToDataUrl(file){
  if(!file || !file.buffer) return undefined
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
}

exports.create = async (request, response) => {

    let savedata = request.body

    if (!savedata) {
        const obj = {
            status: false,
            msg: "You must send all the data. Please check it. Data are required...!",
            _data: null
        }
        response.send(obj)
    }

    if (request.body) {
        if (request.file) {
            savedata.image = fileToDataUrl(request.file)
        }
    }

    try {

        const insertdata = new whyChooseUsModal(savedata)
        await insertdata.save().then((result) => {
            const output = {
                status: true,
                msg: "Record Inserted...!",
                image_path: "http://localhost:8000/upload/why-choose-us/image/",
                _data: result,
            };
            response.send(output);
        }).catch((error) => {
            const output = {
                status: false,
                msg: "Something went wrong...!",
                _data: error,
            };
            response.send(output);
        });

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

exports.view = async (request, response) => {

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

    var total_records = await whyChooseUsModal.find(filter).countDocuments();
    var total_pages = Math.ceil(total_records / limit);
    if (request.body != undefined) {
        var current_page = request.body.page ? request.body.page : current_page;
        var limit = request.body.limit ? request.body.limit : limit;
        var skip = (current_page - 1) * limit;
    }

    try {
        await whyChooseUsModal.find(filter).skip(skip).limit(limit)
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "Record found...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/why-choose-us/image/",
                    pagination: {
                        total_page: total_pages,
                        totalRecords: total_records,
                        page: current_page
                    }
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "No data found...!",
                    _data: null
                }
                response.send(obj)
            })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Somethng went wrong...!",
            _data: null,
            errormsg: error
        }
        response.send(obj)
    }
}

exports.update = async (request, response) => {

    await whyChooseUsModal
        .updateOne(
            {
                _id: request.params.id,
            },
            {
                $set: request.body,
            }
        )
        .then((result) => {
            const output = {
                status: true,
                msg: "Record Updated Successfully...!",
                _data: result,
            };
            response.send(output);
        })
        .catch(() => {
            const output = {
                status: false,
                msg: "Something went wrong",
                _data: null,
            };
            response.send(output);
        });

}

exports.changeStatus = async (request, response) => {
    await whyChooseUsModal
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

exports.details = async (request, response) => {

    try {

        await whyChooseUsModal.findById(request.body.id).then((result) => {
            const obj = {
                status: true,
                msg: "Record found Successfully...!",
                _data: result,
                imagepath: "http://localhost:8000/upload/why-choose-us/image/"
            }
            response.send(obj)
        }).catch((error) => {
            const obj = {
                status: false,
                msg: "No Record found...!",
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

exports.destroy = async (request, response) => {

    try {
        await whyChooseUsModal.updateMany({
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