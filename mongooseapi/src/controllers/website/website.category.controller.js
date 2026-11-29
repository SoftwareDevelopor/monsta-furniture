const express = require("express")
const mongoose = require("mongoose")
const categorymodal = require("../../models/Category")
require("dotenv").config()

exports.viewWebsiteCategories = async (request, response) => {
    let deletedCategories = await categorymodal.find({ deleted_at: "" })
    if (!deletedCategories) {
        const obj = {
            status: false,
            msg: "These categories are already deleted...!",
            _data: null
        }
        response.send(obj)
    }
    try {
        await categorymodal.find().sort({ order: "ascending" })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these categories are found successfully...!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these categories does not found...!",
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