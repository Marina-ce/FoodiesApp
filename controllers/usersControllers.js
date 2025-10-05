const connection = require("../config/db");
const bcrypt = require("bcrypt");

class UserController {
  

  showOneFoodie = (req, res) => {
    const { id } = req.params;
    //traigo los datos del foodie
    let sqlFoodie = 'SELECT * FROM foodie WHERE foodie_id =?'
    let valuesFoodie = [id]
    
    //traigo los datos de sus comidas
    let sqlMeal = 'SELECT * FROM meal WHERE foodie_id = ? AND meal_is_deleted = 0'
    let valuesMeal = [id]

    connection.query(sqlFoodie, valuesFoodie, (errFoodie, resultFoodie) => {
      if (errFoodie) {
        throw errFoodie;
      } else {
        connection.query(sqlMeal, valuesMeal, (errMeal, resultMeal)=>{
          res.render("foodie", {profile: resultFoodie[0], meals: resultMeal});
        })

        
      }
    });
  }

    showFormRegister = (req, res) => {
      res.render("formRegister");
    };

   register = (req, res) => {
  console.log(req.body);
  const { foodie_name, lastname, email, password, repPassword, description } = req.body;
 
  if (password !== repPassword) {
    res.render("formRegister", { message: "Las contraseñas no coinciden" });
  }else {
    // antes de guardar los datos en db, encripto la contraseña
    bcrypt.hash(password, 8, (errHash, hash) => {
      if (errHash) {
        throw errHash;
      } else {
        // si no sube foto, se pone una por defecto
        const avatar = req.file ? req.file.filename : "user.png";

        let sql = 'INSERT INTO foodie (foodie_name, lastname, email, password, description, avatar) VALUES (?,?,?,?,?,?)';

        let values = [foodie_name, lastname, email, hash, description, avatar];

        connection.query(sql, values, (err, result) => {
          if (err) {
            console.log(err);
            if (err.errno === 1062) {
              res.render("formRegister", { message: "Email duplicado, busca otro" });
            } else {
              throw err;
            }
          } else {
            res.redirect("/");

            /*
            res.send("Registro completado!");*/
          }
        });
      }
    });
  }
};

       


    showLogin = (req, res) => {
      res.render("login");
    };
      
     //realiza el login del usuario con las credenciales correctas, y sino manda error.
   
     login = (req, res)=> {
      console.log(req.body);
      const {email,password} = req.body;
      let sql = 'SELECT * FROM foodie WHERE email=?'
      let values = [email]
      connection.query(sql, values, (errFoodie,resultFoodie)=>{
        if(errFoodie){
          throw errFoodie;
        }else if(resultFoodie.length==0){
          //no existe usuario con ese email
        res.render("login", {message: "No existe usuario con ese email"})
        }else{
          // si existe, compruebo si la contraseña coincide con la que esta en la db encriptada
          let hashedPassword = resultFoodie[0].password
          bcrypt.compare(password, hashedPassword, (errHash, resultCompare)=>{
            if(errHash){
              throw errHash
            }else{
              //me devuelve true si las contraseñas coinciden y false si no coinciden
              if(resultCompare==false){
                res.render("login", {message: "la contraseña no es valida"})
              }else{

                res.redirect("/users/foodie/" + resultFoodie[0].foodie_id)
                /*
                  res.render("welcome", {foodie: resultFoodie[0]})
                
             */
            }}
          })
        }
      })
     }


}

module.exports = new UserController();
