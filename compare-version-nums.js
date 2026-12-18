var compareVersion = function(version1, version2) {
   let a=version1.split(".");
    let b=version2.split("."); 
    let i;
    for( i=0;i<(a.length>b.length?b.length:a.length);i++)
    {
        if(a[i]==b[i])
       continue;
       else if(Number(a[i])<Number(b[i]))
       return -1;
       else if (Number(a[i])>Number(b[i]))
        return 1;
    }
    while(i<a.length)
    {
        if(Number(a[i])==0)
        i++;
       
        else if(Number(a[i])>0)
        return 1;
        else if(Number(a[i])<0)
        return -1;
    }
    while(i<b.length){
         if(Number(b[i])==0)
         i++;
     
        else if(Number(b[i])>0)
        return -1;
        else if(Number(b[i])<0)
        return 1;}
    return 0;
};
