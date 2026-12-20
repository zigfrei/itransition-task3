function gcd(a, b) {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a;
}

export function lcm(x, y) {
  const natural = /^0*[1-9][0-9]*$/;
  if (!natural.test(x) || !natural.test(y)) return 'NaN';

  const a = BigInt(x);
  const b = BigInt(y);
  return ((a / gcd(a, b)) * b).toString();
}
