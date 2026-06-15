const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, status } = req.body;
    const userId = req.user.userId;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        dueDate: dueDate ? new Date(dueDate) : null,
        status: status || 'PENDING',
        userId
      }
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea' });
  }
};

const getTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { status } = req.query;

    const where = { userId };
    if (status) where.status = status;

    const tasks = await prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
};

const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const task = await prisma.task.findFirst({
      where: { id: parseInt(id), userId }
    });

    if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tarea' });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    const { title, description, status, dueDate } = req.body;

    const task = await prisma.task.updateMany({
      where: { id: parseInt(id), userId },
      data: {
        title,
        description,
        status,
        dueDate: dueDate ? new Date(dueDate) : null,
        updatedAt: new Date()
      }
    });

    if (task.count === 0) return res.status(404).json({ error: 'Tarea no encontrada' });

    res.json({ message: 'Tarea actualizada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const task = await prisma.task.deleteMany({
      where: { id: parseInt(id), userId }
    });

    if (task.count === 0) return res.status(404).json({ error: 'Tarea no encontrada' });

    res.json({ message: 'Tarea eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };