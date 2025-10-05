const connection = require("../config/db");
const bcrypt = require('bcrypt');

class IndexController {

    foodiesIndex = (req,res)=>{

        //solicito a la db los foodies y renderizo la vista a la pagina pricipal
        let sql = 'SELECT * FROM foodie'
        connection.query(sql, (err,result)=>{

            if(err){
                throw err
            }else{
                res.render("index", {result})
            }
        });
}

}








module.exports = new IndexController();