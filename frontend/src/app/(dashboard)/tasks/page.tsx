"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  TextField,
  Typography
} from "@mui/material";
import api from "@/lib/api";
import { Task, User } from "@/types";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  assignedTo: ""
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState<any>(initialForm);

  const fetchTasks = async () => {
    const { data } = await api.get("/tasks");
    setTasks(data);
  };

  const fetchUsers = async () => {
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const createTask = async () => {
    await api.post("/tasks", form);
    setForm(initialForm);
    fetchTasks();
  };

  const updateTask = async (id: string, status: string) => {
    await api.put(`/tasks/${id}`, { status });
    fetchTasks();
  };

  const deleteTask = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} mb={3}>Task Management</Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>Create Task</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField fullWidth label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField fullWidth label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField select fullWidth label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {["Low", "Medium", "High"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField select fullWidth label="Assign To" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
                {users.map((user) => <MenuItem key={user._id} value={user._id}>{user.name}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Button variant="contained" onClick={createTask}>Create Task</Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {tasks.map((task) => (
          <Grid item xs={12} md={6} key={task._id}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700}>{task.title}</Typography>
                <Typography color="text.secondary">{task.description}</Typography>
                <Typography mt={1}>Assigned: {task.assignedTo?.name || "Not assigned"}</Typography>
                <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                  <Chip label={task.status} color={task.status === "Completed" ? "success" : "primary"} />
                  <Chip label={task.priority} color={task.priority === "High" ? "error" : "default"} />
                </Box>
                <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                  {["Pending", "In Progress", "Completed"].map((status) => (
                    <Button key={status} size="small" variant="outlined" onClick={() => updateTask(task._id, status)}>
                      {status}
                    </Button>
                  ))}
                  <Button size="small" color="error" onClick={() => deleteTask(task._id)}>Delete</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
