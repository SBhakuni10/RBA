import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from "react-router-dom";
import { Button, Avatar, Menu, MenuItem, IconButton, Drawer, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import EditIcon from '@mui/icons-material/Edit';
import DescriptionIcon from '@mui/icons-material/Description';
import LogoutIcon from '@mui/icons-material/Logout';
import logo from "../assets/profile.png";
import { logoutUser, signInSuccess } from "../redux/userSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector(state => state.user.currentUser);

  const [sectionsAnchorEl, setSectionsAnchorEl] = useState(null);
  const [avatarAnchorEl, setAvatarAnchorEl] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Load user from localStorage on mount (frontend simulation)
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) dispatch(signInSuccess(user)); // Use signInSuccess instead of setUser
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("currentUser");
    navigate("/sign-in");
  };

  const handleClose = () => {
    setSectionsAnchorEl(null);
    setAvatarAnchorEl(null);
    setIsDrawerOpen(false);
  };

  return (
    <nav>
      <AppBar position="static" style={{ backgroundColor: '#f0f0f0', color: 'black' }}>
        <Toolbar>
          {/* Mobile Drawer */}
          <IconButton edge="start" color="inherit" onClick={() => setIsDrawerOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Drawer anchor="left" open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
            <List>
              <ListItem button component={Link} to="/" onClick={handleClose}>
                <ListItemIcon><HomeIcon /></ListItemIcon>
                <ListItemText primary="Home" />
              </ListItem>
              {currentUser && (
                <>
                  <ListItem button component={Link} to="/profile" onClick={handleClose}>
                    <ListItemIcon><EditIcon /></ListItemIcon>
                    <ListItemText primary="Edit Resume" />
                  </ListItem>
                  <ListItem button component={Link} to="/templates" onClick={handleClose}>
                    <ListItemIcon><DescriptionIcon /></ListItemIcon>
                    <ListItemText primary="Templates" />
                  </ListItem>
                  <ListItem button onClick={handleLogout}>
                    <ListItemIcon><LogoutIcon /></ListItemIcon>
                    <ListItemText primary="Logout" />
                  </ListItem>
                </>
              )}
            </List>
          </Drawer>

          {/* Logo */}
          <img src={logo} alt="logo" width={40} height={40} />
          <Typography variant="h5" sx={{ flexGrow: 1, marginLeft: 2, fontWeight: 600 }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'black' }}>RESUME BUILDER</Link>
          </Typography>

          {/* Sections & Avatar */}
          {currentUser ? (
            <>
              <Button color="inherit" onClick={(e) => setSectionsAnchorEl(e.currentTarget)}>Sections</Button>
              <Menu anchorEl={sectionsAnchorEl} open={Boolean(sectionsAnchorEl)} onClose={handleClose}>
                <MenuItem onClick={() => { navigate('/profile'); handleClose(); }}>Profile</MenuItem>
                <MenuItem onClick={() => { navigate('/education'); handleClose(); }}>Education</MenuItem>
                <MenuItem onClick={() => { navigate('/projects'); handleClose(); }}>Projects</MenuItem>
                <MenuItem onClick={() => { navigate('/experience'); handleClose(); }}>Experience</MenuItem>
                <MenuItem onClick={() => { navigate('/extraDetails'); handleClose(); }}>Extra Details</MenuItem>
              </Menu>

              <Avatar
                src={currentUser.avatar || logo}
                alt="user"
                sx={{ cursor: 'pointer', marginLeft: 2 }}
                onClick={(e) => setAvatarAnchorEl(e.currentTarget)}
              />
              <Menu anchorEl={avatarAnchorEl} open={Boolean(avatarAnchorEl)} onClose={handleClose}>
                <MenuItem onClick={() => { navigate('/user-profile'); handleClose(); }}>My Profile</MenuItem>
                <MenuItem onClick={() => { navigate('/templates'); handleClose(); }}>Templates</MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <Link to="/sign-in">
              <Button color="inherit">Login</Button>
            </Link>
          )}
        </Toolbar>
      </AppBar>
    </nav>
  );
};

export default Navbar;
