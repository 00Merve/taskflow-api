const fs = require("fs");
const path = require("path");

const dataFilePath = path.join(__dirname, "../data/tasks.json");

const readTasks = () => {
  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, "[]", "utf8");
    return [];
  }
  const rawData = fs.readFileSync(dataFilePath, "utf8").trim();
  if (!rawData) {
    return [];
  }
  return JSON.parse(rawData);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2), "utf8");
};

// Tüm görevleri listele (GET /tasks)
const getAllTasks = (req, res) => {
  const tasks = readTasks();
  res.status(200).json({
    count: tasks.length,
    data: tasks
  });
};

// Tek görevin detayını getir (GET /tasks/:id)
const getTaskById = (req, res) => {
  const tasks = readTasks();
  const taskId = Number(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      message: "Görev bulunamadı."
    });
  }

  res.status(200).json({ data: task });
};

// Yeni görev ekle (POST /tasks)
const createTask = (req, res) => {
  const { title, description, status, priority, assignee } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Görev başlığı (title) zorunludur."
    });
  }

  const tasks = readTasks();
  const nextId =
    tasks.length > 0 ? Math.max(...tasks.map((t) => Number(t.id) || 0)) + 1 : 1;

  const newTask = {
    id: nextId,
    title,
    description: description || "",
    status: status || "pending",
    priority: priority || "medium",
    assignee: assignee || "unassigned",
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({
    message: "Görev başarıyla oluşturuldu.",
    data: newTask
  });
};

// Görevi güncelle (PUT /tasks/:id)
const updateTask = (req, res) => {
  const tasks = readTasks();
  const taskId = Number(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Güncellenecek görev bulunamadı."
    });
  }

  const { title, description, status, priority, assignee } = req.body;
  const currentTask = tasks[taskIndex];

  const updatedTask = {
    ...currentTask,
    title: title !== undefined ? title : currentTask.title,
    description: description !== undefined ? description : currentTask.description,
    status: status !== undefined ? status : currentTask.status,
    priority: priority !== undefined ? priority : currentTask.priority,
    assignee: assignee !== undefined ? assignee : currentTask.assignee,
    updatedAt: new Date().toISOString()
  };

  tasks[taskIndex] = updatedTask;
  writeTasks(tasks);

  res.status(200).json({
    message: "Görev başarıyla güncellendi.",
    data: updatedTask
  });
};

// Görevi sil (DELETE /tasks/:id)
const deleteTask = (req, res) => {
  const tasks = readTasks();
  const taskId = Number(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Silinecek görev bulunamadı."
    });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);
  writeTasks(tasks);

  res.status(200).json({
    message: "Görev başarıyla silindi.",
    data: deletedTask
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};