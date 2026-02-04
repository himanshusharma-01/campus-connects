// 1️⃣ LOAD ENV FIRST (side-effect import)
import './config/env.js';

// 2️⃣ THEN import everything else
import connectDB from './config/db.js';
import app from './app.js';

const PORT = process.env.PORT || 5000;

// 3️⃣ THEN use env-dependent code
await connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
