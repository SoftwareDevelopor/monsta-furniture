const express = require("express")
const mongoose = require("mongoose")
const subcategorymodal = require("../../models/SubCategory")
require("dotenv").config()

exports.viewwebsitesubcategories = async (request, response) => {

    let deletedSubCategories = await subcategorymodal.find({ deleted_at: "" })
    if (!deletedSubCategories) {
        const obj = {
            status: false,
            msg: "All these sub categories are already deleted...!",
            _data: null
        }
        response.send(obj)
    }
    try {
        await subcategorymodal.find().sort({ order: "ascending" })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these sub-categories are available...!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these sub-categories does not found...!",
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