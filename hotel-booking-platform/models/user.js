import express from "express";
import jwt from "jsonwebtoken";
import prisma from "../prisma/prisma.js";
import { auth } from "../auth/auth.js";
const users = express.Router();

users.post("/signup", async (req, res) => {
  try {
    const { email, password, name, phone, role } = req.body;
    if (!email && !password) {
      return res.json({
        status: 301,
        message: "Missing Email And Password",
      });
    }
    const users = await prisma.users.create({
      data: {
        email,
        password,
        phone,
        name,
      },
    });
    return res.json({
      status: 201,
      message: "User Created Successfully",
      data: users,
    });
  } catch (e) {
    console.log(e);
    return res.json({
      status: 404,
      message: "Internal Server Error",
    });
  }
});

users.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({
      status: 301,
      message: "Missing Email Or Password",
    });
  }
  const user = await prisma.users.findFirst({
    where: {
      email,
      password,
    },
  });
  if (!user) {
    return res.json({
      status: 401,
      message: "Invalid Credentials",
    });
  }
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  return res.json({
    status: 200,
    token: `Bearer ${token}`,
    data: {
      user,
    },
  });
});

users.get("/profile", auth, async (req, res) => {
    const user = await prisma.users.findUnique({
        where: { id: req.user.id },
    
    });
    if(!user){
        return res.status(404).send('User Not Found');
    }
    return res.json({
        status:200,
        data:user
    });
})



export default users;