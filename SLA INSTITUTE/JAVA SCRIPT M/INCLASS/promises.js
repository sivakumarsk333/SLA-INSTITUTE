//op apperas after 1 sec
function getnumber(num)
{
    return new Promise(function(resolve)
        {
            setTimeout(function(){
                resolve(num);
            },500);
        });
    
}
getnumber(2)//RETURN S PROMISE THAT
.then(function(n)
{
    return getnumber(n*3);
})
.then(function(n2){
    console.log("result",n2);
})