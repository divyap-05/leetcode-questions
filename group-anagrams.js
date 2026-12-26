/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
let map1=new Map();

for(let i=0;i<strs.length;i++)
{let freq=new Array(26).fill(0)
    for (let s of strs[i] )
    {freq[s.charCodeAt(0)-97]++;
    }
   let hash=freq.join("-");
    if(!map1.has(hash))
    {map1.set(hash,[]);}
    map1.get(hash).push(strs[i])
    
 }
   
return [...map1.values()] 
};
