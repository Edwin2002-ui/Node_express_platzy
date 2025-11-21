const express = require('express');
const app = express();
require('dotenv').config();


const PORT = process.env.PORT || 3000;

app.get('/',(req,res)=>{
    res.send(`<h1>Hola Mundo desde Express</h1>
                <p>Esto es un app en express</p>
        `);
});

app.listen(PORT,()=>{
    console.log(
        `server listening on http://localhost:${PORT}`
    );
    
})