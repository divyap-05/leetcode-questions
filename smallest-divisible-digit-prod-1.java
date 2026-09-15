class Solution {
    public int smallestNumber(int n, int t) {
     int s=n;
     int k=n;
       for(int i=k;i<k+10;i++)
        {n =s;
            int product=1;
             while(n!=0)
        {int d=n%10;
        
        product=product*d;
        n=n/10;
        }
        if(product%t==0)
        return s;
        else 
        s=s+1;

    }
    return s;
}
}
