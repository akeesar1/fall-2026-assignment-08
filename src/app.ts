import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});


function getOperands(a: unknown, b: unknown) {
  if (
    typeof a !== 'string' ||
    typeof b !== 'string' ||
    a.trim() === '' ||
    b.trim() === ''
  ) {
    return null;
  }

  const numA = Number(a);
  const numB = Number(b);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    return null;
  }

  return { numA, numB };
}

// Add endpoint
app.get('/api/v1/add', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.json({ result: operands.numA + operands.numB });
});

// Subtract endpoint
app.get('/api/v1/subtract', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.json({ result: operands.numA - operands.numB });
});

// Multiply endpoint
app.get('/api/v1/multiply', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.json({ result: operands.numA * operands.numB });
});

// Divide endpoint
app.get('/api/v1/divide', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  if (operands.numB === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }

  return res.json({ result: operands.numA / operands.numB });
});
