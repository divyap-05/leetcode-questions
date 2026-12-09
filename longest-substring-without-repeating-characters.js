/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let a=[];
    let len=0;
if(s.length===0)
return 0;
    a.push(s[0]);
    for(let i=1;i<s.length;i++){
    for(let j=0; j<a.length;j++)
    {
        if(s[i]===a[j]  )  
            {if(len<a.length)
        {len=a.length;}
        a.splice(0,j+1)
        break;

        }
    }
        a.push(s[i]);}
    
    if(a.length>len)
    {
        len=a.length;
    }


return len;}
;
