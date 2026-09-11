class Solution:
    def reverse(self, x: int) -> int:
        rev=0
        i=0
       
        if(x<0):
            x=-x
            
            while(x!=0):
                
                num=x%10
                rev=rev*10+num

                x=x//10
            if (-2**31 <= rev and rev<=(2**31) - 1):
            
                return -rev                    
        elif (x==0):
            return 0
        else:
            while(x!=0):
                
                num=x%10
                rev=rev*10+num

                x=x//10
            if (-2**31 <= rev and rev<=(2**31) - 1):
            
                return rev   
        return 0
