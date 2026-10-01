/**
 * @param {string} s
 * @return {boolean}
 */

var isValid = function(s) {
    let k=[];
    if(s.length===1)
    return false
  
    for(let i=0;i<s.length;i++)
    {
        if(s[i]==='['||s[i]==='('||s[i]==='{')
        {
            k.push(s[i]);
        }
        else if (s[i]===')')
        {let a = k.pop();
        if(a==='(')
        {
            continue;
        }
        else
      { return false;}}

 else if (s[i]===']')
        {let a = k.pop();
        if(a==='[')
        {
            continue;
        }
        else
      { return false;}}
       else 
        {let a = k.pop();
        if(a==='{')
        {
            continue;
        }
        else
      { return false;}
      
      
    }
    
}
return k.length===0;
};
