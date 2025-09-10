import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

const initialDirectory = [
  {
    id: uuidv4(),
    name: "Cloud Accounts",
    text: "2 Total (Connected/Not Connected)",
    hasChart: true,
    chartType: "doughnut",
    chartData: {
      labels: ["Connected", "Not Connected"],
      datasets: [
        {
          data: [2, 2],
          backgroundColor: ["#3b82f6", "#e5e7eb"], // blue + gray
        },
      ],
    },
  },
  {
    id: uuidv4(),
    name: "Cloud Account Risk Assessment",
    text: "9659 Total: Failed/Warning/Passed",
    hasChart: true,
    chartType: "doughnut",
    chartData: {
      labels: ["Failed", "Warning", "Not available", "Passed"],
      datasets: [
        {
          data: [1689, 681, 36, 7253],
          backgroundColor: ["#ef4444", "#facc15", "#9ca3af", "#22c55e"], // red, yellow, gray, green
        },
      ],
    },
  },
  {
    id: uuidv4(),
    name: "Top 5 Namespace Specific Alerts",
    text: "No Graph data available!",
    hasChart: false,
  },
  {
    id: uuidv4(),
    name: "Workload Alerts",
    text: "No Graph data available!",
    hasChart: false,
  },
  {
  id: uuidv4(),
  name: "Image Risk Assessment",
  text: "1470 Total Vulnerabilities",
  hasChart: true,
  chartType: "bar",
  chartData: {
    labels: [""], // ✅ one bar only
    datasets: [
      {
        label: "Critical",
        data: [200],
        backgroundColor: "#ef4444", // red
      },
      {
        label: "High",
        data: [450],
        backgroundColor: "#f97316", // orange
      },
      {
        label: "Medium",
        data: [600],
        backgroundColor: "#eab308", // yellow
      },
      {
        label: "Low",
        data: [220],
        backgroundColor: "#3b82f6", // blue
      },
    ],
  },
},
{
  id: uuidv4(),
  name: "Image Security Issues",
  text: "2 Total Images",
  hasChart: true,
  chartType: "bar",
  chartData: {
    labels: [""], // ✅ one bar only
    datasets: [
      {
        label: "Issue A",
        data: [1],
        backgroundColor: "#f59e0b", // amber
      },
      {
        label: "Issue B",
        data: [1],
        backgroundColor: "#6366f1", // indigo
      },
    ],
  },
},
];
const initialCategories = [
  { id: uuidv4(), name: "CSPM Executive Dashboard", widgets: [initialDirectory[0], initialDirectory[1]] },
  { id: uuidv4(), name: "CWPP Dashboard", widgets: [initialDirectory[2], initialDirectory[3]] },
  { id: uuidv4(), name: "Registry Scan", widgets: [initialDirectory[4], initialDirectory[5]] },
];

export const useDash = create((set, get) => ({
  categories: initialCategories,
  allWidgets: initialDirectory,
  searchQuery: "",

  // addWidgetToCategory: (categoryId, widgetId) => {
  //   const { allWidgets } = get();
  //   const widget = allWidgets.find((w) => w.id === widgetId);
  //   if (!widget) return;

  //   set((state) => ({
  //     categories: state.categories.map((c) =>
  //       c.id === categoryId ? { ...c, widgets: [...c.widgets, widget] } : c
  //     ),
  //   }));
  // },

   addWidgetToCategory: (categoryId, widgetId) => {
    const { allWidgets } = get();
    const widget = allWidgets.find((w) => w.id === widgetId);
    if (!widget) return;

    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === categoryId ? { ...c, widgets: [...c.widgets, widget] } : c
      ),
    }));
  },
  
  removeWidgetFromCategory: (categoryId, widgetId) => {
    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === categoryId
          ? { ...c, widgets: c.widgets.filter((w) => w.id !== widgetId) }
          : c
      ),
    }));
  },

  toggleWidgetForCategory: (categoryId, widgetId) => {
    const { categories, allWidgets } = get();
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) return;

    const exists = cat.widgets.some((w) => w.id === widgetId);
    if (exists) {
      set((state) => ({
        categories: state.categories.map((c) =>
          c.id === categoryId
            ? { ...c, widgets: c.widgets.filter((w) => w.id !== widgetId) }
            : c
        ),
      }));
    } else {
      const widget = allWidgets.find((w) => w.id === widgetId);
      if (widget) {
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === categoryId ? { ...c, widgets: [...c.widgets, widget] } : c
          ),
        }));
      }
    }
  },

  addNewWidgetToDirectory: (widget) => {
    const id = uuidv4();
    const newWidget = { id, ...widget };
    set((state) => ({ allWidgets: [...state.allWidgets, newWidget] }));
    return id;
  },

  setSearch: (q) => set({ searchQuery: q }),

  addCategory: (name) => {
    const id = uuidv4();
    set((state) => ({ categories: [...state.categories, { id, name, widgets: [] }] }));
    return id;
  },
}));
