const projects = [
  { name: "Crime Data from 2020 to Present", slug: "Crime_Data_from_2020_to_Present", focus: "Crime data analysis", language: "Jupyter Notebook" },
  { name: "Ecommerce Data Analyst Project", slug: "Ecommerce_data_analyst_project", focus: "Ecommerce analytics" },
  { name: "Sales Performance Forecast", slug: "Sales-Performance-Forecast-", focus: "Sales forecasting" },
  { name: "Supply Chain Inventory Performance", slug: "Supply-Chain-Inventory-Performance-", focus: "Supply chain analytics" },
  { name: "Retail Sales Profit Analysis", slug: "Retail-Sales-Profit-Analysis", focus: "Retail sales analysis" },
  { name: "Hotel Booking Dashboard", slug: "Hotal-booking-dashboard", focus: "Hospitality dashboard" },
  { name: "Ecommerce Sales and Purchase Cost Data", slug: "ecommerce_huge_sales_data_with_purchase_cost", focus: "Ecommerce sales and cost data" },
  { name: "Customer Shopping Behavior", slug: "Customer-Shopping-Behavior", focus: "Customer behavior analysis", language: "Jupyter Notebook" },
  { name: "Customer Segmentation and Visualization", slug: "Customer-Segmentation-Visualization-Advanced-Analysis", focus: "Customer segmentation", language: "Jupyter Notebook" },
  { name: "Zomato Restaurants", slug: "Zomato_Restaurants", focus: "Restaurant data analysis", language: "Jupyter Notebook" },
  { name: "HR Dashboard using Excel", slug: "HR-Dashboard-using-Excel", focus: "HR dashboard" },
  { name: "Store Sales Data Analysis", slug: "Store-Sales-Data-Analysis", focus: "Store sales analysis" }
];

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#repo-grid").innerHTML = projects.map((project, index) => `
  <a class="repo-card" href="https://github.com/Ramankant112/${encodeURIComponent(project.slug)}" target="_blank" rel="noreferrer">
    <span class="project-number">PROJECT ${String(index + 1).padStart(2, "0")}</span>
    <h4>${escapeHTML(project.name)}</h4>
    <p>${escapeHTML(project.focus)}</p>
    <div class="repo-meta"><span>${escapeHTML(project.language || "GitHub project")}</span><span>View project ↗</span></div>
  </a>`).join("");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
