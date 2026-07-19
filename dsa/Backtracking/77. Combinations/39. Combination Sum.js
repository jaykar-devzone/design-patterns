// https://leetcode.com/problems/combination-sum/

/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 *
 * Time Complexity:  O(N^(T/M + 1))
 *   - N = number of candidates, T = target, M = minimum candidate value
 *   - The recursion tree has at most (T/M + 1) levels (depth), since each recursive
 *     call reduces the remaining target by at least M.
 *   - At each level we branch up to N times, giving O(N^(T/M + 1)) nodes in the tree.
 *   - Each leaf copies the current path, which costs O(T/M) in the worst case.
 *
 * Space Complexity: O(T/M)
 *   - The recursion call stack depth is at most T/M (target divided by smallest candidate).
 *   - The `path` array also grows at most to length T/M at any point.
 *   - Output space (storing all combinations) is not counted in auxiliary space.
 */
var combinationSum = function (arr, target) {

    let result = [];
    let n = arr.length;
    let backtrack = (path, sum, start) => {
        if (sum === target) {
            result.push([...path]);
            return;
        }
        for (let i = start; i < n; i++) {
            if (sum + arr[i] <= target) {
                path.push(arr[i]);
                backtrack(path, sum + arr[i],i);
                path.pop();
            }
        }
    }
    backtrack([], 0, 0)
    return result;
};