let pet1={
    name:"Tommy",
    age:2,
    gender:"male",
    services:"wash",
    breed:"labrador",   
};
let pet2={
    name:"Maggie",
    age:3,
    gender:"female",
    services:"nail cut",
    breed:"poodle",   
};
let pet3={
    name:"Rocky",
    age:1,                  
    gender:"male",
    services:"grooming",
    breed:"german shepherd",   
};


let petlist=[pet1,pet2,pet3];
function displayPets(){
    let ListHTML="";

    for(let i=0;i<petlist.length;i++){
       ListHTML =  ListHTML+"<Li>"+petlist[i].name+"</Li>";
    }
    document.getElementById("pet-list").innerHTML=ListHTML;
}
displayPets();