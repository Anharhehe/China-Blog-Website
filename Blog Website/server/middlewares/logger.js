// middleware/logger.js

// 1) Request & Response Logger
function requestLogger(req, res, next) {
  const start = Date.now();
  
  // Log incoming request
  console.log(`→ [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log(`   Params:   `, req.params);
  console.log(`   Query:    `, req.query);
  console.log(`   Body:     `, req.body);

  // After response is sent, log status and duration
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`← [${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} ${res.statusMessage}; ${duration}ms`);
  });

  next();
}

// 2) Error Logger (must be registered after all routes)
function errorLogger(err, req, res, next) {
  console.error(`‼ [${new Date().toISOString()}] ERROR on ${req.method} ${req.originalUrl}`);
  console.error(`   Error message:`, err.message);
  console.error(`   Stack trace:  `, err.stack);

  // You can choose to send a generic 500 or re-throw
  res.status(500).json({ error: 'Internal Server Error' });
}

module.exports = {
  requestLogger,
  errorLogger,
};
