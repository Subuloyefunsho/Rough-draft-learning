/*

min(2, 5) == 2
min(3, -1) == -1
min(1, 1) == 1


function min(a, b){
  if(a > b){
    return b;
  } else{
    return a;
  }
}
console.log(min(2,5));

*/


//Get number greater than 100
let input = +prompt("Enter a number greater than 100", "")
for(; ;){
  if(input > 100 || !input) break;
  }