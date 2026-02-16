


const number=[1,2,3];
const newnumber=number.map(function(n){
    return n*2;
})

const newnumber=number.map(n=>n*2);//=><li>{n}</li>

console.log(newnumber);



//filter

const newnum=number.filter(()=>n%2==0)
const n=[...number,5];