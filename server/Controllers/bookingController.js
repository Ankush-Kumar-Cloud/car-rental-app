import Promise from "mongoose";
import Booking from "../models/booking.js";
import Car from "../models/car.js"


// A function to check availability of Car for given date

export const checkAvailability = async(car, pickupDate, returnDate) =>{
  const bookings = await Booking.find({
    car,
    pickupDate: {$lte: returnDate},
    returnDate: {$gte: pickupDate},
  })

  return bookings.length === 0;
}


// API to check Availability of cars for given Date and Location
export const checkAvailabilityOfCar = async(req, res) =>{


  try {

    const {location, pickupDate, returnDate} = req.body;

    //fetch all available cars for given loaction
    const cars = await Car.find({location, isAvaliable: true})

    const availableCarsPromises = cars.map(async (car)=>{
      const isAvaliable = checkAvailability(car.isAvaliable, pickupDate, returnDate)
      return {...car.doc , isAvaliable: isAvaliable}


    })



    let availableCars = await Promise.all(availableCarsPromises);
    availableCars = availableCars.filter(car =>(car.isAvaliable === true))
    res.json({success: true, availableCars})
    
  } catch (error) {
    console.log(error.message);
    res.status(500).json({success: false, message: error.message})    
  }
  
}


// API to create Booking

export const createBooking = async(req, res) =>{
  try {
    const {_id} = req.user;
    const {car, pickupDate, returnDate} = req.body;
    const isAvaliable = await checkAvailability(car, pickupDate, returnDate)

    if(!isAvaliable){
      return res.status(404).json({message: "Car is not available"})
    }

    const carData = Car.findById(car);

    //Calculate price based on pickupdate and return date
    const picked = new Date(pickupDate);
    const returned = new Date(returnDate);
    const noOfDates = Math.ceil((picked - returned)/ (1000 * 60 * 60 *24));

    const price = carData.prciePerDay * noOfDates;

    await Booking.create({car, owner: carData.owner, user: _id, pickupDate, returnDate, price})

    res.status(200).json({success: true, message: "Booking Created"})
  } catch (error) {
    console.log(error.message);
    res.status(500).json({success: false, message: error.message}) 
  }
}


// API to list user bookings
export const getUserBookings = async(req, res) =>{
  try {
    const {_id} = req.user;
    const bookings = Booking.find({user: _id}).populate("car").sort({createdAt: -1});
    res.status(200).json({success: true, bookings});

  } catch (error) {
    console.log(error.message);
    res.status(500).json({success: false, message: error.message}) 
  }
}



// API to get Owner Bookings
export const getOwnerBookings = async(req, res) =>{
  try {
    
    if(req.user.role !== "owner"){
      return res.status(404).json({success: false, message: "Unauthorised"})
    }

    const bookings = await Booking.find({owner: req.user._id}).populate("car user").select("-user.password").sort({createdAt: -1});

    res.status(200).json({success: true, message: bookings})

  } catch (error) {
    console.log(error.message);
    res.status(500).json({success: false, message: error.message}) 
  }
}

// API to change Booking Status

export const changeBookingStatus = async() => {
  try {
    const {_id} = req.user;
    const {bookingId, status} = req.body;

    const booking = await Booking.findById(bookingId);

    if(booking.owner.toString() !== _id.toString()){
      return res.status(404).json({success: false, message: "Unauthorised"})
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({success: true, message: "Status Updated"})

  }catch (error) {
    console.log(error.message);
    res.status(500).json({success: false, message: error.message})
  }
  
}



