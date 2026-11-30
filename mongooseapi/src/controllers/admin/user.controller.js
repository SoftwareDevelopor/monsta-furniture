const userModel = require("../../models/User.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
require("dotenv").config()


function fileToDataUrl(file){
  if(!file || !file.buffer) return undefined
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
}

exports.register = async (req, res) => {
  // Guard: ensure req.body exists (when using multipart/form-data, multer fills fields on req.body)
  if (!req || !req.body) {
    return res.send({
      status: false,
      msg: "Missing request body",
      _data: [],
    });
  }

  var existingEmail = await userModel.findOne({
    email: req.body.email,
    deleted_at: "",
    role_type: "Admin",
  });
  if (existingEmail) {
    const output = {
      status: false,
      msg: "Email already exists",
      _data: [],
    };
    return res.send(output);
  }

  const data = {
    name: req.body.name || "",
    email: req.body.email || "",
    role_type: "Admin",
    password: await bcrypt.hash(req.body.password, 10),
  };
console.log("43:- ",req.file)
  console.log("44:- ",req.files)
  
  if (req.files) {
    data.image = fileToDataUrl(req.files)
  }

  try {
    const insertdata = new userModel(data);
    const result = await insertdata.save();
    var token = jwt.sign({ userdata: result }, "123456"); //jwt is used to create a token for user authentication
    const output = {
      status: true,
      msg: "Register User !",
      token: token,
      image_path: "http://localhost:8000/upload/users/",
      _data: result,
    };
    return res.send(output);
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
    return res.send(output);
  }
};

exports.login = async (req, res) => {
  // Guard: ensure req.body exists
  if (!req || !req.body) {
    return res.send({ status: false, msg: "Missing request body", _data: [] });
  }

  const { email, password } = req.body;
  if (!email || !password) {
    return res.send({ status: false, msg: "email and password are required", _data: [] });
  }

  try {
    const existingEmail = await userModel.findOne({
      email: email,
      deleted_at: "",
      role_type: "Admin",
    });

    if (!existingEmail) {
      return res.send({ status: false, msg: "Email does not exists", _data: [] });
    }

    const isMatch = await bcrypt.compare(password, existingEmail.password);
    if (!isMatch) {
      return res.send({ status: false, msg: "Invalid password", _data: [] });
    }

    const token = jwt.sign({ userdata: existingEmail }, "123456");
    return res.send({
      status: true,
      msg: "Login Successfully !",
      token: token,
      image_path: "http://localhost:8000/upload/users/",
      _data: existingEmail,
    });
  } catch (error) {
    return res.status(500).send({ status: false, msg: "Something went wrong", _data: error });
  }
};

exports.viewProfile = async (req, res) => {
  let token = req.headers.authorization;
  if (!token) {
    return res.send({
      status: false,
      msg: "No Token Provided. So, Token is required",
      _data: [],
    });
  }

  try {
    token = token.split(" ")[1]; // Bearer <token> format in header is splitted to get only token part

    let decoded = jwt.verify(token, "123456");
    let userId = decoded.userdata._id;

    let userData = await userModel.findOne({ _id: userId, role_type: "Admin" });
    if (!userData) {
      return res.send({
        status: false,
        msg: "User not found",
        _data: [],
      });
    }
    const output = {
      status: true,
      msg: "User profile data",
      image_path: "http://localhost:8000/upload/users/",
      _data: userData,
    };
    return res.send(output);
  } catch (err) {
    return res.send({
      status: false,
      msg: "Failed to authenticate token !",
      _data: err,
    });
  }
};

exports.updateProfile = async (request, response) => {
  let token = request.headers.authorization;
  if (!token) {
    return response.send({
      status: false,
      msg: "No Token Provided. So, Token is required",
      _data: [],
    });
  }
  try {
    token = token.split(" ")[1]; // Bearer <token> format in header is splitted to get only token part

    let decoded = jwt.verify(token, "123456");
    let userId = decoded.userdata._id;

    let userData = await userModel.findOne({ _id: userId, role_type: "Admin" });
    if (!userData) {
      return response.send({
        status: false,
        msg: "User not found",
        _data: [],
      });
    }
    const updatedata = request.body;
    if (request.file) {
      updatedata.image = fileToDataUrl(request.file);
    }

    let userupdatedata = await userModel.updateOne(
      {
        _id: userId,
      },
      {
        $set: updatedata,
      }
    );

    const result = {
      _status: true,
      msg: "Profile updated successfully",
      image_path: "http://localhost:8000/upload/users/",
      _data: userupdatedata,
    };
    response.send(result);
  } catch (error) {
    const output = {
      status: false,
      msg: "Something went wrong",
      _data: error,
    };
    response.send(output);
  }
};

exports.changePassword = async (request, response) => {
  let token = request.headers.authorization;
  if (!token) {
    return response.send({
      status: false,
      msg: "No Token Provided. So, Token is required",
      _data: [],
    });
  }
  try {
    token = token.split(" ")[1]; // Bearer <token> format in header is splitted to get only token part
    let decoded = jwt.verify(token, "123456");
    let userId = decoded.userdata._id;
    var userData = await userModel.findOne({ _id: userId, role_type: "Admin" });
    if (!userData) {
      return response.send({
        status: false,
        msg: "User not found",
        _data: [],
      });
    }

    var currentPassword = request.body.current_password;
    var newPassword = request.body.new_password;
    var confirmPassword = request.body.confirm_password;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return response.send({
        status: false,
        msg: "current_password, new_password and confirm_password are required",
        _data: [],
      });
    }

    let verifypassword = await bcrypt.compare(
      currentPassword,
      userData.password
    );
    if (!verifypassword) {
      return response.send({
        status: false,
        msg: "Invalid current password",
        _data: [],
      });
    }

    if (currentPassword == newPassword) {
      return response.send({
        status: false,
        msg: "New password and Current password cannot be same",
        _data: [],
      });
    }

    if (newPassword != confirmPassword) {
      return response.send({
        status: false,
        msg: "New password and Confirm password must be same",
        _data: [],
      });
    }
    var Changedpassword = await bcrypt.hash(newPassword, 10);
    var userupdatedata = await userModel.updateOne(
      {
        _id: userId,
      },
      {
        $set: { password: Changedpassword },
      }
    );
    const result = {
      _status: true,
      msg: "Password changed successfully",
      _data: userupdatedata,
    };
    response.send(result);
  } catch (error) {
    return response.send({
      status: false,
      msg: "Failed to authenticate token !",
      _data: [],
    });
  }
};

exports.forgotPassword = async (request, response) => {
  let email = request.body.email;
  let userData = await userModel.findOne({
    email: email,
    deleted_at: "",
    role_type: "Admin",
  });
  if (!userData) {
    return response.send({
      status: false,
      msg: "Email does not exists",
      _data: [],
    });
  }

  if (!email) {
    return response.send({
      status: false,
      msg: "Oops ! Email is not found. So, Email is required",
      _data: [],
    });
  }

  var token = jwt.sign({ userdata: userData }, "123456", { expiresIn: "1h" }); //token will expire in 1 hour

  var transport = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL, // generated ethereal user
      pass: process.env.PASSWORD, // generated ethereal password
    },
  });
  var mailOptions = {
    from: process.env.EMAIL,
    to: email,
    subject: "Node Project - Reset Password Link",
    html: `<p>Click <a href="https://adminpanel-jade-two.vercel.app/reset-password?token=${token}">here</a> to reset your password. This link will expire in 1 hour.</p>`,
  };
  await transport.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error)
      return response.send({
        status: false,
        msg: "Email sending Error.",
        _data: error,
      });
    } else {
      
      return response.send({
        status: true,
        msg: "Forgot password process initiated. Please check your email.",
        _data: [],
        token:token
      });
    }
  });
};

exports.resetPassword = async (request, response) => {
  var token = request.headers.authorization;
  if (!token) {
    return response.send({
      status: false,
      msg: "No Token Provided. So, Token is required",
      _data: [],
    });
  }
  try {
    token = token.split(" ")[1]; // Bearer <token> format in header is splitted to get only token part
    let decoded = jwt.verify(token, "123456");
    let userId = decoded.userdata._id;
    var userData = await userModel.findOne({ _id: userId, role_type: "Admin" });
    if (!userData) {
      return response.send({
        status: false,
        msg: "User not found",
        _data: [],
      });
    }
    var newPassword = request.body.new_password;
    var confirmPassword = request.body.confirm_password;
    if (!newPassword || !confirmPassword) {
      return response.send({
        status: false,
        msg: "new_password and confirm_password are required",
        _data: [],
      });
    }
    if (newPassword != confirmPassword) {
      return response.send({
        status: false,
        msg: "New password and Confirm password must be same",
        _data: [],
      });
    }
    var Changedpassword = await bcrypt.hash(newPassword, 10);
    var userupdatedata = await userModel.updateOne(
      {
        _id: userId,
      },
      {
        $set: { password: Changedpassword },
      }
    );
    const result = {
      status: true,
      msg: "Password reset successfully",
      _data: userupdatedata,
    };
    response.send(result);
  } catch (error) {
    return response.send({
      status: false,
      msg: "Failed to authenticate token or Token may be expired!",
      _data: [],
    });
  }
};
