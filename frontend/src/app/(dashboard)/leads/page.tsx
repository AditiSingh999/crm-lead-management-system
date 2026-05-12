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
import { Lead, User } from "@/types";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  source: "Website",
  status: "New",
  priority: "Medium",
  dealValue: 0,
  notes: "",
  assignedTo: ""
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState<any>(initialForm);
  const [search, setSearch] = useState("");

  const fetchLeads = async () => {
    const { data } = await api.get(`/leads?search=${search}`);
    setLeads(data);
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
    fetchLeads();
    fetchUsers();
  }, []);

  const createLead = async () => {
    await api.post("/leads", form);
    setForm(initialForm);
    fetchLeads();
  };

  const updateStatus = async (id: string, status: string) => {
    await api.put(`/leads/${id}`, { status });
    fetchLeads();
  };

  const deleteLead = async (id: string) => {
    await api.delete(`/leads/${id}`);
    fetchLeads();
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} mb={3}>Lead Management</Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>Add New Lead</Typography>
          <Grid container spacing={2}>
            {["name", "email", "phone", "company"].map((field) => (
              <Grid item xs={12} md={3} key={field}>
                <TextField
                  fullWidth
                  label={field}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                />
              </Grid>
            ))}

            <Grid item xs={12} md={3}>
              <TextField select fullWidth label="Source" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
                {["Website", "Referral", "LinkedIn", "Ads", "Cold Call", "Other"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}
              </TextField>
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField select fullWidth label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {["Low", "Medium", "High"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}
              </TextField>
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Deal Value"
                type="number"
                value={form.dealValue}
                onChange={(e) => setForm({ ...form, dealValue: Number(e.target.value) })}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField select fullWidth label="Assign To" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
                {users.map((user) => <MenuItem key={user._id} value={user._id}>{user.name}</MenuItem>)}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" onClick={createLead}>Create Lead</Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField label="Search leads" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Button variant="outlined" onClick={fetchLeads}>Search</Button>
      </Box>

      <Grid container spacing={2}>
        {leads.map((lead) => (
          <Grid item xs={12} md={6} key={lead._id}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700}>{lead.name}</Typography>
                <Typography color="text.secondary">{lead.company} • {lead.email}</Typography>
                <Typography mt={1}>Phone: {lead.phone}</Typography>
                <Typography>Assigned: {lead.assignedTo?.name || "Not assigned"}</Typography>
                <Typography>Deal Value: ₹{lead.dealValue}</Typography>

                <Box sx={{ display: "flex", gap: 1, mt: 2, flexWrap: "wrap" }}>
                  <Chip label={lead.status} color={lead.status === "Converted" ? "success" : "primary"} />
                  <Chip label={lead.priority} color={lead.priority === "High" ? "error" : "default"} />
                  <Chip label={lead.source} />
                </Box>

                <Box sx={{ display: "flex", gap: 1, mt: 2, flexWrap: "wrap" }}>
                  {["Contacted", "Follow-up", "Converted", "Lost"].map((status) => (
                    <Button key={status} size="small" variant="outlined" onClick={() => updateStatus(lead._id, status)}>
                      {status}
                    </Button>
                  ))}
                  <Button size="small" color="error" onClick={() => deleteLead(lead._id)}>Delete</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
