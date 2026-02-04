
import express from 'express';
import authRoute from './routes/auth.route.js';
import errorHandler from './middleware/error.middleware.js';
import testRoute from './routes/test.route.js';

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});
app.use('/api/auth', authRoute);
app.use('/api/test', testRoute);

// ❗ Error middleware must be LAST
app.use(errorHandler);

export default app;
