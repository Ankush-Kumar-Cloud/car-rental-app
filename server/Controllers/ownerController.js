
import imagekit from "../configs/imageKit.js";
import Booking from "../models/booking.js";
import Car from "../models/car.js";
import user from "../models/user.js";
import fs, { access }  from 'fs'

import User from "../models/user.js";

export const changeRoleOwner = async (req, res) => {
  console.log("REQ.USER IS:", req.user);
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Not authorized"
      });
    }

    const { _id } = req.user;

    await User.findByIdAndUpdate(_id, { role: "owner" }); // ✅ FIXED

    res.status(200).json({
      success: true,
      message: "Now you can list car"
    });

  } catch (error) {
    console.log("CHANGE ROLE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// API to list car
export const addCar = async(req, res) =>{

  try{
    const {_id} = req.body;
    const carData = JSON.parse(req.body.carData);
    const imageFile = req.file;

    // upload Image to Imagekit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: '/cars'
    })

    // optimization from imagekit URL transformation
    var optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transfomation: [
        {width: '1280'}, //width resizing
        {quality: 'auto'}, // Auto Compression
        {format: 'webp'} //Convert to modern formate
      ]
    });

    const image = optimizedImageUrl;

    Car.create({...carData, owner: _id, image})
    res.json({success: true, message: "Car Added"})

  }catch(error){
    console.log(error)
    res.status(500).json({success: false, message: error.message})
  }
  
}



// API to List Owner Cars

export const getOwnerCars = async(req, res) =>{
  try {
    const {_id} = req.user;
    console.log('user id'+  _id);

    const cars = await Car.find({Owner: _id})
    if(!cars.length){
      return res.status(404).json({success: false, message: "No cars found for this owner"})
    }
    res.status(200).json({success: true, cars})
  } catch (error) {
    console.log(error)
    res.status(500).json({success: false, message: error.message})
  }
}


// API to toggle Car Availability
export const toggleCarAvailability = async(req, res) =>{
  try {
    const {_id} = req.user;
    const {carId} = req.body;
    const car = await Car.findById(carId);

    if(car.owner.toString() !== _id.toString()){
      res.status(404).json({success: false, message: "Unauthorised"})
    }

    car.isAvaliable = !car.isAvaliable
    car.save();

    res.json({success: true, message: "Availability Toggled"})
  } catch (error) {
    console.log(error)
    res.status(500).json({success: false, message: error.message})
  }
}


//API to delete a car

export const deleteCar = async(req, res) =>{
  try {
    const {_id} = req.user;
    const {carId} = req.body;
    const car = await Car.findById(carId);

    if(car.owner.toString() !== _id.toString()){
      res.status(404).json({success: false, message: "Unauthorised"})
    }

    car.owner = null;
    car.isAvaliable = false;
    car.save();

    res.json({success: true, message: "Removed Car"})
  } catch (error) {
    console.log(error)
    res.status(500).json({success: false, message: error.message})
  }
}



export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    const cars = await Car.find({ owner: _id });

    const bookings = await Booking.find({ owner: _id })
      .populate('car')
      .sort({ createdAt: -1 });

    const pendingBookins = await Booking.find({
      owner: _id,
      status: "pending"
    });

    const completedBooking = await Booking.find({
      owner: _id,
      status: "confirmed"
    });

    // ✅ Calculate revenue
    let monthlyRevenue = 0;

    for (let booking of bookings) {
      if (booking.status === 'confirmed') {
        monthlyRevenue += booking.price;
      }
    }

    const dashboardData = {
      totalCars: cars.length,
      totalBooking: bookings.length,
      pendingBookings: pendingBookins.length,
      completeBookings: completedBooking.length,
      recentbookings: bookings.slice(0, 3),
      monthlyRevenue
    };

    res.status(200).json({
      success: true,
      dashboardData
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// API to update user Image

export const updateUserImage = async(req, res) =>{
  try {
    
    const {_id} = req.user;


    const imageFile = req.file;

    // upload Image to Imagekit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: '/users'
    })

    // optimization from imagekit URL transformation
    var optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transfomation: [
        {width: '400'}, //width resizing
        {quality: 'auto'}, // Auto Compression
        {format: 'webp'} //Convert to modern formate
      ]
    });

    const image = optimizedImageUrl;

    await user.findByIdAndUpdate({_id, image})
    res.status(200).json({success: true, message: "Profile updated"})

  } catch (error) {
    console.log(error)
    res.status(500).json({success: false, message: error.message})
  }
}