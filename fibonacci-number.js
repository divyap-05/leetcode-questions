/**
 * @param {number} n
 * @return {number}
 */
var fib = function(n) {
    let a=0;
    let b=1;
    let s=0;
    
    if(n===1)
    return 1;
    
    else {
    for(let i=2;i<n+1;i++)
    {s=a+b;
    
    a=b;
    b=s;

    }
    return s;}

};
