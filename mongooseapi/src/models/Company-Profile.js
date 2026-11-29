const mongoose = require('mongoose')

const CompanyProfileSchema = new mongoose.Schema({
    name: {
        type: String,
        default: "",
        validate: {
            validator: async function (v) {
                const count = await this.constructor.findOne({ name: v });
            },
            message: (props) => `${props.value} already exists!`,
        },
    },
    company_logo: {
        type: String,
        default: ""
    },
    email: {
        type: String,
        default: "",
        match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    },
    mobile_number: {
        type: Number,
        default: 7061352871,
        match: /^[0-9]{6,15}$/
    },
    village: {
        type: String,
        default: ""
    },
    post_office:{
        type:String,
        default:""
    },
    district:{
        type:String,
        default:""
    },
    PIN_Code:{
        type:Number,
        default:null
    },
    state:{
        type:String,
        default:""
    },
    country:{
        type:String,
        default:""
    },
    company_size:{
        type:Number,
        default:0     
        // 0 -> 0-100   1->100-200      2->200-300      3->300-400      4->400-500    5->500-600
    },
    gstin:{
        type:String,
        default:""
    },
    taxid:{
        type:String,
        default:""
    },
    company_industry:{
        type:String,
        default:""
    },
    company_website:{
        type:String,
        default:""
    },
    company_type:{
        type:String,
        default:"Private Limited"
    },
    status: {
        type: Boolean,
        default: false
    },
    order: {
        type: Number,
        default: 0
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    updated_at: {
        type: Date,
        default: Date.now
    },
    deleted_at: {
        type: Date,
        default: ""
    },
})

const Company = mongoose.model("CompanyProfile", CompanyProfileSchema)
module.exports = Company