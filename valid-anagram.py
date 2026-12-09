class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if (1 <= len(s) and len(t) <= 5 * 10**4):
            a=sorted(s)
            d=sorted(t)
            return a==d
        else :
            return False    
