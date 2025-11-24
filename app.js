const express = require('express');
require('dotenv').config();
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const { error } = require('console');

const usersFilePath = path.join(__dirname,'/users.json');
const app = express();


const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/',(req,res)=>{
    res.send(`<h1>Hola Mundo desde Express</h1>
                <p>Esto es un app en express</p>
        `);
});

app.get('/user/:id',(req, res)=>{
    const userId = req.params.id;
    res.send(`Mostarar informacion del usuario con el Id: ${userId}`);
})

app.get('/search/',(req,res)=>{
    const terms = req.query.termino || "no especificado";
    const category = req.query.categoria || "todas";

    res.send(`<h2>Resultados de búsqueda</h2>
        <p>Término: ${terms}</p>
        <p>Categoría: ${category}</p>`);
})

app.post('/form/',(req,res)=>{
    const name = req.body.name||"anonimo";
    const email = req.body.email||"no proporcionado";

    res.json({
        mesaage:"Datos recibidos",
        data :{
            name,
            email
        }
    });
});

app.post('/api/data/',(req, res)=>{
    const data = req.body;
    
    if (!data || Object.keys(data).length == 0) {
        return res.status(400).json({error: 'No se recibieron los datos'});
    }


    res.status(201).json({
        mesaage: 'datos JSON recibidos',
        data
    });
});

//creamos una ruta get para que devuelva los users 
app.get('/api/users/',(req,res)=>{
    fs.readFile(usersFilePath,'utf-8',(error,data)=>{
        if (error) {
            return res.status(500).json({
                mesaage: "Error en el sevidor"
            });
        }

        const users = JSON.parse(data);
        res.json(users)

    });
});


app.post('/api/users/',(req, res)=>{
    const newUser = req.body;
    fs.readFile(usersFilePath,'utf-8',(err,data)=>{
        if (err) {
            return res.status(500).json({
                error: 'error al intentar acceder al archivo'
            });
        };

        const users = JSON.parse(data);
        users.push(newUser);

        fs.writeFile(usersFilePath,JSON.stringify(users,null,2),err=>{
            if (err) {
                return res.status(500).json({
                    error: 'error al guardar el usuario'
                });
            }
            res.status(201).json(newUser);
        });
    });

});




app.listen(PORT,()=>{
    console.log(
        `server listening on http://localhost:${PORT}`
    );
    
})