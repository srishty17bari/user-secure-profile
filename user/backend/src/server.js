require('dotenv').config();
const app = require('./app');
const connectDB = require('./db');

connectDB(); // connect to MongoDB before starting server

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
