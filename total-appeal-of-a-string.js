/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    let curr=0;
    let ans=0;

    let lastInd=new Array(26).fill(-1);
    for(let i=0;i<s.length;i++)
    {
        curr+=i-lastInd[s.charCodeAt(i)-97];
        lastInd[s.charCodeAt(i)-97]=i;
        ans+=curr;
    }
    return ans;
    };
