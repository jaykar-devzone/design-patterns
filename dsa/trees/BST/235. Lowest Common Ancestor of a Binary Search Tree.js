/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function (root, p, q) {

//  Optimize approach
    if(p.val < root.val && q.val < root.val){
       return lowestCommonAncestor(root.left, p, q);
    }else if(p.val > root.val && q.val > root.val){
      return  lowestCommonAncestor(root.right, p, q);
    }
    return root

    // Regular way, brute force
    // let ans = null
    // let traverse = (curr, p, q) => {
    //     if (!curr) return false;
    //     let leftFound = traverse(curr.left, p, q);
    //     let rightFound = traverse(curr.right, p, q);

    //     let isSame = curr.val === p.val || curr.val === q.val;
    //     // If i found any one side true then i should check my current node any may return 

    //     let canFound = ((leftFound || rightFound) && isSame) || (leftFound && rightFound)
    //     if (canFound) {
    //         ans = curr;
    //         return true;
    //     }
   
    //     // If not found then return boolean
    //     if (isSame) return true;

    //     // Must return the boolean answer weather found or not
    //     return leftFound || rightFound;
    // }
    // traverse(root, p, q)
    // return ans;
};