const express = require('express');
const path = require('path');
const route = require('./routes/route');
const db = require('./db')
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(route);
app.listen(3000, () => {
  console.log('Server berjalan di port http://localhost:3000/');
});