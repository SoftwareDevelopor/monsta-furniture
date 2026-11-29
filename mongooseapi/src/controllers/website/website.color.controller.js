const colormodal = require("../../models/Color")

require("dotenv").config()


exports.viewAllWebsiteColors=async(request,response)=>{

    let deletedColor=await colormodal.find({deleted_at:""})
    if(!deletedColor){
        const obj={
            status:false,
            msg:"All these color are deleted already...!",
            _data:null
        }
        response.send(obj)
    }
    try {
        await colormodal.find({deleted_at:""}).sort({order:"ascending"})
        .then((result)=>{
            const obj={
                status:true,
                msg:"All these colors are available...!",
                _data:result
            }
            response.send(obj)
        }).catch(()=>{
            const obj={
                status:false,
                msg:"Finding error...!",
                _data:null
            }
            response.send(obj)
        })
    } catch (error) {
        const obj={
            status:false,
            msg:"Something went wrong...!",
            _data:null
        }
        response.send(obj)
    }
}