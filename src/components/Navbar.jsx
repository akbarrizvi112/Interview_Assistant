
import { AppBar, Toolbar, Typography, Button, Box, Avatar, IconButton, Badge } from "@mui/material"
import { SmartToy, Notifications } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate()

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(99, 102, 241, 0.1)",
      }}
    >
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer" }} onClick={() => navigate("/")}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SmartToy sx={{ fontSize: 40, color: "#fff" }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff" }}>
            AI Interview Pro
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Button color="inherit" sx={{ mx: 1 }}>
          Dashboard
        </Button>
        <Button color="inherit" sx={{ mx: 1 }}>
          Interviews
        </Button>
        <Button color="inherit" sx={{ mx: 1 }}>
          Analytics
        </Button>
        <Button color="inherit" sx={{ mx: 1 }}>
          Settings
        </Button>

        <IconButton color="inherit" sx={{ mx: 1 }}>
          <Badge badgeContent={3} color="error">
            <Notifications />
          </Badge>
        </IconButton>

        <Avatar
          sx={{
            width: 36,
            height: 36,
            ml: 2,
            border: "2px solid rgba(99, 102, 241, 0.5)",
          }}
          src="https://i.pravatar.cc/150?img=3"
        />
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
