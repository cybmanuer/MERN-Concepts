// Importing the builtin node file package
const { error } = require("console");
const fs = require("fs");

//used to write the file in sync method
// this file/method return as o/p so we can also store it into var
// fs.writeFileSync("file_async.txt", "Hello, world! This is my First file In file Operations..!");

//used to write the file in async method
// this does not return anything, insted it expect a call back 
// fs.writeFile("file_sync", "this is sync file , which requries the A parameter(error) to catch any error if accured", (err)=>{})




// sync method of reading the file
// as sync method return some value , so we store it to var
// const data = fs.readFileSync("file_sync.txt", "utf-8");
// console.log(data);




// reading file asyn method , it requries filename and encoding formate
// fs.readFile("file_sync.txt", "utf-8", (err, data) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }
// });

// used to insert the data on the existing content
// fs.appendFileSync("file_async.txt" , `${Date.now()} ->> enterd \n`)

// const data = fs.readFileSync("file_async.txt", "utf-8");
// console.log(data);


// =================================HTTP WEB SERVER ===================

// const http = require("http");

// // creating our own server paths 
// const server = http.createServer((req, res) => {
//     if (req.url === "/") {
//         res.end("Home Page");
//     } else if (req.url === "/about") {
//         res.end("About Page");
//     } else if (req.url === "/contact") {
//         res.end("Contact Page");
//     } else {
//         res.end("404 Page Not Found");
//     }
// });



// // caling / making the server avalible or acessable 
// // can view the output at : localhost:8080/
// server.listen(8000, ()=>{
//     console.log("STARTED.....")
// })


// ========================================== url ============================
// continueing with previous code 
// install - > npm i url
// url breaks down the complete url into diffrent parts, 
// that helps to acess each atribute or parameters easily , so it will be something in json format
const url = require("url"); 

const http = require("http");


// creating our own server paths 
const server = http.createServer((req, res) => {

    if(req.url==="/favicon.ico") return res.end(); // this is used to remove the favicon error in the console

    const myurl = url.parse(req.url, true); // true create/convert the given parameters to the objects(JSON FORMAT) in the url
    console.log(myurl); 

    if (myurl.pathname === "/") {
        res.end(`WELCOME`);   
    } 
    else if (myurl.pathname === "/about") {
        res.end(`WELCOME To ABOUT PAGE MR. ${myurl.query.name} +  ${myurl.query}`)    // we should pass some argumets in the url with name argument /about?name=man
    } 
    else if (myurl.pathname === "/contact") {
        res.end("Contact Page");
    } else {
        res.end("404 Page Not Found");
    }
});



// caling / making the server avalible or acessable 
// can view the output at : localhost:8080/
server.listen(8000, ()=>{
    console.log("STARTED.....")
})