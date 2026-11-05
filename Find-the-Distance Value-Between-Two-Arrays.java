class Solution {
    public int findTheDistanceValue(int[] arr1, int[] arr2, int d) {
      int c=0;
      int t,j,e;
        for(int i=0;i<arr1.length;i++)
        {t=1;
            for (j=0;j<arr2.length;j++)
            {if(arr1[i]>arr2[j])
            e=arr1[i]-arr2[j];
            else 
            e=arr2[j]-arr1[i];


if (e<=d)
{t=0;
break;}
            }
             if((j==arr2.length)&&t!=0)
        c++;
    }
   return c;     }
        
     
}
