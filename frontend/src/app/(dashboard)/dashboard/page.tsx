"use client";

import { useEffect, useState } from "react";
import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "@/lib/api";

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);

  const fetchStats = async () => {
    const { data } = await api.get("/dashboard");
    setStats(data);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    ["Total Leads", stats?.totalLeads || 0],
    ["Converted Leads", stats?.convertedLeads || 0],
    ["Lost Leads", stats?.lostLeads || 0],
    ["Total Tasks", stats?.totalTasks || 0],
    ["Completed Tasks", stats?.completedTasks || 0],
    ["Total Revenue", `₹${stats?.totalRevenue || 0}`]
  ];

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} mb={3}>Dashboard</Typography>

      <Grid container spacing={3}>
        {cards.map(([label, value]) => (
          <Grid item xs={12} sm={6} md={4} key={label}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">{label}</Typography>
                <Typography variant="h4" fontWeight={800}>{value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>Lead Status Overview</Typography>
          <Box sx={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={stats?.statusData?.map((x: any) => ({ status: x._id, count: x.count })) || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
