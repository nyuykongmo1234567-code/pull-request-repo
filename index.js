var name ="John";
let age =19;

console.log(name);
console.log ("I am called " + name);

// CONDITIONAL STATEMENTS

if(age > 70){
 console.log( "Go and rest" + name +"you are" + age)
}
else if( age >=18){
  console.log ("Active adult , go and work" + name)
}else{

 console.log("Sorry minor, go home to daddy" + name)
}

 let amount =1
  do {
  console.log ( "The amount is " + amount  )
  amount++

} while (amount <5)

  // CREATING FUNCTION IN JS

function greetUser(username){
console.log("Hello you are active " + username )

}
 
// CALLING THE FUNCTION TO GREET A PARTICULAR USER.

greetUser(name)