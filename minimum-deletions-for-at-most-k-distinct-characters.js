var minDeletion = function(s, k) {
  let freq=[];
  let c=0;
  for(let i=0;i<26;i++)
  {
    freq[i]=0;
  }
  for(let i=0;i<s.length;i++)
  {
   freq[s.charCodeAt(i)-97]++;
  }  
  for(let i=0;i<26;i++)
  {
    if(freq[i]>0)
    {
c++;
    }
  }
  
  if(c<=k)
  return 0;
  else {
    let sfreq=freq.sort((a,b)=>a-b)
    let i=0;
    let e=0;
    while(c-k!==0&&i<26)
    {
        if(sfreq[i]!==0)
        {
e+=sfreq[i];
c--;

        }
        i++;

        
    }
    return e;
  }
};
