/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function(s) {
    let i=0;
    let j=s.length-1;
    let t;
    while(j>i)
    {
       t= s[j];
       s[j]=s[i];
       s[i]=t;
       i++;
       j--;
    }
    return s;
};
