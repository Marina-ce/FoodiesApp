const express = require('express');
const router = express.Router();
const usersControllers = require('../controllers/usersControllers');
const uploadFile = require('../middelware/multer');

// index. 

//1.http:localhost:4000/users/formRegister abre el formulario 
router.get('/formRegister', usersControllers.showFormRegister);
 
//2. /users/register
//valida los datos de registro y guarda en la db el nuevo registro de foodie
router.post('/register', uploadFile("users"),usersControllers.register);

//4. abre la vista del formulario login /users/login
router.get('/login', usersControllers.showLogin);

//5. recoge los datos del formulario y efectua el login
router.post('/login', usersControllers.login);

//6. abre el perfil de un foodie 
// http:localhost:4000/users/foodie/3
// ruta dinamica con el id al final
router.get('/foodie/:id', usersControllers.showOneFoodie);


module.exports = router;
