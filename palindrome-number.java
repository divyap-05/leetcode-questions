class Solution {
    public boolean isPalindrome(int x) {
       int []num=new int [10];
       int i=0;
       int len = String.valueOf(x).length();
       if(x<0)
{return false;
}
if(x==0)
{return true;}   
    while(x!=0)
       {
       num[i]=x%10;
       x=x/10;
       i++; }
       int []temp=new int[len];
       i=0;
       for(int j=len-1;j>=0;j--)

       {temp[i]=num[j];
       i++;}
       for(int j=0;j<len;j++)
       {if(num[j]!=temp[j])
       {return false ;}}
       
       return true;
    }
    public static void main(String []args)
    {
        Scanner sc=new Scanner (System.in);
        int x=sc.nextInt();
        Solution b=new Solution();
        System.out.println(b.isPalindrome(x));
    }
}
