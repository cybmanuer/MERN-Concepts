function fun(){
  var name =  window.prompt("ENTER YOUR NAME : ")
  document.getElementById('helo').innerHTML=`<b><tt> WELCOME ${name} </b></tt>`
}
fun();
function dark() {
  document.body.style.backgroundColor = "black" 
  document.body.style.color="white" 
  
}
function light() {
  document.body.style.backgroundColor = "white" 
  document.body.style.color="black" 

}


// ============================================================================================
// OBJECTS 
const datas = function(){ 
  const date1 = new Date();

  const data = {
    name : " manu",
    age : 25,
    pno : 9876543210,
    date : {
            date1 : date1,
            year : date1.getFullYear(),
            month : date1.getMonth(),
            time : date1.getHours()
          }
  }
  document.getElementById('helo').innerHTML=`<b><tt> WELCOME ${data.name} </b></tt></br>`

  const target = document.getElementById('helo');
  Object.entries(data).forEach(([key, value]) => {
    target.innerHTML += `<b><tt>${key.toUpperCase()} : ${value}</tt></b><br>`;
  });

  // to print or loop through the date object also 
  // Object.entries(data).forEach(([key, value]) => {
  //   if (typeof value === 'object' && value !== null && !(value instanceof Date)) {
  //     target.innerHTML += `<b>${key.toUpperCase()}:</b><br>`;
  //     Object.entries(value).forEach(([subKey, subValue]) => {
  //       if (subValue instanceof Date) {
  //         subValue = subValue.toString(); // or toLocaleString()
  //       }
  //       target.innerHTML += `<tt>${subKey.toUpperCase()} : ${subValue}</tt><br>`;
  //     });
  //   } else {
  //     target.innerHTML += `<tt>${key.toUpperCase()} : ${value}</tt><br>`;
  //   }
  // });
  // document.getElementById('helo').innerHTML=`<b><tt>${console.timeEnd('task')} </b></tt></br>`

}


// ============================================================================================

// CALL BACK
const date1 = new Date();

function PYear(callback){
  setTimeout(()=>{
      document.getElementById('callback').innerHTML +=`<br>1 Method Year : ${date1.getFullYear()}`;
      callback();

  },2000);
}
function PMonth(callback){
  setTimeout(()=>{
      document.getElementById('callback').innerHTML +=`<br>2 Method Month : ${date1.getMonth()}`;
      callback();
    },1000);
}
function PDAte(callback){
  setTimeout(()=>{
      document.getElementById('callback').innerHTML +=`<br> 3 Method Date : ${date1.getDate()}`;
      callback();
    },5000);
}
PYear(()=>{
  PMonth(()=>{
    PDAte(()=>{
      document.getElementById('callback').innerHTML +=`<br><em> CALL BACK COMPLITED</em>`;
    })
  });
});



// ============================================================================================

// Promises 
// we include main logic with in the PROMISE RETURN STATMENT 
// Insted of Using the call back method, we use PROMISE OBJECT
// The promise object returns SUCESS(resolve) or REJECT, 
// RESOLVE is the succesr version and contains the actual o/p
// reject is the error that accured during the call
function Promise1(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(document.getElementById('promisee').innerHTML +=`<br> 1. Method Year : ${date1.getFullYear()}`);
      },4000);  
  })
}
function Promise2(){
  return new Promise((resolve,reject)=>{
    // setTimeout(()=>{
    //   resolve(document.getElementById('promisee').innerHTML +=`<br> Method Month : ${date1.getMonth()}`);
    //   },5000);  

    // to DEMONSTRATE THE REJECT VALUE 
    setTimeout(() => {
      const shouldFail = true; // Simulating an error
      if (shouldFail) {
        reject("Error in Promise2: Month couldn't be fetched and skiped all .then() handlers ");
      } else {
          resolve(document.getElementById('promisee').innerHTML +=`<br> 2. Method Month : ${date1.getMonth()}`);
      }
    }, 5000);

  })
}
function Promise3(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(document.getElementById('promisee').innerHTML +=`<br>3. Method Date : ${date1.getDate()}`);
      },2000);  
  })
}
// Calling the promise using the method Chining with help of the THEN AND CATCH Keywords 
// if a method return sucess -> THEN IS EXECUTED
// ELSE CATCH is executed with the error msg 

// Promise1().then( val =>{
//               document.getElementById('promisee').innerHTML += `<br>---Promise1 completed via .then()`;
//               return Promise2();
//           }).then(val =>{
//             document.getElementById('promisee').innerHTML += `<br>---Promise2 completed via .then()`;
//             return Promise3();
//           })  
//           .catch(err => {
//             document.getElementById('promisee').innerHTML += `<br>❌ Error: ${err}`;
//           });

// CAN ALSO BE WRITTEN AS simple as this 
// Promise1().then( () =>{ return Promise2();})
//           .then( () =>{return Promise3()})  
//           .catch(err => {
//             document.getElementById('promisee').innerHTML += `<br>❌ Error: ${err}`;
//           });



// ============================================================================================
// ASYNC AWAIT METHOD(the method implimentation is as same as of the promise method)

// CALLING USING ASYNC AWAIT METHOD
// We only modyfiy the calling methods , 
// insted of chaining we call all methodes within the ASYNC function with prefixed with AWAIT key Word
// and then call the main ASYNC method
async function ASyncFun(){
  try{
      await Promise1();
      await Promise2();
      await Promise3();
  }catch(err){
    document.getElementById('promisee').innerHTML += `<br>❌ Error: ${err}`;
  }
}

ASyncFun()


