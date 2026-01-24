import dotenv from 'dotenv'
dotenv.config();
import express from 'express';
import users from './models/user.js';
const app = express();

app.use(express.json());
app.use('/api/auth/', users)




app.listen(3000, () => {
    console.log("Server is running on port 3000");
})