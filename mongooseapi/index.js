
const express = require("express");
const server = express();
const mongoose = require("mongoose");
const cors = require('cors');
require('dotenv').config()
const bodyParser = require("body-parser");

server.use(bodyParser.json())
server.use(express.json())
server.use(express.urlencoded({ extended: true }))
const coroption = {
  origin: [ process.env.ADMIN_FRONTEND_URL, process.env.WEBSITE_FRONTEND_URL],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}

server.use(cors(coroption))

server.get('/', (req, res) => {
  const obj = {
    status: true,
    msg: 'Welcome, Server is running !'
  }
  res.send(obj)
})

let dbConnectionPromise;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!dbConnectionPromise) {
        dbConnectionPromise = mongoose.connect(process.env.DB, {
            serverSelectionTimeoutMS: 10000
        }).catch((error) => {
            dbConnectionPromise = null;
            throw error;
        });
    }

    return dbConnectionPromise;
};

server.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);

        res.status(503).json({
            status: false,
            message: "Database connection failed"
        });
    }
});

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

const PORT = process.env.PORT || 8000;

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = server;
