// document.getElementById('ma').innerHTML += 'shs';

//  document.addEventListener("DOMContentLoaded", function () {
// document.getElementById('text').textContent = "HELLO JSON!";
//  });

const data = {
                "name" : "manu",
                "age" : "25",
                "city" : "new york",
                "hobbies" : ["reading", "traveling", "cooking"],
                "is_student" : false,
                "favorite_books" : [
                    {
                        "title" : "To Kill a Mock",
                        "author" : "inknown"
                    },
                    {
                        "title" : "The art of Exp",
                        "author" : "uknown"
                    },
                    {
                        "title" : "Who cries when u die",
                        "author" : "me"
                    }
                ]
            };


// to convert JSON objects to STRING form
const stringed= JSON.stringify(data)

// To convert string to JSON Object form 
const parsed = JSON.parse(stringed)

// // orginal JSON
// console.log(data);
// // STRING converted 
// console.log(stringed); 

// // STRING -> OBJECT s
// console.log(parsed);        

// feteching data from JSON file
fetch("data.JSON")
.then(val => {return val.json()})
.then(data => document.getElementById('jsonval').innerHTML=`<b><tt> ${data.name} </b></tt>`
)



// fetch("data.json")
//   .then(response => {
//     console.log("Response Object:", response);
//     return response.json(); // RETURN this
//   })
//   .then(data => {
//     console.log("Parsed JSON:", data);
//   });



// Using ASYNC Method 
// async function fetchData() {
//   try {
//     const response = await fetch("data.json");
//     const data = await response.json();

//     console.log("Name:", data.name);
//     data.hobbies.forEach(h => console.log("🧩 Hobby:", h));
//   } catch (err) {
//     console.error("❌ Error loading data:", err);
//   }
// }

// fetchData();




// ==================== API 

async function api(){
    try{
        // get the sticker name to fetch
        const name1 = document.getElementById('name').value.toLowerCase();

        const img = document.getElementById('img');

        // api url
        const url = await fetch(`https://pokeapi.co/api/v2/pokemon/${name1}`);
// it the url with the sticker name does not esists
        if(!url.ok){
            throw new Error("CArtoon NOT FOUND");
        }
    // if exsits convert response to json to acess the specific image path of the stcker 
        const jsn = await url.json();
        const val=jsn.sprites.back_shiny;
        img.src=val;
        img.style.display='block'
    }
    catch(err){
        // error if any of the path not found
         document.getElementById('err').innerHTML=`<b><tt> ${err} </b></tt>`
    }

}

// fetch("https://pokeapi.co/api/v2/pokemon/ditto")