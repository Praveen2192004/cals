// // const Array=["mahesh","kavin","sree","hari"];
// // document.getElementById('para1').innerHTML=Array[2];

// function add(a,b){
//     return a+b;
// }
// var a=10;
// var b=20;
// var c=add(a,b);
// document.getElementById('para1').innerHTML=c;
while(true){
var a=parseInt(prompt("enter first number:"));
var b=parseInt(prompt("enter second number"));
var op=prompt("enter operator");
var res;
if(op==='+'){
    res=a+b;
     document.getElementById('output').innerHTML+='output is '+res;
     break;
}
else if(op==='-'){
    res=a-b;
     document.getElementById('output').innerHTML+='output is '+res;
     break;
}
else if(op==='*'){
    res=a*b;
     document.getElementById('output').innerHTML+='output is '+res;
     break;
}
else if(op==='/'){
    res=a/b;
     document.getElementById('output').innerHTML+='output is '+res;
     break;
}
else{
    res='invalid operator';
}}