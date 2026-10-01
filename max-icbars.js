/**
 * @param {number[]} costs
 * @param {number} coins
 * @return {number}
 */
var maxIceCream = function(costs, coins) {
 costs.sort((x,y)=>x-y)   ;
 let sum=0;
 let i=0;
 for( ;i<costs.length;i++)
 {if(sum+costs[i]<=coins)
{sum=sum+costs[i];


 }
 else
 return i;

}return i;
};
