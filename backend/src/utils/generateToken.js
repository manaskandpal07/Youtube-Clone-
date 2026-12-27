// Login token banata hai (7 din tak valid)
import jwt from 'jsonwebtoken';

export default (userId) => jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });