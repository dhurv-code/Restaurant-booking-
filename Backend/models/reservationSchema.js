import mongoose from "mongoose";
import validator from "validator";

const reservationSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:[3,"first name must contain at least 3 character"],
        maxLenght:[26,"first name cannot exceed 26 characters"],

    },
    lastName:{
        type:String,
        required:true,
        minLength:[3,"first name must contain at least 3 character"],
        maxLenght:[26,"first name cannot exceed 26 characters"],

    },
    email:{
        type:String,
        required:true,
        validate:[validator.isEmail,"provide a valid email"]

    },
    phone:{
        type:String,
        required:true,
        minLength:[10,"Phone number cannot exceed 10 numbers!"],
        maxLenght:[10,"Phone number cannot exceed 10 numbers!"],
    },
    time:{
        type:String,
        required:true,
    },
    date:{
        type:String,
        required:true,
    },
})

export const Reservation=mongoose.model("Reservation",reservationSchema)