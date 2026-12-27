// Saare errors yahan pakde jaate hain, taaki server crash na ho
export default function errorHandler(err, req, res, next) {
  console.error(err.message);
  if (err.name === 'CastError') return res.status(404).json({ message: 'Not found' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  res.status(500).json({ message: 'Something went wrong' });
}