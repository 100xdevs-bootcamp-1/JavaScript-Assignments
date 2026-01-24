import express, { Router } from 'express';
const route  = express.Router();
import { authOwner,authUser } from '../auth/auth.js';
import dotenv from 'dotenv';
dotenv.config();
import prisma from '../prisma/prisma.js';



route.post('/hotel', authOwner, async (req,res)=>{
try{
    if(req.user.role === 'owner') {
    const  {name,description,city,country,amenities} = req.body;
    const hotel  = await prisma.hotels.create({
        data:{
            hotelName:name,
            description,
            city,
            country,
            amenities,
            ownerId:req.user.id
        }
    })
 
    res.status(201).json({
        status:201,
        message:'Hotel Created Successfully',
        data:hotel
    });
    
    } else {
        res.status(403).send('Forbidden');
    }
}catch(err){
    console.log(err);
    res.status(500).send('Internal Server Error');
}
})


route.get('/hotels/:hotelId',authUser,async (req,res)=>{
    try{
    const hotelId = req.params.hotelId;
    const hotel = await prisma.hotels.findUnique({
        where:{
            id:hotelId
        }
    });
    res.status(200).json({
        status:200,
        message:'Hotel Details Fetched Successfully',
        data:hotel
    });
    } catch(err){
        console.log(err);
        res.status(500).send('Internal Server Error');
    }

})


route.get('/hotels',authUser,async (req,res)=>{
    try{
    const hotels = await prisma.hotels.findMany();
    res.status(200).json({
        status:200,
        message:'Hotels Fetched Successfully',
        data:hotels
    });
    } catch(err){
        console.log(err);
        res.status(500).send('Internal Server Error');
    }

})

route.get('/hotel/:city',authUser,async (req,res)=>{
    try{
    const city = req.params.city;
    const hotels = await prisma.hotels.findMany({
        where:{
            city:city
        }
    });
    res.status(200).json({
        status:200,
        message:'Hotels Fetched Successfully',
        data:hotels
    });
    } catch(err){
        console.log(err);
        res.status(500).send('Internal Server Error');
    }

})

route.get()

export default route;

