import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type : String,
        required : true,
        unique : true
    },
    password:{
        type : String,
        required : true
    },
    name:{
        type : String,
        required : true
    },
    role:{
        type : String,
        enum : ["student", "admin"],
        default : "student"
    },
    lastlogin:{
        type : Date,
        default : Date.now
    },
    isVerified:{
        type : Boolean,
        default : false
    },
    resetPasswordToken:String,
    resetPasswordExpires:Date,
    verificationToken:String,
    verificationTokenExpires:Date,
},{timestamps:true});


const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
