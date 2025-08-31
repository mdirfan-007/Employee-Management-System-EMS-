const employees = [
  {
    id: "emp001",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Design Login Page",
        description:
          "Create responsive login page UI using React and Tailwind.",
        date: "2025-08-16",
        category: "Frontend",
        active: true,
        newTask: true,
        complete: false,
        failed: false,
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar for mobile view.",
        date: "2025-08-15",
        category: "Bug Fix",
        active: false,
        newTask: false,
        complete: true,
        failed: false,
      },
      {
        title: "Write Unit Tests",
        description: "Write Jest test cases for dashboard component.",
        date: "2025-08-17",
        category: "Testing",
        active: true,
        newTask: false,
        complete: false,
        failed: false,
      },
    ],
  },
  {
    id: "emp002",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Backend API Setup",
        description: "Set up Express.js server and authentication routes.",
        date: "2025-08-16",
        category: "Backend",
        active: true,
        newTask: true,
        complete: false,
        failed: false,
      },
      {
        title: "Database Schema Design",
        description: "Design MongoDB schema for users and tasks collection.",
        date: "2025-08-18",
        category: "Database",
        active: true,
        newTask: false,
        complete: false,
        failed: false,
      },
      {
        title: "Postman API Testing",
        description: "Test all user routes in Postman.",
        date: "2025-08-15",
        category: "Testing",
        active: false,
        newTask: false,
        complete: true,
        failed: false,
      },
    ],
  },
  {
    id: "emp003",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "UI Component Library",
        description: "Create reusable button and modal components.",
        date: "2025-08-20",
        category: "Frontend",
        active: true,
        newTask: true,
        complete: false,
        failed: false,
      },
      {
        title: "Dark Mode Feature",
        description: "Implement dark mode toggle in settings page.",
        date: "2025-08-21",
        category: "Frontend",
        active: false,
        newTask: false,
        complete: false,
        failed: true,
      },
      {
        title: "Fix CSS Issues",
        description: "Resolve margin and padding issues in profile card.",
        date: "2025-08-15",
        category: "Bug Fix",
        active: false,
        newTask: false,
        complete: true,
        failed: false,
      },
    ],
  },
  {
    id: "emp004",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Deploy Frontend",
        description: "Deploy frontend app to Netlify.",
        date: "2025-08-16",
        category: "DevOps",
        active: true,
        newTask: true,
        complete: false,
        failed: false,
      },
      {
        title: "Setup CI/CD",
        description: "Integrate GitHub Actions for automatic builds.",
        date: "2025-08-19",
        category: "DevOps",
        active: true,
        newTask: false,
        complete: false,
        failed: false,
      },
      {
        title: "Fix Deployment Bug",
        description: "Resolve build error on Netlify.",
        date: "2025-08-15",
        category: "Bug Fix",
        active: false,
        newTask: false,
        complete: true,
        failed: false,
      },
    ],
  },
  {
    id: "emp005",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Client Presentation",
        description: "Prepare and present project demo to client.",
        date: "2025-08-22",
        category: "Management",
        active: true,
        newTask: true,
        complete: false,
        failed: false,
      },
      {
        title: "Team Meeting Notes",
        description: "Summarize meeting notes and share with team.",
        date: "2025-08-15",
        category: "Documentation",
        active: false,
        newTask: false,
        complete: true,
        failed: false,
      },
      {
        title: "Bug Review",
        description: "Review and verify bug fixes reported by QA.",
        date: "2025-08-17",
        category: "Testing",
        active: true,
        newTask: false,
        complete: false,
        failed: false,
      },
    ],
  },
];

const admin = [
  {
    id: "admin001",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employee", JSON.stringify(employees));
  localStorage.setItem("Admin", JSON.stringify(admin));
};
export const getLocalStorage = () => {
  const employee = JSON.parse(localStorage.getItem("employee"));
  const admin = JSON.parse(localStorage.getItem("Admin"));

  return { employee, admin };
};
