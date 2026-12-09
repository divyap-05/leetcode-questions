/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    let a=[];
    for(let i =0;i<26;i++)
{
    a[i]=0;
}
    for(let b of s)
    {a[b.charCodeAt(0)-97]++;
    

    }
    for(let i=0;i<s.length;i++)
    {
        if(a[s.charCodeAt(i)-97]===1)
        return i;
    }
    return -1;
};
