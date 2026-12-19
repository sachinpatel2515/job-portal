
export const jobFilters = [
  {
    id: "type",
    title: "Job Type",
    options: [
      { label: "Full Time", value: "Full Time" },
      { label: "Part Time", value: "Part Time" },
      { label: "Internship", value: "Internship" },
      { label: "Contract", value: "Contract" },
    ],
  },
  {
    id: "category",
    title: "Job Category",
    options: [
      {
        label: "Software Development",
        value: "software-development",
      },
      {
        label: "Design & Creative",
        value: "design-creative",
      },
      {
        label: "Sales & Marketing",
        value: "sales-marketing",
      },
      {
        label: "Finance & Accounting",
        value: "finance-accounting",
      },
      {
        label: "Data Science & AI",
        value: "data-science-ai",
      },
      {
        label: "Human Resources",
        value: "human-resources",
      },
      {
        label: "Customer Support",
        value: "customer-support",
      },
      {
        label: "Education & Training",
        value: "education-training",
      },
    ],
  },
  {
    id: "city",
    title: "Location",
    options: [
      { label: "Bengaluru", value: "Bengaluru" },
      { label: "Noida", value: "Noida" },
      { label: "Remote", value: "Remote" },
      { label: "Pune", value: "Pune" },
      { label: "Delhi", value: "Delhi" },
      { label: "Lucknow", value: "Lucknow" },
    ],
  },
  {
    id: "experience",
    title: "Experience",
    options: [
      { label: "Fresher", value: "Fresher" },
      { label: "0 - 2 Years", value: "0 - 2 Years" },
      { label: "1 - 2 Years", value: "1 - 2 Years" },
      { label: "1 - 3 Years", value: "1 - 3 Years" },
    ],
  },
  {
    id: "salary",
    title: "Salary Range",
    options: [
      {
        label: "Below ₹5 LPA",
        value: "below-5",
      },
      {
        label: "₹5 - 10 LPA",
        value: "5-10",
      },
      {
        label: "Above ₹10 LPA",
        value: "above-10",
      },
      {
        label: "Monthly Stipend",
        value: "stipend",
      },
    ],
  },
];
