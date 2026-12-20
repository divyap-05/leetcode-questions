/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let min=prices[0];
    let prof=0;
    for(let i=1;i<prices.length;i++)
    {
        if(prices[i]<min)
        min=prices[i];
       else  if(prices[i]-min>prof)
     prof=prices[i]-min;

      
    }
   
    return prof;
};
