/**
 * @param {number[]} bills
 * @return {boolean}
 */
var lemonadeChange = function(bills) {
  let five=0;
  let ten=0;
  let twenty=0;
  for(let b of bills)
  {
    if(b===5)
    {
        five++;

    }
    else if(b===10)
    {
        if(five>0)
        {five--;
        ten++;}
        else return false;
    }
    else {
        if(ten>=1&&five>0)
        {ten--;
     five--;
     twenty++;
    }
    else if(five>=3)
    {five=five-3;
    twenty++;}
    else return false;
  }  }
  return true;
};
