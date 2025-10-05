const express = require('express');
const mealsControllers = require('../controllers/mealsControllers');
const uploadFile = require('../middelware/multer');
const router = express.Router();


//1 muestra la vista del formulario para añadir comidas
//http:localhost:4000
router.get('/addMeal/:id', mealsControllers.showFormAddMeal);


//2 recoge los datos que manda a la db
router.post('/addMeal/:id', uploadFile("meals"), mealsControllers.addMeal);

//3 abre la vista del formulario de edicion de comida con los inputs rellenos
router.get('/formEditMeal/:id/:foodie_id', mealsControllers.showFormEditMeal);

//4 recoge los datos y los actualiza en la db
router.post('/editMeal/:id/:foodie_id', mealsControllers.editMeal); 

//5.eliminar del total una comida de manera definitiva
router.get('/delTotal/:id/:foodie_id', mealsControllers.delTotal)

//abre formulario añadir comida desde navbar
router.get('/showAddMeal', mealsControllers.showAddMeal);

//recoge la info que manda a la db y añade la comida
router.post('/addMealWithoutId', uploadFile("meals"), mealsControllers.addMealWithoutId);


module.exports = router;