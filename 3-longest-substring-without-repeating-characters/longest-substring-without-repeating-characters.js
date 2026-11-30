/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
    var left = 0;
    const seenmap = new Map();
    var maxc = 0;
    for (let right = 0; right < s.length; right++) {
        let ch = s[right]
        if (seenmap.has(ch) && seenmap.get(ch) >= left) {
            left = seenmap.get(ch) + 1;
        }
        seenmap.set(ch, right)
        maxc = Math.max(maxc, right - left + 1)
    }
    return maxc
};