const cloudinary=require("cloudinary").v2
require("dotenv").config()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME ,
    cloud_api_key: process.env.CLOUDINARY_CLOUD_API_KEY , 
    cloud_secret_api_key: process.env.CLOUDINARY_CLOUD_SECRET_API_KEY
})
console.log(process.env.CLOUDINARY_CLOUD_NAME ,
    "cloud_api_key": process.env.CLOUDINARY_CLOUD_API_KEY , 
    "cloud_secret_api_key": process.env.CLOUDINARY_CLOUD_SECRET_API_KEY)

module.exports = cloudinary
