
const productmodal = require("../../models/Product")

require("dotenv").config()

exports.viewAllWebsiteProducts = async (request, response) => {

    var addCondition = [
        {
            deleted_at: "",
        },
    ];
    var orCondition;

    if (request.body != undefined) {

        if (request.body.sub_sub_category_ids != undefined) {
            if (request.body.sub_sub_category_ids != "") {
                orCondition={
                    sub_sub_category_ids:request.body.sub_sub_category_ids
                }
                addCondition.push(orCondition)
            }
        }
        if (request.body.material_ids != undefined) {
            if (request.body.material_ids != "" ) {
                orCondition ={ 
                    material_ids: request.body.material_ids 
                };
                addCondition.push(orCondition)
            }
        }
        if (request.body.color_ids != undefined) {
            if (request.body.color_ids != "") {
                orCondition={ color_ids: request.body.color_ids };
                addCondition.push(orCondition)
            }
        }
        if (request.body.sell_price != undefined) {
            if (request.body.sell_price != null) {
                orCondition={ sell_price: { $lte: Number(request.body.sell_price) } }
                addCondition.push(orCondition)
            }
        }
    }
    var filter
    if (addCondition.length > 0) {
        filter = { $and: addCondition };
    }
     else {
        filter = {};
    }
    var limit = 12;
    var total_records = await productmodal.find(filter).countDocuments();
    var total_pages = Math.ceil(total_records / limit);
    var current_page = request.body.page ? parseInt(request.body.page) : 1;
    var skip = (current_page - 1) * limit;

    try {
        await productmodal.find(filter).populate("material_ids").populate("color_ids").populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").skip(skip).limit(limit)
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these products are available...!",
                    _data: result,
                    paggination: {
                        total_records: total_records,
                        total_pages: total_pages,
                        current_page: current_page,
                    },
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "Finding error...!",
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

exports.productDetail = async (request, response) => {
    try {
        await productmodal.findOne({ slug: request.body.slug, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "Product Found Successfully...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "Product does not found...!",
                    _data: null
                }
                response.send(obj)
            })
    } catch (error) {
        const obj = {
            status: false,
            msg: "Somethig went wrong...!",
            _data: null,
            errormsg: error
        }
        response.send(obj)
    }
}

exports.findproductsbyupsell = async (request, response) => {
    try {
        await productmodal.find({ is_up_sell: true, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these products are upselling..!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these products are not up sell..!",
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

exports.findproductsbytoprated = async (request, response) => {

    try {
        await productmodal.find({ is_top_rated: true, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these products are top rated..!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these products are not top rated..!",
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

exports.findproductsbybestselling = async (request, response) => {
    try {
        await productmodal.find({ is_best_selling: true, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these best selling products are available...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these best selling products are NOT available...!",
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

exports.findproductsbyfeatured = async (request, response) => {
    try {
        await productmodal.find({ product_type: 1, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these featured products are available...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these featured products are not available...!",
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

exports.findproductsbynewarrivals = async (request, response) => {
    try {
        await productmodal.find({ product_type: 2, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these new arrivals products are available...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these new arrivals products are not available...!",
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

exports.findproductsbyonsale = async (request, response) => {
    try {
        await productmodal.find({ product_type: 3, deleted_at: "", status: false }).populate("parent_category_ids").populate("sub_category_ids").populate("sub_sub_category_ids").populate("material_ids").populate("color_ids")
            .then((result) => {
                const obj = {
                    status: true,
                    msg: "All these onsale products are available...!",
                    _data: result,
                    imagePath: "http://localhost:8000/upload/product/"
                }
                response.send(obj)
            }).catch(() => {
                const obj = {
                    status: false,
                    msg: "All these onsale products are not available...!",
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