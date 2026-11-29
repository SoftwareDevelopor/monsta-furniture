const Company = require("../../models/Company-Profile")
const url = require("url")

require("dotenv").config()

function fileToDataUrl(file){
  if(!file || !file.buffer) return undefined
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
}

exports.createCompany = async (request, response) => {

    if (!request || !request.body) {
        const obj = {
            status: false,
            msg: "Please fill the details...!",
            _data: null
        }
        response.send(obj)
    }

    let existingCompany = await Company.findOne({ name: request.body.name, deleted_at: "" })
    if (existingCompany) {
        const obj = {
            status: false,
            msg: "This Company is already existed...!",
            _data: null
        }
    }

    if (request.body.company_website) {
        let q = url.parse(request.body.company_website, true)
        if (q.protocol == "https:") {
            request.body.company_website = request.body.company_website
        }
    }
    let data = request.body

    if (request.file) {
        data.company_logo = fileToDataUrl(request.file)
    }

    try {
        const insertdata = await Company(data)
        const savedata = await insertdata.save()
        const obj = {
            status: true,
            msg: "Welcome.. You register to this Company. I hope it will definitely grow..!",
            _data: savedata,
            imagepath: "http://localhost:8000/upload/company-profile-image/"
        }
        response.send(obj)

    } catch (error) {
        console.log(error)
        const obj = {
            status: false,
            msg: "Something went wrong...!",
            _data: null,
            errormsg: error
        }
        response.send(obj)
    }
}

exports.CompanyDetails = async (request, response) => {
    try {
        await Company.findOne({ name: request.body.name, deleted_at: "" })
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "This Company is available...!",
                    _data: result,
                    imagepath: "http://localhost:8000/upload/company-profile-image/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "This Company does NOT exist...!",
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

// HCTpfSVx1oGnaxARgTck	

exports.updateCompanyDetails = async (request, response) => {
    try {

        if (request.body.company_website) {
            let q = url.parse(request.body.company_website, true)
            if (q.protocol == "https:") {
                request.body.company_website = request.body.company_website
            }
            else {
                request.body.company_website = ""
            }
        }
        let data = request.body
        if (request.file) {
            data.company_logo = fileToDataUrl(request.file)
        }
        await Company.findOneAndUpdate(
            {
                name: request.params.name,
            },
            {
                $set: data
            }
        ).then((res) => {
            const obj = {
                status: true,
                msg: "This Company with the name Updated Successfully...!",
                _data: res
            }
            response.send(obj)
            // console.log(res)
        }).catch(() => {
            const obj = {
                status: false,
                msg: "This Company with the name does not exists...!",
                _data: null
            }
            response.send(obj)
        })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Somethig went wrong...!",
            _data: null,
            errormag: error
        }
        response.send(obj)
    }
}

exports.CompanyStatus = async (request, response) => {
    try {
        await Company.updateOne(
            {
                name:request.body.name,
            },
            {
                $set:{
                    status:request.body.status,
                },
            }
        ).then((result)=>{
            const obj={
                status:true,
                activatemsg:"Company is Active now successfully...!",
                deactivatemsg:"Company is Deactivated Successfully...!",
                _data:result
            }
            response.send(obj)
        }).catch(()=>{
            const obj={
                status:false,
                msg:"This company does not found...!",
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

exports.destroyCompany=async(request,response)=>{
    let deletedcompany=await Company.findOne({name:request.body.name,deleted_at:""})
    if(!deletedcompany){
        const obj={
            status:false,
            msg:"Your Company is already deleted...!",
            _data:null
        }
        response.send(obj)
    }
    try {
        await Company.updateOne(
            {
                name:request.body.name,
                deleted_at:""
            },{
                $set:{
                    deleted_at: new Date()
                }
            }
        ).then((result)=>{
            const obj={
                status:true,
                msg:"Company is deleted now successfully...!",
                _data:result
            }
            response.send(obj)
        }).catch(()=>{
            const obj={
                status:false,
                msg:"This company is not found...!",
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
        return response.send(obj)
    }
}