

import React, { useState } from "react";
import AddWidgetDrawer from "./modals/AddWidgetDrawer";

export default function Header({ categoryId }) {
  const [open, setOpen] = React.useState(false);

  if (!categoryId) return null; // Don't render if no category selected yet

  return (
    <header className="header flex justify-between items-center px-4 py-3 bg-gray-100 shadow">
      <h1 className="text-xl font-bold">CNAPP Dashboard</h1>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
        onClick={() => setOpen(true)}
      >
        + Add Widget
      </button>

      <AddWidgetDrawer open={open} onClose={() => setOpen(false)} categoryId={categoryId} />
    </header>
  );
}
