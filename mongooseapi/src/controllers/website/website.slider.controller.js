const express = require("express")
const mongoose = require("mongoose")
const SliderModel = require("../../models/Slider")
require("dotenv").config()

exports.view = async (request, response) => {
    try {
        await SliderModel.find().sort({order:"asc"})
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "Sliders found Successfully...!",
                    _data: result,
                    imagepath: "http://localhost:8000/upload/slider/"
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
            msg: "Something went wrong...!",
            _data: null,
            errormsg:error
        }
        response.send(obj)
    }
}