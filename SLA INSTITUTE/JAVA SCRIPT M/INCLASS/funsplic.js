//1.arrow function
const num=() =>
{
    console.log("this num is even")
}
num()
// function sla()//traditional functions
// {
//     console.log("this is a sla")
// }
// sla()


//2.arrow functon with single parameter
 const s=x=>x*x
 console.log(s(6))

 const add=(a,b)=>a+b;
 console.log(add(2,3));


const add1=()=>
    console.log("num is aeven")
add1()

//3.arrow function with multiple parameter
 
const s1=(x1,y1,z1)=>
{
    console.log(x1+y1+z1)
}
s1(10,20,30)
//example
let e()
for(i=1;i<=10;i++)
{
    if(2%=0)
    {
        console.log("even")
    }
    else{
        console.log("odd")
    }
}
//arrow functin with default parametre
const s4=(x2,y2,z2=30)=>
{
    console.log(x2+" "+y2+" "+z2);
}
s4(10,20);