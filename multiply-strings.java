class Solution {
    public String multiply(String num1, String num2) {int m = num1.length();
                int a,b;                                      int n= num2.length();
             int num[]=new int[n+m];        
for (int i= m-1; i>=0;i--)
               {
                                                          for(int j= n-1;j>=0;j--)
                                                          {a = num1.charAt(i)-'0';
                                                           b= num2.charAt(j)-'0';
                                                           int product = (a*b)+ num[i+j+1];
                                                           num[i+j+1]= product%10;
                                                              num[i+j]+= product/10;
                                                           }                        }
                                                      StringBuilder ay= new StringBuilder();
                                                      for(int i= 0; i<m+n;i++)
                                                      {if(num[i]!=0||ay.length()!=0)
                                                      ay.append(num[i]);}
                                                      if (ay.length()==0)
                                                      { ay.append(0);}
                                                      return  ay.toString();
                                                     }}
