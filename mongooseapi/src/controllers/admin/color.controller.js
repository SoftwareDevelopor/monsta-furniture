const colormodal = require("../../models/Color");

exports.create = async (request, response) => {
  let existedColorCode=await colormodal.findOne({code:request.body.code})
  if(existedColorCode){
    const obj={
      status:false,
      msg:"This Color Code is already existed...!",
      _data:null
    }
    response.send(obj)
  }
  try {
    const insertdata = new colormodal(request.body);
    await insertdata
      .save()
      .then((result) => {
        const output = {
          status: true,
          msg: "Record Inserted !",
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
  } catch (error) {
    var errormessages = [];
    for (let err in error.errors) {
      errormessages.push(error.errors[err].message);
    }
    const output = {
      status: false,
      msg: "Something went wrong",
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
        orCondition.push({ name: nameRegex }, { code: nameRegex });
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

  if (request.body.page) {
    current_page = request.body.page;
  }
  var skip = (current_page - 1) * 10;

  var limit = 12;

  var total_records = await colormodal.find(filter).countDocuments();
  var total_pages = Math.ceil(total_records / limit);
  // If the request body has pagination parameters, use them
  // Otherwise, use the default values defined above  
  if (request.body != undefined) {
    var current_page = request.body.page ? request.body.page : current_page;
    var limit = request.body.limit ? request.body.limit : limit;
    var skip = (current_page - 1) * limit;
  }

  await colormodal
    .find(filter)
    .skip(skip)
    .limit(limit)
    .sort({ _id: "desc" })
    .then((result) => {
      if (result.length > 0) {
        const obj = {
          status: true,
          msg: "Record Fetched !",
          paggination: {
            total_records: total_records,
            total_pages: total_pages,
            current_page: request.body.page || 1,
          },
          _data: result,
        };
        response.send(obj);
      } else {
        const obj = {
          status: false,
          msg: "No Record Found !",
          _data: result,
        };
        response.send(obj);
      }
    })
    .catch(() => {
      const obj = {
        status: false,
        msg: "Something went wrong !",
        _data: null,
      };
      response.send(obj);
    });
};

exports.update = async (request, response) => {
  await colormodal
    .updateOne(
      {
        _id: request.params.id,
      },
      {
        $set: request.body,
      }
    )
    .then((result) => {
      const output = {
        status: true,
        msg: "Record Inserted !",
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

exports.changeStatus = async (request, response) => {
  await colormodal
    .updateMany(
      {
        _id: {
          $in: request.body.id, // Assuming ids is an array of color IDs
        },
      },
      {
        $set: {
          status:request.body.status
          // status: {
          //   $not: request.body.status, // Toggle the status field
          // }, // Set the status field to the provided value
        },
      }
    )
    .then((result) => {
      const output = {
        status: true,
        msg: "Status Changes Successfully !",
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
  await colormodal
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
        msg: "Record Deleted...!",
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
  await colormodal
    .findById(request.body.id)
    .then((result) => {
      if (result) {
        const output = {
          status: true,
          msg: "Record Fetched !",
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
