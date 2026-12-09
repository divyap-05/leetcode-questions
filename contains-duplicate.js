/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
   let a=new Set();

   
    for(let n of nums)
    {
        if(a.has(n))
        {
            return true;
        }
        a.add(n);
    }
    return false;
};
