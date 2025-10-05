const connection = require("../config/db");
const bcrypt = require('bcrypt');


class MealController {


     //abro la vista del formulario para añadir una comida
    showFormAddMeal = (req, res) => {
      
  const { id } = req.params; 
 
  res.render("addMeal", {foodie_id: id});
};

    //añado una comida a un foodie determinado
  addMeal = (req, res) => {
    console.log("hola")

  const { meal_name, description, score, ingredients, restaurant_name, restaurant_city } = req.body;
  const { id } = req.params;

  let sql = 'INSERT INTO meal (meal_name, description, score, ingredients, restaurant_name, restaurant_city, foodie_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
  let values = [meal_name, description, score, ingredients, restaurant_name, restaurant_city, id];

  if(req.file){
    sql = 'INSERT INTO meal (meal_name, description, score, ingredients, restaurant_name, restaurant_city, foodie_id, meal_img) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    values = [meal_name, description, score, ingredients, restaurant_name, restaurant_city, id, req.file.filename];
  }

  connection.query(sql, values, (err, result) => {
    if (err) throw err;

    // Redirige al listado del usuario
    res.redirect(`/users/foodie/${id}`);
  });

  
};
//
    showAddMeal = (req,res)=>{
      let sql = 'SELECT * FROM foodie'
      connection.query(sql, (err, result)=>{
        console.log(result)
        if(err){
          throw err
        }else{
          res.render("formAddMealWithoutId", {result})
        }
      })



    }

    //
      addMealWithoutId = (req,res)=>{
        
        const { meal_name, description, score, foodie_id, ingredients, restaurant_name, restaurant_city } = req.body;
        
        let sql = 'INSERT INTO meal (meal_name, description, score, ingredients, restaurant_name, restaurant_city, foodie_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
  let values = [meal_name, description, score, ingredients, restaurant_name, restaurant_city, foodie_id];

  if(req.file){
    sql = 'INSERT INTO meal (meal_name, description, score, ingredients, restaurant_name, restaurant_city, foodie_id, meal_img) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    values = [meal_name, description, score, ingredients, restaurant_name, restaurant_city, foodie_id, req.file.filename];
  }
          connection.query(sql, values , (err, result) => {
           if (err) {
           throw err
          }else{
          res.redirect(`/users/foodie/${foodie_id}`); 
          }

  
  });
};


  
    //abre el formulario relleno de editar una comida

   showFormEditMeal = (req,res) => {

    const {id} = req.params;
    let sql = 'SELECT * FROM meal WHERE meal_id = ? AND meal_is_deleted = 0'
    

    connection.query(sql, [id], (err, result)=>{
      if(err){
        throw err;
      }else{
        res.render("formEditMeal", {mealToEdit: result[0]})
      }
    })
  }
   

  //guarda la edicion de la comida en la db
    editMeal = (req, res) => {
  const { meal_name, description, score, ingredients, restaurant_name, restaurant_city } = req.body;
  const { id, foodie_id } = req.params;

  let sql = `
    UPDATE meal 
    SET meal_name=?, description=?, score=?, ingredients=?, restaurant_name=?, restaurant_city=? 
    WHERE meal_id=? AND foodie_id=?
  `;
  let values = [meal_name, description, score, ingredients, restaurant_name, restaurant_city, id, foodie_id];

  // Si se sube una imagen, incluimos meal_img en el UPDATE
  if (req.file) {
    sql = `
      UPDATE meal 
      SET meal_name=?, description=?, score=?, ingredients=?, restaurant_name=?, restaurant_city=?, meal_img=? 
      WHERE meal_id=? AND foodie_id=?
    `;
    values = [meal_name, description, score, ingredients, restaurant_name, restaurant_city, req.file.filename, id, foodie_id];
  }
  connection.query(sql, values, (err, result) => {
    if (err) {
      throw err;
    } else {
      // Redirige al listado del foodie para ver los meals actualizados
      res.redirect(`/users/foodie/${foodie_id}`);
    }
  });
};


    delTotal = (req, res) =>{
        const {id, foodie_id} = req.params;
        let sql = 'DELETE from meal WHERE meal_id = ?'
        connection.query(sql, [id], (err, result)=>{
            if(err){
                throw err
            }else{
                res.redirect(`/users/foodie/${foodie_id}`)
            }
        });
    }
  

 

}



module.exports = new MealController();