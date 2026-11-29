
const Material = require("../../models/Material")
require("dotenv").config()

exports.viewWebsiteAllMaterials = async (request, response) => {
    let deletedmaterials = await Material.find({ deleted_at: "" })
    if (!deletedmaterials) {
        const obj = {
            status: false,
            msg: "All these materials are deleted..!",
            _data: null
        }
        response.send(obj)
    }
    try {
        await Material.find().sort({ order: "ascending" })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these materials are found successfully..!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "Finding error..!",
                    _data: null
                }
                response.send(obj)
            })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Something went wrong..!",
            _data: null,
            errormsg: error
        }
        response.send(obj)
    }
}