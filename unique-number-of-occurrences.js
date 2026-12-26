/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function(arr) {
   let a=new Array(2001).fill(0);
   for(let i=0;i<arr.length;i++)
   {
    let d=arr[i];
    a[d+1000]++;
   } 
   let b=a.filter(r=>r!==0)
   let c=new Set(b)
   if(b.length!==c.size)
   return false;
   return true;
};
