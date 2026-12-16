export const wrap = fn => (req, res) => fn(req, res).catch(e => {
  console.error(e);
  res.status(500).json({ message: e.message });
});
export const fail = (res, code, message) => res.status(code).json({ message });
