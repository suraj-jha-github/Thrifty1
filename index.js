

function longestKDiffSubsequence(arr, k) {
    const n = arr.length;

    const unique = Array.from(new Set(arr));
    unique.sort((a, b) => a - b);

    const indexMap = new Map();
    unique.forEach((val, idx) => {
        indexMap.set(val, idx);
    });


    const dp = new Array(unique.length).fill(0);

    function getMaxInRange(valMin, valMax) {
        let l = lowerBound(unique, valMin);
        let r = upperBound(unique, valMax);
        let maxVal = 0;
        for (let i = l; i < r; i++) {
            maxVal = Math.max(maxVal, dp[i]);
        }
        return maxVal;
    }

    let result = 0;
    for (let num of arr) {
        let valMin = num - k;
        let valMax = num + k;
        let maxPrev = getMaxInRange(valMin, valMax);
        let idx = indexMap.get(num);
        dp[idx] = Math.max(dp[idx], maxPrev + 1);
        result = Math.max(result, dp[idx]);
    }

    return result;

    function lowerBound(arr, target) {
        let low = 0, high = arr.length;
        while (low < high) {
            let mid = Math.floor((low + high) / 2);
            if (arr[mid] < target) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    function upperBound(arr, target) {
        let low = 0, high = arr.length;
        while (low < high) {
            let mid = Math.floor((low + high) / 2);
            if (arr[mid] <= target) low = mid + 1;
            else high = mid;
        }
        return low;
    }
}



console.log('Test 1:', longestKDiffSubsequence([1, 5, 3, 4, 2], 2), '=> expected 4');
console.log('Test 2:', longestKDiffSubsequence([1, 2, 3, 4], 1), '=> expected 4');
console.log('Test 3:', longestKDiffSubsequence([1, 10, 20], 5), '=> expected 1');
console.log('Test 4:', longestKDiffSubsequence([5, 5, 5], 0), '=> expected 3');
console.log('Test 5:', longestKDiffSubsequence([-1, -3, -2, 0], 2), '=> expected 4');
console.log('Test 6:', longestKDiffSubsequence([8, 1, 4, 7, 10, 9], 3), '=> expected 4');
