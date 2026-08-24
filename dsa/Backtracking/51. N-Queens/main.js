/**
 * @param {number} n
 * @return {string[][]}
 * 
 * SELF Written code
 */
var solveNQueens = function (n) {
    let result = [];

    let backtrack = (path, row, blockedPlace) => {
        if (row === n) {
            result.push([...path])
            return;
        }

        for (let j = 0; j < n; j++) {
            // Blocked places for row+1, j
            //  If place available then do backtrack(path,row+1,blockedPlace)
            if (!(blockedPlace.has(`${row}${j}`))) {
                // Build a Queen position and push to path
                let str = new Array(n).fill(".");
                str[j] = "Q";
                path.push(str.join(""));
                backtrack(path,
                    row + 1,
                    new Set([...blockedPlace, ...manageBlockPlace(row, j)]
                    ))
                path.pop();
            }
            // If not availbel then continue increment

        }
    }

    let manageBlockPlace = (row, col, p1) => {
        let blockedPlace = []
        // let blockedPlace = [];
        // return result arracy
        // BLock left side place
        // Block right side place
        let j = 0;
        while (j < n) {
            blockedPlace.push(`${row}${j}`);
            j++;
        }

        // Block left diagonal
        let i = row;
        j = col;
        i = i + 1;
        j = j - 1;
        while (i < n && j >= 0) {
            blockedPlace.push(`${i}${j}`);
            i = i + 1;
            j = j - 1;
        }
        // Block right diagonal
        i = row + 1;
        j = col + 1;
        while (i < n && j < n) {
            blockedPlace.push(`${i}${j}`);
            i = i + 1;
            j = j + 1;
        }

        // Move vertical
        i = row
        while (i < n) {
            blockedPlace.push(`${i}${col}`);
            i++;
        }

        return new Set([...blockedPlace]);
    }



    for (let j = 0; j < n; j++) {
        let blockedPlace = manageBlockPlace(0, j, []);
        let str = new Array(n).fill(".");
        str[j] = "Q"
        backtrack([str.join("")], 1, blockedPlace);
    }
    return result;
};