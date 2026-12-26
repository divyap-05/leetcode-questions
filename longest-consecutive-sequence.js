/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    let set1=new Set(nums);
    let maxmax=0;
    let count,curr;

for (let s of set1)
{
if(!set1.has(s-1))
{count=1;
curr=s;
    while(set1.has(curr+1))
    {
        count++;
        curr++;
    }
maxmax=Math.max(maxmax,count);
}
}
return maxmax;
};
