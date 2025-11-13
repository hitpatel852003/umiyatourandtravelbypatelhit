const express = require('express');
const userrouter = express.Router();

const {gethome, getabout, getpackage, getblog, getcontact, postcontact, getPackageByDestination, getPackageDetilas, getImageSlider} = require('../controller/usercontroller');

userrouter.get('/',gethome);

userrouter.get('/about',getabout);

userrouter.get('/package',getpackage);

userrouter.get('/blog',getblog);

// userrouter.get('/contact',getcontact);
userrouter.post('/contact',postcontact);

userrouter.get('/packagecard/:slug', getPackageByDestination);

userrouter.get('/package-details/:slug',getPackageDetilas);

userrouter.get('/imageslider', getImageSlider);

module.exports = userrouter;