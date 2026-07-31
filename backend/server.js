const dns = require("dns");
dns.setServers([
    "8.8.8.8",
    "8.8.8.8"
]);



require('dotenv').config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

// db connection
connectDB();

// calling middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// require routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');



// routes
app.use('/',authRoutes)
app.use('/products',productRoutes);
app.use('/carts',cartRoutes);
app.use('/orders',orderRoutes);

app.get('/',(req,res)=>{
    res.send("KLE Ecommerce backend is running")
})


app.listen(PORT,()=>{
    console.log(`server is connected to port:${PORT}`)
})