/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
  let sum=0;
    for(let i=0;i<nums.length;i++)
    {
sum+=nums[i];
    }
    let a=nums.length;
    let b=(a*(a+1))/2;
    return b-sum;}
