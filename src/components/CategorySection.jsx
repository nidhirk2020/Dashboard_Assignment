import React, { useState } from "react";
import { useDash } from "../store";
import WidgetCard from "./WidgetCard";
import ManageCategoryModal from "./modals/ManageCategoryModal";

export default function CategorySection({ c }) {


  return (
    <section className="category">
      <div className="cat-header">
        <h2>{c.name}</h2>
      </div>
      <div className="grid">
        {c.widgets.map((w) => (
          <WidgetCard key={w.id} w={w} categoryId={c.id} />
        ))}
      </div>

      
    </section>
  );
}
