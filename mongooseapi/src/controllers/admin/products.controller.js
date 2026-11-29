const slugify = require("slugify");
const productmodal = require("../../models/Product");
const category = require("../../models/Category.js");
const subsubcategory = require("../../models/SubSubCategory.js");
const material = require("../../models/Material.js");
const color = require("../../models/Color.js");
const subcategory = require("../../models/SubCategory.js");
const mongoose = require("mongoose")


function fileToDataUrl(file){
  if(!file || !file.buffer) return undefined
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
}

let generateSlugName = async (Modal, Slug) => {
  let count = 0;
  let actualSlug = Slug;
  while (await Modal.findOne({ Slug })) {
    count++;
    actualSlug = `${Slug}-${count}`;
  }
  return actualSlug;
};

exports.create = async (request, response) => {
  const saveData = request.body;

  let slug = slugify(request.body.name, {
    replacement: "-",
    remove: undefined,
    lower: true,
    strict: true,
    locale: "vi",
    trim: true,
  });
  saveData.slug = await generateSlugName(productmodal, slug);

  if (request.files && request.files.image) {
    saveData.image = fileToDataUrl(request.files.image[0]);
  }
  if (request.files && request.files.images) {
    saveData.images = request.files.images.map((file) => fileToDataUrl(file));
  }
  try {

    const insertdata = new productmodal(saveData);
    await insertdata
      .save()
      .then(async (result) => {

        if (request.body.parent_category_ids) {
          await category.updateMany(
            {
              _id: request.body.parent_category_ids,
            },
            {
              $push: {
                product_ids: {
                  $each: [result._id],
                },
              },
            }
          );
        }

        if (request.body.sub_category_ids) {
          await subcategory.updateMany(
            {
              _id: request.body.sub_category_ids,
            },
            {
              $push: {
                product_ids: {
                  $each: [result._id],
                },
              },
            }
          );
        }

        if (request.body.sub_sub_category_ids) {
          await subsubcategory.updateMany(
            {
              _id: request.body.sub_sub_category_ids,
            },
            {
              $push: {
                product_ids: {
                  $each: [result._id],
                },
              },
            }
          );
        }

        if (request.body.material_ids) {
          await material.updateMany(
            {
              _id: request.body.material_ids,
            },
            {
              $push: {
                product_ids: {
                  $each: [result._id],
                },
              },
            }
          );
        }

        if (request.body.color_ids) {
          await color.updateMany(
            {
              _id: request.body.color_ids,
            },
            {
              $push: {
                product_ids: {
                  $each: [result._id],
                },
              },
            }
          );
        }

        const output = {
          status: true,
          msg: "Record Inserted !",
          image_path: "http://localhost:8000/upload/products/",
          _data: result,
        };
        response.send(output);
      })
      .catch((err) => {
        const output = {
          status: false,
          msg: "Something went wrong",
          _data: err,
        };
        console.log(err)
        response.send(output);
      });
  } catch (error) {
    var errormessages = [];
    for (let err in error.errors) {
      errormessages.push(error.errors[err].message);
    }
    const output = {
      status: false,
      msg: "Something went wrong",
      _data: error,
      errorMsg: errormessages,
    };
    response.send(output);
  }
};

exports.view = async (request, response) => {
  const addCondition = [
    {
      deleted_at: null,
    },
  ];

  const orCondition = [];

  if (request.body != undefined) {
    if (request.body.name != undefined && request.body.name != "") {
      var nameRegex = new RegExp(request.body.name, "i");
      orCondition.push({ name: nameRegex });
    }

    if (request.body.parent_category_ids != undefined && request.body.parent_category_ids != "") {
      orCondition.push({ parent_category_ids: request.body.parent_category_ids });
    }

    if (request.body.material_ids != undefined && request.body.material_ids != "") {
      orCondition.push({ material_ids: request.body.material_ids });
    }

    if (request.body.color_ids != undefined && request.body.color_ids != "") {
      orCondition.push({ color_ids: request.body.color_ids });
    }

    if (request.body.stocks != undefined && request.body.stocks != null) {
      orCondition.push({ stocks: request.body.stocks });
    }
  }
  var filter
  if (addCondition.length > 0) {
    filter = { $and: addCondition };
  } else {
    filter = {};
  }
  if (orCondition.length > 0) {
    filter.$or = orCondition;
  }

  var limit = 10;
  var total_records = await productmodal.find(filter).countDocuments();
  var total_pages = Math.ceil(total_records / limit);
  var current_page = request.body.page ? parseInt(request.body.page) : 1;
  var skip = (current_page - 1) * limit;

  await productmodal
    .find(filter)
    .populate("parent_category_ids")
    .populate("sub_category_ids")
    .populate("color_ids")
    .populate("material_ids")
    .populate("sub_sub_category_ids")
    .sort({ order: "asc" })
    .skip(skip)
    .limit(limit)
    .then((result) => {
      if (result.length > 0) {
        const obj = {
          status: true,
          msg: "Record Fetched !",
          paggination: {
            total_records: total_records,
            total_pages: total_pages,
            current_page: current_page,
          },
          image_path: "http://localhost:8000/upload/product/",
          _data: result,
        };
        response.send(obj);
      } else {
        const obj = {
          status: false,
          msg: "No Record Found !",
          _data: null,
        };
        response.send(obj);
      }
    })
    .catch((err) => {
      const obj = {
        status: false,
        msg: "Something went wrong !",
        _data: null,
        errormsg: err
      };
      response.send(obj);
    });
};

exports.update = async (request, response) => {
  const saveData = request.body;
  // console.log(request.files);

  let slug = slugify(request.body.name, {
    replacement: "-",
    remove: undefined,
    lower: true,
    strict: true,
    locale: "vi",
    trim: true,
  });
  saveData.slug = await generateSlugName(productmodal, slug);

  if (request.files && request.files.image) {
    saveData.image = fileToDataUrl(request.files.image[0]);
  }
  if (request.files && request.files.images) {
    saveData.images = request.files.images.map((file) => fileToDataUrl(file));
  }

  await productmodal
    .updateOne(
      {
        _id: request.params.id,
      },
      {
        $set: saveData,
      }
    )
    .then(async (result) => {
      await category.updateMany(
        {
          _id: request.body.parent_category_ids,
        },
        {
          $push: {
            product_ids: {
              $each: [result._id],
            },
          },
        }
      );

      await subcategory.updateMany(
        {
          _id: request.body.sub_category_ids,
        },
        {
          $push: {
            product_ids: {
              $each: [result._id],
            },
          },
        }
      );

      const output = {
        status: true,
        msg: "Record Updated Successfully !",
        _data: result,
      };
      response.send(output);
    })
    .catch((e) => {
      const output = {
        status: false,
        msg: `Something went wrong & ${e}`,
        _data: e,
      };
      response.send(output);
    });
};

exports.changeStatus = async (request, response) => {
  await productmodal
    .updateMany(
      {
        _id: {
          $in: request.body.id, // Assuming ids is an array of color IDs
        },
      },
      {
        $set: {
          status: request.body.status, // Toggle the status field // Set the status field to the provided value
        },
      }
    )
    .then((result) => {
      const output = {
        status: true,
        msg: "Status Changed Successfully !",
        _data: result,
      };
      response.send(output);
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong !",
        _data: null,
      };
      response.send(output);
    });
};

exports.destroy = async (request, response) => {
  await productmodal
    .updateMany(
      {
        // used to soft delete the record by passing the array of ids.
        _id: {
          $in: request.body.id, // Assuming ids is an array of color IDs
        },
      },
      {
        $set: {
          deleted_at: new Date(), // Set the deleted_at field to the current date
        },
      }
    )
    .then((result) => {
      const output = {
        status: true,
        msg: "Record Deleted !",
        _data: result,
      };
      response.send(output);
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong",
        _data: null,
      };
      response.send(output);
    });
};

exports.details = async (request, response) => {
  await productmodal
    .findById(request.body.id)
    .then((result) => {
      if (result) {
        const output = {
          status: true,
          msg: "Record Fetched !",
          image_path: "http://localhost:8000/upload/product/",
          _data: result,
        };
        response.send(output);
      } else {
        const output = {
          status: false,
          msg: "No Record found !",
          _data: result,
        };
        response.send(output);
      }
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong",
        _data: null,
      };
      response.send(output);
    });
};

exports.product_details = async (request, response) => {
  await productmodal
    .findById(request.body.id)
    .populate("parent_category_ids")
    .populate("sub_category_ids")
    .populate("color_ids")
    .populate("material_ids")
    .populate("sub_sub_category_ids")
    .then((result) => {
      if (result) {
        const output = {
          status: true,
          msg: "Record Fetched !",
          image_path: "http://localhost:8000/upload/product/",
          _data: result,
        };
        response.send(output);
      } else {
        const output = {
          status: false,
          msg: "No Record found !",
          _data: result,
        };
        response.send(output);
      }
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong",
        _data: null,
      };
      response.send(output);
    });
};
