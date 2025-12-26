const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const academicRoutes = require('./routes/academicRoutes');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/crudDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/api/academics', academicRoutes);

app.listen(5000, () => {
  console.log('Server running at http://localhost:5000');
});
