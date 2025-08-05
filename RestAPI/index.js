const express = require("express")
const app = express()
const port =8000;
const fs = require('fs')
app.use(express.urlencoded({extended : false})) //midleware
const data = require('./MOCK_DATA.json') // to import the JSON DATA 



app.get('/',(req,res)=>{
    res.send("<center><h1 style='color:red;margin-top:20%';> WELCOME TO  API's HOMEPAGE</h1> <br> we have  USERS API's with Diffrent METHODS ")
})

// BELOW ARE THE API's 

// This GET API PRINTS ALL THE USER DETAILS 
app.get('/users', (req,res)=>{
    // res.json(data);   // prints all the users data
    const html = ` <ul> 
        ${data.map((users)=> `<li>${users.first_name} </li>`).sort().join("")}
    </ul>`
    res.send(html)
})

//GET API with url with the parameters 
// Dynamic route: Shows details of a single user in a nice HTML format.
app.get('/users/:id', (req,res)=>{
    const id = Number(req.params.id) // we store the given id parameter and conver it to number 
    const iData = data.find((iData)=> iData.id === id) // then we find the id from the data
    res.json(iData)
})






// SO THIS IS FOR THE USER WHO NEED API FOR AN APPLICATION (mobile) other then the BROWSER (because browser can render HTML tags but other applications)
// we RETURN THE JSON AS RESPONSE -for other applications
// This is for other apps like mobile apps, Postman, or JavaScript frontend using fetch().
app.get('/api/users',(req,res)=>{
    res.json(data);
})


// GET,PATCH,DELETE for the API folder
app.route('/api/users/:id')
    .get((req,res)=>{
        const id = Number(req.params.id);
        const iData = data.find((iData)=> iData.id === id);
        res.json(iData);
    }).patch((req,res)=>{
        const id = Number(req.params.id);
        const body = req.body;
        const index = data.findIndex((user) => user.id === id);
        if (index === -1) return res.status(404).json({ error: "User not found" });
        data[index] = { ...data[index], ...body }; // update the user data
        res.json({ status : "updated"});
    }).delete((req,res)=>{ // it delete the user with id 
        const id = Number(req.params.id);
        const index = data.findIndex((user) => user.id === id);
        if (index === -1) return res.status(404).json({ error: "User not found" });

        const removedUser = data.splice(index, 1); // remove 1 item at index

        res.json({ status: "User removed", removed: removedUser[0] });
    })



    
// post method
app.post('/api/users',(req,res)=>{
    const body = req.body;
    data.push({...body, id:data.length + 1})
    // const newUser = { ...body, id: data.length + 1 };
    // data.push(newUser);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(data), (err, dat)=>{
        return res.json({status : "success"})
    })
})




app.listen(8000, ()=>{
    console.log(`application running at : http://localhost:${port}/`)
})
