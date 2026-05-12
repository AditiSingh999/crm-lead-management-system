"use client";

import {
  AppBar,
  Box,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography
} from "@mui/material";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const drawerWidth = 240;

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Leads", href: "/leads" },
  { label: "Tasks", href: "/tasks" },
  { label: "Users", href: "/users" }
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            CRM Lead Manager
          </Typography>
          <Typography sx={{ mr: 2, display: { xs: "none", sm: "block" } }}>
            {user?.name} ({user?.role})
          </Typography>
          <Button color="inherit" onClick={logout}>Logout</Button>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          display: { xs: "none", md: "block" },
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box", pt: 8 }
        }}
      >
        <List>
          {navItems.map((item) => (
            <ListItemButton key={item.href} component={Link} href={item.href}>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 4 },
          mt: 8,
          ml: { xs: 0, md: `${drawerWidth}px` }
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
