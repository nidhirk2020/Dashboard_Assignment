import React, { useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useDash } from "../../store";

export default function AddWidgetModal({ open, onClose, categoryId }) {
  const addWidgetToCategory = useDash((s) => s.addWidgetToCategory);
  const addNewWidgetToDirectory = useDash((s) => s.addNewWidgetToDirectory);
  const toggleWidgetForCategory = useDash((s) => s.toggleWidgetForCategory);
  const allWidgets = useDash((s) => s.allWidgets);
  const categories = useDash((s) => s.categories);
  const searchQuery = useDash((s) => s.searchQuery);
  const setSearch = useDash((s) => s.setSearch);

  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleAddCustom = () => {
    if (!name.trim()) return;
    const payload = { name, text, hasChart: false };
    const id = addNewWidgetToDirectory(payload);
    addWidgetToCategory(categoryId, id);
    setName("");
    setText("");
    onClose();
  };

  const filteredWidgets = allWidgets.filter((w) =>
    w.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categoryWidgets =
    categories.find((c) => c.id === categoryId)?.widgets || [];

  return (
    <Drawer
       anchor="right"
  variant="temporary"
  open={open}
  onClose={onClose}
  ModalProps={{
    keepMounted: true,
  }}
  sx={{
    zIndex: (theme) => theme.zIndex.drawer + 2, // force on top
    "& .MuiDrawer-paper": {
      width: 400,
      height: "100%",
      boxSizing: "border-box",
      position: "fixed",
      top: 0,
      right: 0,
    },
  }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          p: 2,
          borderBottom: "1px solid #ddd",
        }}
      >
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          + Add Widget
        </Typography>
        <IconButton onClick={onClose}>
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* Content */}
      <Box sx={{ p: 2, overflowY: "auto", height: "100%" }}>
        {/* Search */}
        <TextField
          fullWidth
          placeholder="Search widgets..."
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 3 }}
        />

        {/* Available Widgets */}
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Available Widgets
        </Typography>
        {filteredWidgets.map((w) => {
          const checked = categoryWidgets.some((cw) => cw.id === w.id);
          return (
            <FormControlLabel
              key={w.id}
              control={
                <Checkbox
                  checked={checked}
                  onChange={() => toggleWidgetForCategory(categoryId, w.id)}
                />
              }
              label={w.name}
            />
          );
        })}

        <Divider sx={{ my: 3 }} />

        {/* Create New Widget */}
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Create New Widget
        </Typography>
        <TextField
          fullWidth
          placeholder="Widget name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Widget text (any notes)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          sx={{ mb: 2 }}
        />
        <Button
          variant="contained"
          fullWidth
          color="primary"
          onClick={handleAddCustom}
        >
          Add to Category
        </Button>
      </Box>
    </Drawer>
  );
}
