const multer=require("multer")
const {CloudinaryStorage} = require("multer-storage-cloudinary")
const cloudinary = require("./cloudinary.js")
const path=require("path")

const createfolder=(folder)=>{
    const storage= new CloudinaryStorage({
        cloudinary,
        params:async(req,file)=>{
            const uniqueSuffix=Math.random().toString(36).substring(2,8)
            const imagepath=path.extname(file.originalname)

            return {
                folder: `upload/${folder}`,
                public_id:`${file.fieldname}-${uniqueSuffix}` + `${imagepath}`,
                allowed_formats: ["jpg","jpeg","png","webp"]
            }
        }
    })
    return multer({storage: storage})
}

module.exports = createfolder