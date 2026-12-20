/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let a=nums.sort();
    let j=1;
    for(let i=1;i<a.length;i++)
    {if(a[i]===a[i-1])
    j++;
    else j=1;
    if(j>nums.length/2)
    return a[i];


    }
    return a[0];
};
