import express from 'express';
import mysql from 'mysql';
import cors from 'cors';
// import axios from 'axios';


const app = express();
app.use(cors());
app.use(express.json());


const databaseConnection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'crud'
});

app.get('/', (req, res) => {
    databaseConnection.query('SELECT * FROM students', (error, results) => {
      if (error) {
        console.error('Error fetching data from database:', error);
        res.status(500).send('Internal Server Error');
      } else {
        res.json(results);
      }
    });
  }
);


app.post('/create', (req, res) => {
  const query = `INSERT INTO students (name, email, address) VALUES (?, ?, ?)`;
  console.log(req.body);
  const values = [
    req.body.name,
    req.body.email,
    req.body.address
  ];
  databaseConnection.query(query, values, (error, result) => {
    if (error) {
      console.error('Error creating data in database:', error);
      return res.status(500).json(error);
    } else {
      return res.status(200).json(result);
    }
  });
});
  

app.get('/read/:id', (req, res) => {
  const id = req.params.id;
  const query = `SELECT * FROM students WHERE id = ?`;
    databaseConnection.query(query, [id], (error, result) => {
      if (error) {
        console.error('Error fetching data from database:', error);
        return res.status(500).json(error);
      } else {
        return res.status(200).json(result);
      }
    });
});

app.put('/update/:id', (req, res) => {
  const id = req.params.id;
  const query = `UPDATE students SET name = ?, email = ?, address = ? WHERE id = ?`;
  const values = [
    req.body.name,
    req.body.email,
    req.body.address,
    id
  ];
  databaseConnection.query(query, values, (error, result) => {
    if (error) {
      console.error('Error updating data in database:', error);
      return res.status(500).json(error);
    } else {
      return res.status(200).json(result);
    }
  });
});

app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;
  const query = `DELETE FROM students WHERE id = ?`;
  databaseConnection.query(query, [id], (error, result) => {
    if (error) {
      console.error('Error deleting data from database:', error);
      return res.status(500).json(error);
    } else {
      return res.status(200).json(result);
    }
  });
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});