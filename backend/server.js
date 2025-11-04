import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import ProductRoute from './routes/product.route.js'
import cors from 'cors'

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/products', ProductRoute);

dotenv.config();

const port = process.env.PORT || 5000

app.get('/', (req, res) => {
    try {
        res.status(200).json({message: "Welcome to products API"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to database");
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    })
})
.catch(() => {
    console.log("Connection failed");
})