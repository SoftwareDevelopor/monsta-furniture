const subsubcategorymodal = require("../../models/SubSubCategory")

exports.viewWebsiteSubSubCategory = async (request, response) => {

    let deletedSubSubCategories = await subsubcategorymodal.find({ deleted_at: "" })
    if (!deletedSubSubCategories) {
        const obj = {
            status: false,
            msg: "All these sub sub categories are already deleted...!",
            _data: null
        }
        response.send(obj)
    }
    // { parent_category_id: request.body.parentCategoryId, sub_category_id: request.body.subCategoryId }
    try {
        await subsubcategorymodal.find().sort({ order: "ascending" }).populate("parent_category_id").populate("sub_category_id").populate("product_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All sub sub categories with parent category & sub category are found...!",
                    _data: result
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All sub sub categories with parent category & sub category are not found...!",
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

exports.websiteSubSubCategoryProductsDetails=async(request,response)=>{
    try {
        await subsubcategorymodal.findOne({slug:request.body.slug,deleted_at:"",status:true}).populate("parent_category_id").populate("product_ids").populate("sub_category_id")
        .then((result)=>{
            const obj={
                status:true,
                msg:"All these products with this sub-sub-category is available...!",
                _data:result,
                imagepath:"http://localhost:8000/upload/product/"
            }
            response.send(obj)
        }).catch(()=>{
            const obj={
                status:false,
                msg:"No Products are available with this sub-sub-category...!",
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