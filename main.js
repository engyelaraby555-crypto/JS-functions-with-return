//function Declaration 
function circlDecl(r = 1){
    return 3.14 * r * r;
}
console.log(circlDecl())

//other example

function  days (age)
{
    let result = age * 365;
    return result;
}
let day = days (21);

function  calcAgeByHours (age)
{
    let result = age * 24;
    return result;
}
let hours = calcAgeByHours (day);
console.log(hours);

//functon expression
const circleExpr = function(r = 1){
    return 3.14 * r * r;
}
 console.log(circleExpr())

 //other example

const calcHours = function(totalDays = 1){
    return totalDays * 24;
};

//Arrow function
cont = calcMinutes = (hours = 1) => hours * 60;
let x = days(21);
let y = calcHours(x);
let z = calcMinutes(y);
console.log(x, y, z);