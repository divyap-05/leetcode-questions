/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function(num) {
let sum=0;
let newnum=num;
       while(newnum>=10){
sum=0;
       
     while(newnum>0)
      {sum+=newnum%10;
    newnum=Math.floor(newnum/10);
    
    }
    newnum=sum;
  }return newnum;}
 
