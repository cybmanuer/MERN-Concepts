// IMPORTING THE MODULES from user defined modules from file : node_learning.py


// requrie('module_name) --> import statment 
const modul = require('./node_learning')
console.log(modul.add(5,3))
console.log(modul.sub(5,3))



// we cand directly store it to its method name and just use method name to call without MODULE keyword
const {add,sub} = require('./node_learning')
console.log(add(5,3))
console.log(sub(5,3))


