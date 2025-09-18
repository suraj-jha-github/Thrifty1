Goal: Find the longest subsequence where consecutive elements differ by at most k.

Observation: For each element arr[i], we want to know the longest valid subsequence ending in a previous number within [arr[i] - k, arr[i] + k].

Steps:

Coordinate Compression: Since arr[i] can be very large, we map all unique values to a smaller index space.

Dynamic Programming + Binary Search:

Maintain a dp array where dp[i] = length of longest valid subsequence ending at value unique[i].

For each arr[i], use binary search to find all dp[j] where unique[j] is within arr[i] - k and arr[i] + k, then take the max and update.

Return the maximum dp[i] value.

Time Complexity: O(n log n) due to sorting and binary searches.