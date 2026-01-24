import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import prisma from '../prisma/prisma.js';
const route = express.Router();


route.post('/hotels/:hotelId/room',(req,res)=>{
    try{
    const hotelId = req.params.hotelId;
    const {roomNumber,roomType,pricePerNight,maxOccupancy} = req.body;
    const room = prisma.rooms.create({
        data:{
            hotelId,
            roomNumber,
            roomType,
            pricePerNight,
            maxOccupancy
        }

    });
    res.status(201).json({
        status:201,
        message:'Room Created Successfully',
        data:room
    });
    } catch(err){
        console.log(err);
        res.status(500).send('Internal Server Error');
    }

})


route.get('/rooms/:roomId',async (req,res)=>{
    try{
    const roomId = req.params.roomId;
    const room = await prisma.rooms.findUnique({
        where:{
            id:roomId
        }
    });
    res.status(200).json({
        status:200,
        message:'Room Details Fetched Successfully',
        data:room
    });
    } catch(err){
        console.log(err);
        res.status(500).send('Internal Server Error');
    }

})


