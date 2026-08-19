import { Router } from "express";
import { todoModel } from "../models/todo.model.js";

const router = Router();

router.get('/', async (req, res) => {
    try {
        res.status(200).json(await todoModel.find())
    } catch (error) {
        res.status(500).json({ message: "Error retrieving todos", error });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const todo = await todoModel.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving todo", error });
    }
});

router.post('/', async (req, res) => {
    try {
        const newToDo = await todoModel.create(req.body);
        res.status(201).json(newToDo);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error creating todo", error });
    }
});


router.patch('/:id', async (req, res) => {
    try {
        const todo = await todoModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ message: "Error updating todo", error });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const todo = await todoModel.findByIdAndDelete(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting todo", error });
    }
});

export default router;