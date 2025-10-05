const mysql = require('mysql2');

//configuro la conexion con la db

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'food'
})

connection.connect((error)=>{
    if(error){
        console.log('Error de conexion' + error.stack);
    }else{
        console.log("Connexion ok");
    }
})

module.exports = connection;