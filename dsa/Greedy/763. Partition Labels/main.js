/**
 * @param {string} s
 * @return {number[]}
 */
var partitionLabels = function (s) {
    let last = new Array(26).fill(-1);

    for(let i=0; i < s.length; i++){
        let curr = s.charCodeAt(i) - 97;
        last[curr] = i;
    }
    let start = 0;
    let end = 0;
    let result = []
    for(let i=0; i < s.length; i++){
        end = Math.max(end, last[s.charCodeAt(i) - 97])
        if(end === i){
            result.push(end-start+1);
            start = end + 1;
        }
    }
    return result;

};

// var partitionLabels = function(s) {
//     // Create a Intervals
//     let map = {};
//     for(let i=0; i < s.length; i++){
//         if(!map[s[i]]){
//             map[s[i]] = [i]
//         }
//         map[s[i]][1] = i;
//     }
//     let arr = [...Object.values(map)]
//     arr = merge(arr)
//     return arr
//     // merge it
// };

// function merge (arr) {
//     // arr.sort((a,b)=> a[0] - b[0])
//     if(arr.length === 0) return []
//     let result = [arr[0]];
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i][0] <= result[result.length-1][1]) {
//             // Overlapping
//             result[result.length-1][1] = Math.max(arr[i][1],result[result.length-1] [1] )
//         } else {
//             result.push(arr[i])
//         }
//     }

//     for(let i=0; i < result.length; i++){
//         result [i] = result[i][1] - result[i][0] + 1
//     }

//     return result;

// };