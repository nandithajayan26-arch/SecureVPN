export const format = {
  emailLike: (s: string) => /\S+@\S+\.\S+/.test(s),
  truncate: (s: string, n = 24) => (s.length > n ? `${s.slice(0, n - 1)}…` : s),
  currency: (n: number) => `$${n.toFixed(2)}`,
};
