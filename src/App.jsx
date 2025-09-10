import React from "react";
import { useDash } from "./store";
import Header from "./components/Header";
import CategorySection from "./components/CategorySection";

export default function App() {
  const categories = useDash((s) => s.categories);

  return (
    <div className="app">
     <Header categoryId={categories[0]?.id} />

      <hr className="sep" />
      {categories.map((c) => (
        <CategorySection key={c.id} c={c} />
      ))}
     
    </div>
  );
}
