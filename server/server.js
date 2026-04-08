import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routers/userRouter.js";
import ownerRouter from "./routers/ownerRouter.js";
import bookingRouter from "./routers/bookingRouter.js";


//initialize Express App
const app = express();

// connecting Database
await connectDB()

// middelware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res)=>{
  res.send('Server is running')
});

app.use('/api/user', userRouter);
app.use('/api/owner', ownerRouter);
app.use('/api/bookings', bookingRouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
  console.log(`Server is running on http://localhost:${PORT}`)
})