import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Hello world!',
  });
});

app.get('/todos', (req, res) => {
  res.status(200).json({
    message: ['task 1', 'task 2', 'task 3'],
  });
});

app.post('/students', (req, res) => {
  res.status(201).json({
    message: ['students 1', 'students 2', 'students 3'],
  });
});

app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});

console.log('test');
