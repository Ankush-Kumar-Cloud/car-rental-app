import express from "express"
import { changeBookingStatus, checkAvailabilityOfCar, createBooking, getOwnerBookings, getUserBookings } from "../Controllers/bookingController.js"
import { protect } from "../middleware/auth.js";

const bookingRouter = express.Router();


bookingRouter.post('/check-availability', checkAvailabilityOfCar);
bookingRouter.post('/creage', protect, createBooking)
bookingRouter.post('/user', protect, getUserBookings)
bookingRouter.get('/owner', protect, getOwnerBookings)
bookingRouter.post('/change-status', protect, changeBookingStatus)


export default bookingRouter;