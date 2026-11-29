const express = require("express")
const OrderModel = require("../../models/Order")
require("dotenv").config()

exports.viewAdminAllOrders = async (request, response) => {
    try {
        await OrderModel.find().populate("user_id").then((result) => {
            const obj = {
                status: true,
                msg: "Orders are found...!",
                _data: result
            }
            response.send(obj)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "Order does not found..!",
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

exports.changeOrderStatus = async (request, response) => {
    try {
        await OrderModel.updateOne(
            {
                order_id: request.body.order_id
            },
            {
                $set:{
                    order_status: request.body.order_status
                }
            }
        ).then((result)=>{
            const obj={
                status:true,
                msg:"Order Status Changed Successfully...!",
                _data:result
            }
            response.send(obj)
        }).catch(()=>{
            const obj={
                status:false,
                msg:"Order Status Change Not Successfully...!",
                _data:null
            }
            response.send(obj)
        })
    } catch (error) {
        const obj={
            status:false,
            msg:"Something went wrong...!",
            _data:null,
            errormsg:error
        }
        response.send(obj)
    }
}