const subsubcategorymodal = require("../../models/SubSubCategory");
const subsubsubcategorymodal = require("../../models/SubSubCategory");
const slugify = require("slugify");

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
    replacement: "-", // replace spaces with replacement character, defaults to `-`
    remove: undefined, // remove characters that match regex, defaults to `undefined`
    lower: true, // convert to lower case, defaults to `false`
    strict: true, // strip special characters except replacement, defaults to `false`
    locale: "vi", // language code of the locale to use
    trim: true, // trim leading and trailing replacement chars, defaults to `true`
  });
saveData.slug=await generateSlugName(subsubcategorymodal,slug)
  if (request.file) {
    saveData.image = fileToDataUrl(request.file);
  }
  try {
    const insertdata = new subsubcategorymodal(saveData);
    await insertdata
      .save()
      .then((result) => {
        const output = {
          status: true,
          msg: "Record Inserted....!",
          _data: result,
        };
        response.send(output);
      })
      .catch(() => {
        const output = {
          status: false,
          msg: "Something went wrong....!",
          _data: null,
        };
        response.send(output);
      });
  } catch (error) {
    var errormessages = [];
    for (let err in error.errors) {
      errormessages.push(error.errors[err].message);
    }
    const output = {
      status: false,
      msg: "Something went wrong....!",
      _data: null,
      errorMsg: errormessages,
    };
    response.send(output);
  }
};

exports.view = async (request, response) => {
  // If you want to filter by status or any other field, you can modify the filter object
  const addCondition = [
    {
      deleted_at: null,
    },
  ];

  const orCondition = [];

  if (request.body != undefined) {
    if (request.body.name != undefined) {
      if (request.body.name != "") {
        var nameRegex = new RegExp(request.body.name, "i"); // 'i' for case-insensitive
        orCondition.push({ name: nameRegex });
      }
    }
    if (request.body.parent_category_id != undefined) {
      if (request.body.parent_category_id != "") {
        addCondition.push({
          parent_category_id: request.body.parent_category_id,
        });
      }
    }
    if (request.body.sub_category_id != undefined) {
      if (request.body.sub_category_id != "") {
        addCondition.push({
          sub_category_id: request.body.sub_category_id,
        });
      }
    }
  }

  if (addCondition.length > 0) {
    var filter = { $and: addCondition };
  } else {
    var filter = {};
  }

  if (orCondition.length > 0) {
    filter.$or = orCondition;
  }
  //sorting by order in ascending order using .sort({order: 'asc'})
  //if we want to again sort the items in ascending order so that the latest added item will be on top if the two or more items having the same orders. Then using the sort method again on what basis of sorting them.
  //(most important concept) there must be always sorting them on the basis of order first then on the basis of _id in descending order.

  var current_page = 1;
  var skip = (current_page - 1) * 10;

  var limit = 10;

  var total_records = await subsubcategorymodal.find(filter).countDocuments();
  var total_pages = Math.ceil(total_records / limit);
  // If the request body has pagination parameters, use them
  // Otherwise, use the default values defined above
  if (request.body != undefined) {
    var current_page = request.body.page ? request.body.page : current_page;
    var limit = request.body.limit ? request.body.limit : limit;
    var skip = (current_page - 1) * limit;
  }

  await subsubcategorymodal
    .find(filter) //.select() is used to get the desired or required key from the whole object.
    .populate("parent_category_id") //populate is used to give the object of another collection table.
    .populate("product_ids").populate("sub_category_id")
    .skip(skip)
    .limit(limit)
    .sort({ _id: "desc" })
    .then((result) => {
      if (result.length > 0) {
        const obj = {
          status: true,
          msg: "Record Fetched....!",
          paggination: {
            total_records: total_records,
            total_pages: total_pages,
            current_page: request.body.page || 1,
          },
          image_path: "http://localhost:8000/upload/sub-sub-categories/",
          _data: result,
        };
        response.send(obj);
      } else {
        const obj = {
          status: false,
          msg: "No Record Found....!",
          _data: result,
        };
        response.send(obj);
      }
    })
    .catch((error) => {
      console.log(error)
      const obj = {
        status: false,
        msg: "Something went wrong....!",
        _data: null,
      };
      response.send(obj);
    });
};


exports.viewAllSubSubCat = async (request, response) => {
  
  await subsubcategorymodal
    .find({deleted_at:""})
    .sort({ _id: "desc" })
    .then((result) => {
      if (result.length > 0) {
        const obj = {
          status: true,
          msg: "Record Fetched....!",
          _data: result,
        };
        response.send(obj);
      } else {
        const obj = {
          status: false,
          msg: "No Record Found....!",
          _data: null,
        };
        response.send(obj);
      }
    })
    .catch((error) => {
      const obj = {
        status: false,
        msg: "Something went wrong....!",
        _data: null,
        errormsg:error
      };
      response.send(obj);
    });
};


exports.update = async (request, response) => {
  let saveData = request.body;
  if (request.file) {
    saveData.image = fileToDataUrl(request.file);
  }
  await subsubcategorymodal
    .updateOne(
      {
        _id: request.params.id,
      },
      {
        $set: saveData,
      }
    )
    .then((result) => {
      const output = {
        status: true,
        msg: "Record Updated Successfully....!",
        _data: result,
      };
      response.send(output);
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong....!",
        _data: null,
      };
      response.send(output);
    });
};

exports.changeStatus = async (request, response) => {
  await subsubcategorymodal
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
        msg: "Status Changed Successfully....!",
        _data: result,
      };
      response.send(output);
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong....!",
        _data: null,
      };
      response.send(output);
    });
};

exports.destroy = async (request, response) => {
  await subsubcategorymodal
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
        msg: "Record Deleted....!",
        _data: result,
      };
      response.send(output);
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong...!",
        _data: null,
      };
      response.send(output);
    });
};

exports.details = async (request, response) => {
  await subsubcategorymodal
    .findById(request.body.id).populate("parent_category_id").populate("sub_category_id")
    .then((result) => {
      if (result) {
        const output = {
          status: true,
          msg: "Record Fetched...!",
          image_path: "http://localhost:8000/upload/sub-sub-categories/",
          _data: result,
        };
        response.send(output);
      } else {
        const output = {
          status: false,
          msg: "No Record found....!",
          _data: result,
        };
        response.send(output);
      }
    })
    .catch(() => {
      const output = {
        status: false,
        msg: "Something went wrong...!",
        _data: null,
      };
      response.send(output);
    });
};
