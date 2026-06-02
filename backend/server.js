
const express=require('express');
const app=express();
app.use(express.json());
app.get('/',(req,res)=>res.send('Blog API Running'));
app.listen(5000);
