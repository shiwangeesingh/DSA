var memo = [0, 1, 1];
function fibonacci(n) {
  if (memo[n] !== undefined) return memo[n];
  return (
    memo[n] =
      fibonacci(n - 1) +
      fibonacci(n - 2)
  );
}

console.log(fibonacci(10)); // 55