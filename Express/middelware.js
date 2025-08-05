// middelware concept
const express = require('express');
const app=express();



// middleware for the below route. which will note work if the next() is not usd. apply for all untile another middleware is defined
app.use((req,res,next)=>{
    console.log("request recived at 1")
    next()
    // console.log("request excpted")
    
})

// Static Root Path '/'
app.get('/',(req,res)=>{
    res.send("<center><h1 style='color:red;margin-top:20%';> WELCOME TO  HOMEPAGE</h1>")
})

// Static URL|router or path name
app.get('/manu',(req,res)=>{
    res.send("<center><h1 style='color:orange';margin-top:20%;> WELCOME TO MANU HOMEPAGE</h1>")
})



// error handling middleware
// app.use((err,req,res,next)=>{
//     console.error(err);
//     res.status(404).send("page not found")
//     console.log("request at 2") 
// })



// dynamic router | url 

// app.get('/user/*', (req, res) => {  
//      res.send(`<center><h1 style='color:black;margin-top:20%';> YOU ARE IN  /USER</h1>`)
// });


// OR



// middleware for the below route. which will note work if the next() is not usd
app.use((req,res,next)=>{
    console.log("request recived at 2")
    next()
    // console.log("request excpted")
    
})

app.get('/user/:sd',(req,res)=>{
    // used to read the dynamic or name entered in URL
    const uid=req.params.sd;
    res.send(`<center><h1 style='color:black;margin-top:20%';> <span style='color:pink';>${uid} </span>WELCOME TO  HOMEPAGE</h1>`)

    app.get(`/user/${uid}/*`,(req,res)=>{
    res.send(`<center><h1 style='color:black;margin-top:20%';> YOU ARE INSIDE <span style='color:pink';>${uid} </span> DIRECTORY </h1>`)
        
    })
})


// to start the express server.
app.listen(3000,(req,res)=>{
   
});