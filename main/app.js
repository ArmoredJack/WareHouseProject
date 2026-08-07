require('dotenv').config();

const db = require('./db');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();
const port = process.env.PORT;
const JWT_SECRET = process.env.JWT_SECRET;


//api
const productsRoutes = require('./routes/api/products');
const subcategoriesRoutes = require('./routes/api/subcategories');
const positionsRoutes = require('./routes/api/positions');
const categoriesRoutes = require('./routes/api/categories');
const loginRoutes = require('./routes/api/login');
const signupRoutes = require('./routes/api/signup');

//static
const index = require('./routes/static/index');
const staticAddSubcategory = require('./routes/static/staticAddSubcategory');
const staticLogin = require('./routes/static/login');


app.use(cookieParser());
app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))


//api routes
app.use('/categories', categoriesRoutes);
app.use('/positions', positionsRoutes);
app.use('/products', productsRoutes);
app.use('/subcategories', subcategoriesRoutes);
app.use('/login', loginRoutes);
app.use('/signup', signupRoutes);

//static pages
app.use('/', index);
app.use('/add-subcategory', staticAddSubcategory);
app.use('/login-page', staticLogin);




app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public/HTML', '404.html'));
});

// Start the server
const server = app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

// Intercetta il segnale di arresto inviato da Docker
process.on('SIGTERM', () => {
  console.log('Ricevuto SIGTERM, chiusura del server...');
  
  // Chiude il server HTTP senza interrompere le richieste in corso
  server.close(() => {
    console.log('Server chiuso con successo.');
    process.exit(0);
  });
});