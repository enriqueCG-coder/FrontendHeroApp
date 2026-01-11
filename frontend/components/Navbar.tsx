"use client";

import Link from "next/link";
import { AppBar, Toolbar, Button, Typography, Box } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1 }}
        >
          Hero App
        </Typography>

        <Box>
          <Button
            color="inherit"
            component={Link}
            href="/"
          >
            Home
          </Button>
          <Button
            color="inherit"
            component={Link}
            href="/powers"
          >
            Powers
          </Button>
          <Button
            color="inherit"
            component={Link}
            href="/heroes"
          >
            Heroes
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
