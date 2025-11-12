function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 2; i <= limit; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(2));
console.log(isPrime(15));
console.log(isPrime(17));