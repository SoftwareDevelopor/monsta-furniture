const FAQmodel = require("../../models/FAQ")
require("dotenv").config()

exports.createfaqs = async (request, response) => {
    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "Data are required. Please fill all the data...!",
            _data: null
        }
        response.send(obj)
    }

    let existingFAQ = await FAQmodel.findOne({ question: request.body.question, deleted_at: "" })
    if (existingFAQ) {
        const obj = {
            status: false,
            msg: "This question and answer is already existed...!",
            _data: null
        }
        response.send(obj)
    }
    try {
        const insertdata = await FAQmodel(request.body)
        await insertdata.save()
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "FAQ with answer inserted Successfully...!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "Error comes while inserting the data...!",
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

exports.viewfaqs = async (request, response) => {
    let addCondition = [
        {
            deleted_at: ""
        }
    ]
    let orCondition = []
    if (request.body != undefined) {
        if (request.body.question != "" || request.body.question) {
            var questionRegex = new RegExp(request.body.question, "i")
            orCondition.push({ question: questionRegex })
        }
        if (request.body.answer != "" || request.body.answer != undefined) {
            var answerRegex = new RegExp(request.body.answer, "i")
            orCondition.push({ answer: answerRegex })
        }
    }
    let current_page = 1
    let limit = request.body.limit ? request.body.limit : 15
    let page = request.body.page ? request.body.page : current_page
    let skip = (current_page - 1) * limit

    if (addCondition.length > 0) {
        var filter = { $and: addCondition }
    }
    else {
        var filter = {}
    }
    if (orCondition.length > 0) {
        filter.$or = orCondition;
    }
    let total_records = await FAQmodel.find(filter).countDocuments()
    let total_pages = Math.ceil(total_records / limit)
    try {
        await FAQmodel.find(filter).skip(skip).limit(limit)
            .then((result) => {

                const obj = {
                    status: true,
                    msg: "FAQs with answer found Successfully...!",
                    _data: result,
                    pagination: {
                        page: page,
                        total_page: total_pages,
                        total_record: total_records
                    }
                }
                response.send(obj)

            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "FAQs with answer does not found...!",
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

exports.updatefaqs = async (request, response) => {
    if (!request.body) {
        const obj = {
            status: false,
            msg: "Question or Answer must be filled in the input box...!",
            _data: null
        }
        response.send(obj)
    }
    try {
        await FAQmodel.updateOne(
            {
                _id: request.params.id
            },
            {
                $set: request.body
            }
        ).then((result) => {
            const obj = {
                status: true,
                msg: "FAQ Question or Answer are Updated Successfully...!",
                _data: result,
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "Error coms while updating...!",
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

exports.detailfaqs = async (request, response) => {
    try {
        await FAQmodel.findById(request.body.id)
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "FAQ Question & Answer Found Successfully...!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "FAQ Question & Answer Not Found...!",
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

exports.changeStatusFAQs = async (request, response) => {

    try {
        await FAQmodel.updateMany(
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
                msg: "FAQ Status Changed Successfully...!",
                _data: result
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "FAQ Status does not changed...!",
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

exports.deletefaqs = async (request, response) => {

    try {
        await FAQmodel.updateMany(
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
                msg: "FAQs Deleted Successfully...!",
                _data: result
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "FAQs does not Deleted...!",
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