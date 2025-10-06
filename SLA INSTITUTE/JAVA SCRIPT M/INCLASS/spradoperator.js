const a1=[1,2,3,]
const a2=[...a1]//shallow copy//unchaged
console.log(a2)
a1.push(5)
console.log(a2)

const org =[3,45,6]
const res =[...org,4,5]
console.log(org)
console.log(res)

//desructing array
const[first,...rest]=[10,20,30,40]
console.log(first)
console.log(rest)

//desructing objects:
const users={name:'arun',age:30,city:"goa"};
const{name,...other}=users;
console.log(name)
console.log(other)
