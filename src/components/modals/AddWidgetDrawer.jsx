import React, { useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Tabs,
  Tab,
  Checkbox,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDash } from "../../store";

export default function AddWidgetDrawer({ open, onClose, categoryId }) {
  const TAB_KEYS = ["CSPM", "CWPP", "Image", "Ticket"];
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState({
    CSPM: [],
    CWPP: [],
    Image: [],
    Ticket: [],
  });

  const [newWidgetName, setNewWidgetName] = useState("");
  const [newWidgetText, setNewWidgetText] = useState("");

  const addWidgetToCategory = useDash((s) => s.addWidgetToCategory);
  const addNewWidgetToDirectory = useDash((s) => s.addNewWidgetToDirectory);
  const allWidgets = useDash((s) => s.allWidgets);

  const handleTabChange = (event, newValue) => setTab(newValue);

  const handleCheckbox = (category, idx) => {
    setSelected((prev) => {
      const updated = [...prev[category]];
      updated[idx] = !updated[idx];
      return { ...prev, [category]: updated };
    });
  };

  // Filter widgets dynamically by tab
  const getWidgetsByTab = (tabKey) => {
    switch (tabKey) {
      case "CSPM":
        return allWidgets.filter((w) =>
          ["Cloud Accounts", "Cloud Account Risk Assessment"].includes(w.name)
        );
      case "CWPP":
        return allWidgets.filter((w) =>
          ["Top 5 Namespace Specific Alerts", "Workload Alerts"].includes(w.name)
        );
      case "Image":
        return allWidgets.filter((w) =>
          ["Image Risk Assessment", "Image Security Issues"].includes(w.name)
        );
      case "Ticket":
        return []; // Add ticket widgets here if any
      default:
        return [];
    }
  };

  const widgetsInTab = getWidgetsByTab(TAB_KEYS[tab]);

  const handleConfirm = () => {
    if (!newWidgetName.trim()) return;

    const widget = {
      name: newWidgetName,
      text: newWidgetText || "Random widget text",
      hasChart: false,
    };

    const newId = addNewWidgetToDirectory(widget);
    addWidgetToCategory(categoryId, newId);

    setNewWidgetName("");
    setNewWidgetText("");
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 480, p: 0, position: "relative", height: "100%" }}>
        {/* Header */}
        <Box
          sx={{
            background: "#151e64",
            color: "#fff",
            px: 3,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography fontWeight={500} fontSize={18}>
            Add Widget
          </Typography>
          <IconButton onClick={onClose} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Tabs */}
        <Box sx={{ px: 3, pt: 3 }}>
          <Typography variant="body2" sx={{ mb: 2 }} color="text.secondary">
            Personalise your dashboard by adding the following widget
          </Typography>
          <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 1 }}>
            {TAB_KEYS.map((k) => (
              <Tab label={k} key={k} sx={{ textTransform: "none" }} />
            ))}
          </Tabs>
        </Box>
        <Divider />

        {/* Tab Panel */}
        <Box sx={{ px: 3, py: 2, height: "calc(100% - 280px)", overflowY: "auto" }}>
          {widgetsInTab.length ? (
            <List>
              {widgetsInTab.map((widget, idx) => (
                <ListItem key={widget.id} dense disableGutters>
                  <ListItemIcon>
                    <Checkbox
                      checked={selected[TAB_KEYS[tab]][idx] || false}
                      onChange={() => handleCheckbox(TAB_KEYS[tab], idx)}
                    />
                  </ListItemIcon>
                  <ListItemText primary={widget.name} />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography color="text.secondary" sx={{ mt: 2 }}>
              No widgets available in this category.
            </Typography>
          )}

          {/* New widget inputs */}
          <Box sx={{ mt: 3 }}>
            <TextField
              label="Widget Name"
              fullWidth
              value={newWidgetName}
              onChange={(e) => setNewWidgetName(e.target.value)}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Widget Text"
              fullWidth
              value={newWidgetText}
              onChange={(e) => setNewWidgetText(e.target.value)}
              sx={{ mb: 2 }}
            />
          </Box>
        </Box>

        {/* Footer */}
        <Divider sx={{ mt: "auto" }} />
        <Box sx={{ p: 3, display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Button onClick={onClose} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleConfirm} variant="contained" sx={{ minWidth: 120 }}>
            Confirm
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
