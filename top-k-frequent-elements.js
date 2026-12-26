/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    let map1=new Map();
    let ans=[];
    for(let i=0;i<nums.length;i++)
    {
        if(!map1.has(nums[i])){
            
            map1.set(nums[i],1);

        }
        else {let c=map1.get(nums[i]);
        c++;
        map1.set(nums[i],c);
    }}
    let count=0;
    let ne=[...map1].sort((g,h)=>h[1]-g[1])
    for(let entry of ne)
   {
        {ans.push(entry[0]);
        count++;}
        if(count>=k)
        break;

    }
    return ans;
};
