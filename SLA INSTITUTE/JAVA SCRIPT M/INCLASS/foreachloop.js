//you can't use break or return a array
//array.foreach(value,index)
let fruits=["apple","jackfruit","chikku"];
fruits.forEach(function(fruits,index)
{
    console.log(index+":"+fruits)
});
//using map
let numbers=[1,2,3]
numbers.forEach(num=>{
    console.log(num*2);
});

let n=[1,2,3,4];
// let doubled=n.map((num)=>num*2)
// console.log(doubled)

n.forEach((num)=>{
console.log(num*2)
})
console.log()

//converting map() to foreach()
let num=[1,2,3];
let doub=[];//empty 
num.forEach((n1)=>{
doub.push(n*2)
})
console.log(doub)