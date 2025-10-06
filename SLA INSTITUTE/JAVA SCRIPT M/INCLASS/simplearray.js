const colors =["red","blue","green","yellow"];
const numbers=[10,20,30];
numbers.push(40);
console.log(numbers[3])
console.log(colors[2])
console.log(numbers)
//example for loop
 for(let i=0;i<numbers.length;i++)
 {
    console.log(numbers[i])
 }

 //print single line of text use join()
 console.log(colors.join(","));

 //object
//
 let person={
   name:"sk",
   age:45,
   isStudent:true
 };
 console.log(person.name);
 person.city="new work";
 console.log(person.city);
 delete person.isStudent;
 console.log(person.isStudent);

 //print the object
 for(let key in person)
 {
   console.log(key+":"+person[key]);
 }

 //obj using function
 let user={
   name:"alice",//using this i want to fetch the name
   great:function()
   {
      console.log("hai I' am Alice")//boiler code not recommend
   }
 };
 user.great();
//
let user1={
   name:"sk",//using this i want to fetch the name
   great1:function()
   {
      console.log(this.name)//
   }
 };
 user1.great1();
 //
 //array object
 let flowers=[
{name:"rose",type:"flowering",color:"red"},
{name:"fern",type:"non-flowering",color:"green"},

 ];
 //loop thru all flowers
 flowers.forEach(flower=>{
   console.log(`${flower.name} is a ${flower.type} plant is usually ${flower.}`)
 });

