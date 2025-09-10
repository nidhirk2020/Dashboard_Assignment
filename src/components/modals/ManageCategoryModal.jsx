import React from "react";
import { useDash } from "../../store";

export default function ManageCategoryModal({ open, onClose, categoryId }) {
  const allWidgets = useDash((s) => s.allWidgets);
  const categories = useDash((s) => s.categories);
  const toggleWidget = useDash((s) => s.toggleWidgetForCategory);

  const category = categories.find((c) => c.id === categoryId);

  if (!open || !category) return null;

  const activeIds = new Set(category.widgets.map((w) => w.id));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <header className="row">
          <h3>Manage Widgets in: {category.name}</h3>
          <button className="ghost" onClick={onClose}>
            Close
          </button>
        </header>

        <div className="checkbox-list">
          {allWidgets.map((w) => (
            <label
              key={w.id}
              className="hstack"
              style={{ justifyContent: "space-between" }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{w.name}</div>
                <div className="helper">{w.text || "(no text)"}</div>
              </div>
              <input
                type="checkbox"
                checked={activeIds.has(w.id)}
                onChange={() => toggleWidget(categoryId, w.id)}
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
