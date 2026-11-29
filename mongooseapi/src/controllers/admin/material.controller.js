const Material = require("../../models/Material");

exports.create = async (request, response) => {
  try {
    const insertdata = new Material(request.body);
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
  var condition = {
    deleted_at: null
  };


  current_page = request.body.page ? parseInt(request.body.page) : 1;

  var skip = (current_page - 1) * 10

  var limit = 10
  
  var total_records = await Material.find(condition).countDocuments();
  var total_pages = Math.ceil(total_records / limit)

  //sorting by order in ascending order using .sort({order: 'asc'})
  //if we want to again sort the items in ascending order so that the latest added item will be on top if the two or more items having the same orders. Then using the sort method again on what basis of sorting them.
  //(most important concept) there must be always sorting them on the basis of order first then on the basis of _id in descending order.
  await Material
    .find(condition).skip(skip).limit(limit)
    .sort({ order: "asc" })
    .sort({ _id: "desc" })
    .then((result) => {
      if (result.length > 0) {
        const obj = {
          status: true,
          msg: "Record Fetched !",
          _data: result,
          pagination: {
            current_page: request.body.page,
            total_records: total_records,
            total_pages: total_pages,
            limit: limit
          }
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
  await Material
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
        msg: "Record Updated !",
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

exports.changeStatus = async (request, response) => {
  await Material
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

exports.destroy = async (request, response) => {
  await Material
    .updateOne(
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

exports.details = async (request, response) => {
  await Material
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
