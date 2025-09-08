import express from 'express';
import { json } from 'body-parser';
import TodoList from './components/TodoList';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());

app.get('/todos', (req, res) => {
    // TodoListからTodoアイテムを取得して返す処理を追加
    res.json(TodoList.getAll());
});

app.post('/todos', (req, res) => {
    // Todoアイテムを追加する処理を追加
    const newTodo = req.body;
    TodoList.add(newTodo);
    res.status(201).json(newTodo);
});

app.delete('/todos/:id', (req, res) => {
    // Todoアイテムを削除する処理を追加
    const id = req.params.id;
    TodoList.remove(id);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});