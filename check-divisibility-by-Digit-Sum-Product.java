class Solution {
    public boolean checkDivisibility(int n) {
        int sum=0,product=1;
      int   n2=n;
      if(n>=1&&n<=1000000){
while(n!=0)
{
    int n1=n%10;
    sum=sum+n1;
    product=product*n1;
    n=n/10;

}
if(n2%(sum+product)==0)
{
    return true;
}
      }
  return false;  }
}
