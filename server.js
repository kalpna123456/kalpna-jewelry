const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app =express();
 
const PORT =process.env.PORT || 2000;

app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

// mongodb connect
mongoose.connect("mongodb+srv://kalpna:xjbiZnAIbVLUTRnj@cluster0.eqwffvd.mongodb.net/contactjewelry")
.then(()=>{
    console.log('your mongoosedb connect kalpna');    
})
.catch((err)=>{
    console.log(err);
});

// schema 
const contactSchema = new mongoose.Schema({
    name:String,
    email:String,
    message:String,
})

// model 
const Contact = mongoose.model("kalpnajewelrycontact", contactSchema);

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','index.html'));
})
app.get('about',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','about.html'));
})
app.get('contact',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','contact.html'));
})
app.get('myBag',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','myBag.html'));
})

app.post('/contact',async(req,res)=>{
    const{name,email,message}=req.body;

    await Contact.create({
    name,email,message
})
res.send( `<h1>good  </h1> `)


});

app.listen(PORT,()=>{
    console.log(`kalpna mirchwani  http://localhost:${PORT}`);
   });
