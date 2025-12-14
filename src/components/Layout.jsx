import React from "react";
import { Outlet, Link as RouterLink } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Link from "@mui/material/Link";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useAuth } from "../hooks/useAuth";

const navItems = [
  { title: "Dashboard", to: "/" },
  { title: "Complaints", to: "/complaints" },
  { title: "Reports", to: "/reports" },
];

export default function Layout() {
  const [open, setOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const openMenu = (e) => setAnchorEl(e.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flex: 1 }}>
            Control Panel
          </Typography>

          {user ? (
            <>
              <Typography variant="body2" sx={{ mr: 2 }}>
                {user.username}
              </Typography>
              <IconButton color="inherit" onClick={openMenu} size="small">
                <Avatar sx={{ width: 32, height: 32 }}>
                  {(user.username || "U")[0].toUpperCase()}
                </Avatar>
              </IconButton>
              <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={closeMenu}>
                <MenuItem component={RouterLink} to="/">
                  Dashboard
                </MenuItem>
                <MenuItem component={RouterLink} to="/reports">
                  Reports
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    closeMenu();
                    logout();
                  }}
                >
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Box component="nav">
              <Link
                component={RouterLink}
                to="/login"
                color="inherit"
                sx={{ ml: 2 }}
              >
                Login
              </Link>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <List>
            {navItems.map((i) => (
              <ListItem key={i.to} button component={RouterLink} to={i.to}>
                <ListItemText primary={i.title} />
              </ListItem>
            ))}
            {user ? (
              <>
                <ListItem button component={RouterLink} to="/profile">
                  <ListItemText primary="My profile" />
                </ListItem>
                {user.role === "Admin" ? (
                  <>
                    <ListItem button component={RouterLink} to="/departments">
                      <ListItemText primary="Departments" />
                    </ListItem>
                    <ListItem button component={RouterLink} to="/employees">
                      <ListItemText primary="Employees" />
                    </ListItem>
                  </>
                ) : null}
                <ListItem button component={RouterLink} to="/attachments">
                  <ListItemText primary="Attachments" />
                </ListItem>
                <ListItem button onClick={logout}>
                  <ListItemText primary="Logout" />
                </ListItem>
              </>
            ) : null}
          </List>
        </Box>
      </Drawer>

      <Box className="app-content">
        <Outlet />
      </Box>
    </Box>
  );
}
