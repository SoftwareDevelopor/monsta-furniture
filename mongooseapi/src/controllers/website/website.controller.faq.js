const express = require("express")
const mongoose = require("mongoose")
const FAQmodel = require("../../models/FAQ")
require("dotenv").config()

exports.viewWebsiteFAQs = async (request, response) => {
    try {
        await FAQmodel.find().sort({order:"ascending"})
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "FAQs with question and answer are found...!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "FAQs with question and answer does not found...!",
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