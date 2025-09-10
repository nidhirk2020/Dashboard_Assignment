// import React from "react";
// import { useDash } from "../store";
// import ChartRenderer from "./charts/ChartRenderer";

// export default function WidgetCard({ w, categoryId }) {
//   return (
//     <div className="bg-white shadow rounded-2xl p-4 w-full md:w-1/2 lg:w-1/3">
//       <h3 className="text-lg font-semibold mb-2">{w.name}</h3>
//       <p className="text-sm text-gray-500 mb-4">{w.text}</p>
    
//         <ChartRenderer type={w.chartType} chartData={w.chartData} />
     
//     </div>
//   );
// }
import React from "react";
import { useDash } from "../store";
import ChartRenderer from "./charts/ChartRenderer";

export default function WidgetCard({ w, categoryId }) {
  const removeWidgetFromCategory = useDash((s) => s.removeWidgetFromCategory);

  return (
    <div className="relative bg-white shadow rounded-2xl p-4 w-full md:w-1/2 lg:w-1/3">
      {/* ❌ Remove Icon */}
      <button
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
        onClick={() => removeWidgetFromCategory(categoryId, w.id)}
      >
        ✕
      </button>

      <h3 className="text-lg font-semibold mb-2">{w.name}</h3>
      <p className="text-sm text-gray-500 mb-4">{w.text}</p>

      {w.hasChart && (
        <ChartRenderer type={w.chartType} chartData={w.chartData} />
      )}
    </div>
  );
}
