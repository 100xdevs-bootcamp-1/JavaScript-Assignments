import express, { Router } from 'express';
const route  = express.Router();
import { authOwner,authUser } from '../auth/auth.js';
import dotenv from 'dotenv';
dotenv.config();
import prisma from '../prisma/prisma.js';

route.post('/booking',authUser, async (req,res)=>{

    const {roomId,checkInDate,checkoutDate,member} = req.body;
     const nights = (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)
 const totalPrice = nights * pricePerNight
    const book = await prisma.bookings.create({
        data:{
            roomId,
            checkInDate,
            checkoutDate,
            member,
            userId: req.user.id,
            pricePerNight:totalPrice
        }
    })
    return res.json({
        status: 201,
        message: 'Booking Created Successfully',
        data: book
    });
})


route.get('/bookings',authUser, async (req,res)=>{
    const bookings = await prisma.bookings.findMany({
        where:{
            userId:req.user.id
        }
    });
    return res.json({
        status: 200,
        message: 'Bookings Fetched Successfully',
        data: bookings
    });
})


route.put('/booking/:bookingId/cancel',authUser, async (req,res)=>{
    const bookingId = req.params.bookingId;
    const booking = await prisma.bookings.updateMany({
        where:{
            id:bookingId,
            userId:req.user.id
        },
        data:{
            status:'cancelled'
        }
    });
    return res.json({
        status: 200,
        message: 'Booking Cancelled Successfully',
        data: booking
    });
})

route.post('/review',authUser, async (req,res)=>{
    const {hotelId,rating,comment} = req.body;
    const review = await prisma.reviews.create({
        data:{
            hotelId,
            rating,
            comment,
            userId:req.user.id
        }
    });
    return res.json({
        status: 201,
        message: 'Review Added Successfully',
        data: review
    });
})

export default route;