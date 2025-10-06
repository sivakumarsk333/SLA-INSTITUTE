function fakePaymentAPI(amount)
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            resolve(`payment of ${amount} sucess`)
        },2000);
    });
}
async function makepayment()
{
    console.log("processing payment")
    const message=await fakePaymentAPI(500);
    console.log(message)
}
makepayment();

console.log("wait for taensition")
