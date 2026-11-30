/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function (intervals) {
    intervals.sort((a, b) => a[0] - b[0])
    const merged = [intervals[0]]
    for (let right = 1; right < intervals.length; right++) {
        var last = merged[merged.length - 1]
        if (last[1] >= intervals[right][0]) {
            last[1] = Math.max(last[1], intervals[right][1])
        } else {
            merged.push(intervals[right]);
        }
    }
    return merged
};