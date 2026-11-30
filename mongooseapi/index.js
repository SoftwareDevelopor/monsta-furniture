const bodyParser = require("body-parser");
const express = require("express");
const server = express();
const mongoose = require("mongoose");
const cors = require('cors');
const connectDB = require("./src/config/db.js");
require('dotenv').config()

server.use(express.json())
server.use(bodyParser.json())
server.use(express.urlencoded({ extended: true }))
const coroption = {
  origin: process.env.ADMIN_FRONTEND_URL || process.env.WEBSITE_FRONTEND_URL ,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}
server.use(cors(coroption))

server.get('/', (req, res) => {
  res.send('Welcome, Server is running !')
})

server.use('/upload/categories', express.static('upload/categories'))
server.use('/upload/sub-categories', express.static('upload/sub-categories'))
server.use('/upload/sub-sub-categories', express.static('upload/sub-sub-categories'))
server.use('/upload/product', express.static('upload/products'))
server.use('/upload/users', express.static('upload/users'))
server.use('/upload/slider', express.static('upload/slider'))
server.use('/upload/why-choose-us/image', express.static('upload/why-choose-us/image'))
server.use('/upload/testimonial', express.static('upload/testimonial'))
server.use('/upload/company-profile-image', express.static('upload/company-profile-image'))

//Admin Routes
require('./src/routes/admin/color.routes.js')(server)

require('./src/routes/admin/material.routes.js')(server)

require('./src/routes/admin/categories.routes.js')(server)

require('./src/routes/admin/products.routes.js')(server)

require('./src/routes/admin/subcategories.routes.js')(server)

require('./src/routes/admin/subsubcategories.routes.js')(server)

require('./src/routes/admin/user.routes.js')(server)

require('./src/routes/admin/whyChooseUs.routes.js')(server)

require('./src/routes/admin/contactenquiry.routes.js')(server)

require('./src/routes/admin/newsletter.routes.js')(server)

require('./src/routes/admin/slider.routes.js')(server)

require('./src/routes/admin/faq.routes.js')(server)

require('./src/routes/admin/order.routes.js')(server)

require('./src/routes/admin/testimonial.routes.js')(server)

require('./src/routes/admin/company-profile.routes.js')(server)

//Website Routes

require('./src/routes/website/website.user.routes.js')(server)

require('./src/routes/website/website.companyProfile.routes.js')(server)

require('./src/routes/website/website.contactenquiry.routes.js')(server)

require('./src/routes/website/website.slider.routes.js')(server)

require('./src/routes/website/website.newsletter.routes.js')(server)

require('./src/routes/website/website.faq.routes.js')(server)

require('./src/routes/website/website.category.routes.js')(server)

require('./src/routes/website/website.order.routes.js')(server)

require('./src/routes/website/website.subcategory.routes.js')(server)

require('./src/routes/website/website.subsubcategory.routes.js')(server)

require('./src/routes/website/website.materials.routes.js')(server)

require('./src/routes/website/website.color.route.js')(server)

require('./src/routes/website/website.products.routes.js')(server)

require('./src/routes/website/website.testimonial.routes.js')(server)

server.use(async (req, res, next) => {

    if (!process.env.VERCEL) {
      await connectDB().then(() => {
        server.listen(8000, () => {
          console.log("Server is Connected Successfully...!")
        })
      }).catch((error) => {
        console.log(error)
        console.log("Server Connection is lost...!")
      })
    }
  else{
    console.log("Server is connected and running on vercel..!")
  }
);

module.exports = server;
