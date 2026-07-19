// https://leetcode.com/problems/permutations/description/

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function (nums) {
    const result = [];
    const used = new Set();

    function backtrack(path) {
        if (path.length === nums.length) {
            result.push([...path]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {
            if (used.has(nums[i])) continue;

            used.add(nums[i]);
            path.push(nums[i]);

            backtrack(path);

            path.pop();
            used.delete(nums[i]);
        }
    }

    backtrack([]);
    return result;
};