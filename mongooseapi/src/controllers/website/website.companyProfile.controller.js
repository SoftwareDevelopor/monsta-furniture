const express = require("express")
const mongoose = require("mongoose")
const Company = require("../../models/Company-Profile")

require('dotenv').config()

exports.viewWebsiteCompanyProfile = async (request, response) => {
    try {
        await Company.findOne({ name: request.body.name, deleted_at: "", status: false })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "This company is available...!",
                    _data: result,
                    imagepath: "http://localhost:8000/upload/company-profile-image/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "This company does not available..!",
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