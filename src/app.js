const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { errorHandler } = require('./middlewares/errorHandler');
const path = require('path');
const methodOverride = require('method-override');

const app = express();

// BODY PARSER
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// METHOD OVERRIDE (PUT, DELETE)
app.use(methodOverride('_method'));

// STATIC FILE
app.use(express.static(path.join(__dirname, '../public')));

// VIEW ENGINE
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// LOGGER
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// CORS
app.use(cors());


const treeRoutes = require('./routes/treeRoutes');
app.use('/', treeRoutes);


app.use(errorHandler);

module.exports = app;