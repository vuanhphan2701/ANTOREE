require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
// routes
const authenticateRoutes = require('./routes/authenticate');
const courseRoutes = require('./routes/courses');
// error handling middleware
const cors = require('cors');   // dùng require cho đồng bộ

const errorHandler = require('./middlewares/errorHandler');

const noteRoutes = require('./routes/note');

// Middleware
app.use(express.json());

// CORS middleware (đặt trước khi khai báo routes)
app.use(cors({
  origin: "http://localhost:5173",  // cho phép frontend truy cập
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// use routes
app.use('/authenticate',authenticateRoutes); 
app.use('/courses', courseRoutes);
app.use('/notes', noteRoutes);

// Error handling middleware
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


