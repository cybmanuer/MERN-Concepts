// rendring the list iteams 

//lsit iteasm rendring 
const Name =["MANU","ANU","GANU","JANU","NANU"]

// list iteams rendring 
// function ArrayItemsa(){
//     Name.sort()
//     return (
//         <>
//             <h3>This is Array & List Testing/ Rendering</h3>
//             <ul style={{color:'black',textAlign:'left'}}>
//             {Name.map((item, index) => (
//                 <li key={index}>{item}</li>
//             ))}
//             </ul>
//         </>
//   );
// }

// list of Object 
const details = [{name : "Manu",age : 22},
    {name : "ANU",age : 12},
    {name : "GANU",age : 30},
    {name : "JANU",age : 20},
    {name : "NAMU",age : 50},
    {name : "MAMMI",age : 20} 
]

function ListOfObjects() {
  return (
    <ul>
        <h3>This is Array of Objects</h3>
      {details.map((item, index) => (
        <li key={index}>
          Name: {item.name}, Age: {item.age}
        </li>
      ))}
    </ul>
  );
}



// export default ArrayItemsa;

export default ListOfObjects;








// function listItems(items) {
//     return items.map((item) => {
//         return (
//             <li key={item.id}>
//             {item.name}
//             </li>
//         );
//     });
// }