class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        left = 0
        res = 0
        chardict = {}
        for right, char in enumerate(s):
            if char in chardict and chardict[char] >= left:
                left = chardict[char] + 1
            res = max(res,right - left +1)
            chardict[char] = right
        return res