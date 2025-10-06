let globalvar="i am golbal of war"

function showglobal()
{
    console.log(globalvar)
    let name="siva";
    console.log("hello "+name)

}
showglobal()
console.log(globalvar)
 //console.log("hello "+name)//unable to access local varaiable
 {
    const inside=42//block level varaiable
    console.log(inside)
 }
console.log(typeof inside);//undefind

{
var insider = 42;
}
console.log(typeof insider )