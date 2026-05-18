const STORAGE_KEY = "goalpilot.atomquest.state.v1";

const thrustAreas = [
  "Revenue Growth",
  "Customer Success",
  "Operational Excellence",
  "People Capability",
  "Compliance & Safety",
  "Innovation"
];

const quarters = ["Q1", "Q2", "Q3", "Q4"];
const statusOptions = ["Not Started", "On Track", "Completed"];

const uomTypes = [
  { value: "numeric-min", label: "Numeric - higher is better", short: "Numeric Min" },
  { value: "percent-min", label: "% - higher is better", short: "% Min" },
  { value: "numeric-max", label: "Numeric - lower is better", short: "Numeric Max" },
  { value: "percent-max", label: "% - lower is better", short: "% Max" },
  { value: "timeline", label: "Timeline", short: "Timeline" },
  { value: "zero", label: "Zero-based", short: "Zero" }
];

const initialState = {
  ui: {
    role: "employee",
    employeeId: "EMP-102",
    managerId: "MGR-201",
    selectedQuarter: "Q1",
    managerFocusEmployee: "EMP-101",
    adminView: "dashboard"
  },
  cycle: {
    name: "FY 2026-27",
    activePeriod: "Goal Setting",
    lockDate: "2026-06-30",
    windows: [
      { period: "Goal Setting", opens: "2026-05-01", closes: "2026-06-30", action: "Goal creation, submission and approval" },
      { period: "Q1", opens: "2026-07-01", closes: "2026-07-31", action: "Progress update - planned vs actual" },
      { period: "Q2", opens: "2026-10-01", closes: "2026-10-31", action: "Progress update - planned vs actual" },
      { period: "Q3", opens: "2027-01-01", closes: "2027-01-31", action: "Progress update - planned vs actual" },
      { period: "Q4", opens: "2027-03-01", closes: "2027-04-30", action: "Final achievement capture" }
    ]
  },
  employees: [
    {
      id: "EMP-101",
      name: "Anika Rao",
      title: "Enterprise Sales Lead",
      department: "Enterprise Sales",
      location: "Bengaluru",
      managerId: "MGR-201",
      email: "anika.rao@atomquest.local",
      avatar: "AR"
    },
    {
      id: "EMP-102",
      name: "Rohan Mehta",
      title: "Account Growth Specialist",
      department: "Enterprise Sales",
      location: "Mumbai",
      managerId: "MGR-201",
      email: "rohan.mehta@atomquest.local",
      avatar: "RM"
    },
    {
      id: "EMP-103",
      name: "Meera Kapoor",
      title: "Customer Success Consultant",
      department: "Enterprise Sales",
      location: "Delhi NCR",
      managerId: "MGR-201",
      email: "meera.kapoor@atomquest.local",
      avatar: "MK"
    },
    {
      id: "EMP-104",
      name: "Devika Nair",
      title: "Plant Operations Analyst",
      department: "Manufacturing Operations",
      location: "Pune",
      managerId: "MGR-202",
      email: "devika.nair@atomquest.local",
      avatar: "DN"
    },
    {
      id: "EMP-105",
      name: "Samar Verma",
      title: "Quality Systems Engineer",
      department: "Manufacturing Operations",
      location: "Chennai",
      managerId: "MGR-202",
      email: "samar.verma@atomquest.local",
      avatar: "SV"
    },
    {
      id: "EMP-106",
      name: "Isha Kulkarni",
      title: "People Analytics Partner",
      department: "People Operations",
      location: "Hyderabad",
      managerId: "MGR-203",
      email: "isha.kulkarni@atomquest.local",
      avatar: "IK"
    }
  ],
  managers: [
    {
      id: "MGR-201",
      name: "Karthik Menon",
      title: "Regional Sales Manager",
      department: "Enterprise Sales",
      location: "Bengaluru",
      email: "karthik.menon@atomquest.local",
      avatar: "KM"
    },
    {
      id: "MGR-202",
      name: "Leela Sharma",
      title: "Operations Manager",
      department: "Manufacturing Operations",
      location: "Pune",
      email: "leela.sharma@atomquest.local",
      avatar: "LS"
    },
    {
      id: "MGR-203",
      name: "Farah Siddiqui",
      title: "Head of People Programs",
      department: "People Operations",
      location: "Hyderabad",
      email: "farah.siddiqui@atomquest.local",
      avatar: "FS"
    }
  ],
  admin: {
    id: "ADM-301",
    name: "Priya Nair",
    title: "HR Governance Lead",
    department: "People Operations",
    location: "Bengaluru",
    email: "priya.nair@atomquest.local",
    avatar: "PN"
  },
  sharedGoals: [
    {
      id: "SH-RETENTION",
      title: "Improve strategic account renewal hygiene",
      description: "Keep renewal risk reviews current for the named enterprise account portfolio.",
      thrust: "Customer Success",
      uom: "percent-min",
      target: "92",
      ownerId: "EMP-101",
      recipientIds: ["EMP-102", "EMP-103"],
      createdBy: "MGR-201",
      createdAt: "2026-05-07T10:10:00.000Z"
    }
  ],
  goalSheets: {
    "EMP-101": {
      status: "approved",
      submittedAt: "2026-05-05T09:30:00.000Z",
      approvedAt: "2026-05-06T13:10:00.000Z",
      approvedBy: "MGR-201",
      locked: true,
      returnComment: "",
      goals: [
        {
          id: "G-101-1",
          thrust: "Revenue Growth",
          title: "Grow strategic account pipeline",
          description: "Create qualified pipeline across the top 18 enterprise accounts.",
          uom: "numeric-min",
          target: "32000000",
          weight: 25
        },
        {
          id: "G-101-2",
          thrust: "Customer Success",
          title: "Improve strategic account renewal hygiene",
          description: "Keep renewal risk reviews current for the named enterprise account portfolio.",
          uom: "percent-min",
          target: "92",
          weight: 20,
          sharedId: "SH-RETENTION",
          ownerId: "EMP-101"
        },
        {
          id: "G-101-3",
          thrust: "Operational Excellence",
          title: "Reduce contract cycle time",
          description: "Partner with legal and finance to reduce average commercial closure time.",
          uom: "numeric-max",
          target: "18",
          weight: 20
        },
        {
          id: "G-101-4",
          thrust: "People Capability",
          title: "Coach account planning squad",
          description: "Complete structured reviews and enablement sessions for the sales squad.",
          uom: "numeric-min",
          target: "12",
          weight: 20
        },
        {
          id: "G-101-5",
          thrust: "Compliance & Safety",
          title: "Maintain clean CRM governance",
          description: "Keep opportunity hygiene exceptions at zero after monthly audit.",
          uom: "zero",
          target: "0",
          weight: 15
        }
      ]
    },
    "EMP-102": {
      status: "submitted",
      submittedAt: "2026-05-11T11:45:00.000Z",
      approvedAt: "",
      approvedBy: "",
      locked: false,
      returnComment: "",
      goals: [
        {
          id: "G-102-1",
          thrust: "Revenue Growth",
          title: "Expand named account revenue",
          description: "Increase expansion revenue across the west-region account cluster.",
          uom: "numeric-min",
          target: "14500000",
          weight: 30
        },
        {
          id: "G-102-2",
          thrust: "Customer Success",
          title: "Improve strategic account renewal hygiene",
          description: "Keep renewal risk reviews current for the named enterprise account portfolio.",
          uom: "percent-min",
          target: "92",
          weight: 20,
          sharedId: "SH-RETENTION",
          ownerId: "EMP-101"
        },
        {
          id: "G-102-3",
          thrust: "Operational Excellence",
          title: "Raise forecast accuracy",
          description: "Keep committed forecast within the agreed quarterly tolerance.",
          uom: "percent-max",
          target: "8",
          weight: 20
        },
        {
          id: "G-102-4",
          thrust: "Innovation",
          title: "Pilot customer intelligence briefs",
          description: "Publish executive-ready opportunity briefs for key pursuits.",
          uom: "numeric-min",
          target: "10",
          weight: 15
        },
        {
          id: "G-102-5",
          thrust: "People Capability",
          title: "Complete advanced negotiation academy",
          description: "Finish the academy and submit manager-reviewed application notes.",
          uom: "timeline",
          target: "2026-09-30",
          weight: 15
        }
      ]
    },
    "EMP-103": {
      status: "returned",
      submittedAt: "2026-05-09T15:15:00.000Z",
      approvedAt: "",
      approvedBy: "",
      locked: false,
      returnComment: "Please rebalance weightage so no single activity dominates the goal sheet.",
      goals: [
        {
          id: "G-103-1",
          thrust: "Customer Success",
          title: "Improve strategic account renewal hygiene",
          description: "Keep renewal risk reviews current for the named enterprise account portfolio.",
          uom: "percent-min",
          target: "92",
          weight: 25,
          sharedId: "SH-RETENTION",
          ownerId: "EMP-101"
        },
        {
          id: "G-103-2",
          thrust: "Customer Success",
          title: "Lift onboarding adoption",
          description: "Increase activation across customers onboarded in the current cycle.",
          uom: "percent-min",
          target: "84",
          weight: 35
        },
        {
          id: "G-103-3",
          thrust: "Operational Excellence",
          title: "Close support review backlog",
          description: "Reduce aged customer review items in coordination with support leads.",
          uom: "numeric-max",
          target: "9",
          weight: 25
        },
        {
          id: "G-103-4",
          thrust: "People Capability",
          title: "Facilitate product enablement clinics",
          description: "Host reusable enablement clinics for account teams and success owners.",
          uom: "numeric-min",
          target: "6",
          weight: 15
        }
      ]
    },
    "EMP-104": {
      status: "approved",
      submittedAt: "2026-05-04T08:20:00.000Z",
      approvedAt: "2026-05-05T12:00:00.000Z",
      approvedBy: "MGR-202",
      locked: true,
      returnComment: "",
      goals: [
        {
          id: "G-104-1",
          thrust: "Operational Excellence",
          title: "Reduce plant changeover time",
          description: "Lower average line changeover duration for priority production cells.",
          uom: "numeric-max",
          target: "42",
          weight: 30
        },
        {
          id: "G-104-2",
          thrust: "Compliance & Safety",
          title: "Keep recordable safety incidents at zero",
          description: "Maintain zero recordable safety incidents for assigned process reviews.",
          uom: "zero",
          target: "0",
          weight: 25
        },
        {
          id: "G-104-3",
          thrust: "Innovation",
          title: "Deploy digital line-loss board",
          description: "Go live with a daily line-loss board across three monitored cells.",
          uom: "timeline",
          target: "2026-08-31",
          weight: 20
        },
        {
          id: "G-104-4",
          thrust: "People Capability",
          title: "Train cell coordinators",
          description: "Complete role-based training and validation for cell coordinators.",
          uom: "numeric-min",
          target: "18",
          weight: 25
        }
      ]
    },
    "EMP-105": {
      status: "draft",
      submittedAt: "",
      approvedAt: "",
      approvedBy: "",
      locked: false,
      returnComment: "",
      goals: [
        {
          id: "G-105-1",
          thrust: "Compliance & Safety",
          title: "Strengthen audit closure discipline",
          description: "Close quality audit observations before due date across assigned lines.",
          uom: "percent-min",
          target: "96",
          weight: 35
        },
        {
          id: "G-105-2",
          thrust: "Operational Excellence",
          title: "Reduce repeat nonconformance",
          description: "Reduce recurring nonconformance count across selected product families.",
          uom: "numeric-max",
          target: "4",
          weight: 25
        },
        {
          id: "G-105-3",
          thrust: "Innovation",
          title: "Launch supplier quality pulse",
          description: "Release supplier quality pulse dashboard for monthly governance.",
          uom: "timeline",
          target: "2026-09-15",
          weight: 20
        }
      ]
    },
    "EMP-106": {
      status: "approved",
      submittedAt: "2026-05-03T10:40:00.000Z",
      approvedAt: "2026-05-05T10:20:00.000Z",
      approvedBy: "MGR-203",
      locked: true,
      returnComment: "",
      goals: [
        {
          id: "G-106-1",
          thrust: "People Capability",
          title: "Raise quarterly check-in completion",
          description: "Improve manager completion discipline across active functions.",
          uom: "percent-min",
          target: "94",
          weight: 35
        },
        {
          id: "G-106-2",
          thrust: "Operational Excellence",
          title: "Reduce appraisal data correction requests",
          description: "Lower correction requests after appraisal data freeze.",
          uom: "numeric-max",
          target: "12",
          weight: 25
        },
        {
          id: "G-106-3",
          thrust: "Innovation",
          title: "Launch Entra hierarchy readiness pack",
          description: "Complete group mapping, role mapping and test roster for SSO pilot.",
          uom: "timeline",
          target: "2026-08-15",
          weight: 20
        },
        {
          id: "G-106-4",
          thrust: "Customer Success",
          title: "Improve employee portal sentiment",
          description: "Lift post-check-in portal experience sentiment from monthly pulse.",
          uom: "percent-min",
          target: "88",
          weight: 20
        }
      ]
    }
  },
  checkIns: {
    "EMP-101": {
      Q1: {
        employeeSubmitted: true,
        managerCompleted: true,
        managerComment: "Pipeline quality is strong. Keep legal cycle-time actions visible in weekly reviews.",
        completedAt: "2026-07-22T12:00:00.000Z",
        goals: {
          "G-101-1": { actual: "10200000", status: "On Track", updatedAt: "2026-07-18T10:00:00.000Z" },
          "G-101-2": { actual: "95", status: "On Track", updatedAt: "2026-07-18T10:00:00.000Z" },
          "G-101-3": { actual: "19", status: "On Track", updatedAt: "2026-07-18T10:00:00.000Z" },
          "G-101-4": { actual: "4", status: "On Track", updatedAt: "2026-07-18T10:00:00.000Z" },
          "G-101-5": { actual: "0", status: "Completed", updatedAt: "2026-07-18T10:00:00.000Z" }
        }
      }
    },
    "EMP-104": {
      Q1: {
        employeeSubmitted: true,
        managerCompleted: false,
        managerComment: "",
        completedAt: "",
        goals: {
          "G-104-1": { actual: "46", status: "On Track", updatedAt: "2026-07-19T09:00:00.000Z" },
          "G-104-2": { actual: "0", status: "Completed", updatedAt: "2026-07-19T09:00:00.000Z" },
          "G-104-3": { actual: "2026-08-28", status: "On Track", updatedAt: "2026-07-19T09:00:00.000Z" },
          "G-104-4": { actual: "6", status: "On Track", updatedAt: "2026-07-19T09:00:00.000Z" }
        }
      }
    },
    "EMP-106": {
      Q1: {
        employeeSubmitted: true,
        managerCompleted: true,
        managerComment: "Good progress on the Entra readiness pack. Next checkpoint should include user acceptance evidence.",
        completedAt: "2026-07-21T11:30:00.000Z",
        goals: {
          "G-106-1": { actual: "91", status: "On Track", updatedAt: "2026-07-17T09:00:00.000Z" },
          "G-106-2": { actual: "14", status: "On Track", updatedAt: "2026-07-17T09:00:00.000Z" },
          "G-106-3": { actual: "2026-08-12", status: "On Track", updatedAt: "2026-07-17T09:00:00.000Z" },
          "G-106-4": { actual: "83", status: "On Track", updatedAt: "2026-07-17T09:00:00.000Z" }
        }
      }
    }
  },
  escalationRules: {
    submissionDays: 7,
    approvalDays: 5,
    checkinDays: 4
  },
  escalations: [],
  auditLog: [
    {
      id: "AUD-1",
      at: "2026-05-06T13:10:00.000Z",
      actorId: "MGR-201",
      employeeId: "EMP-101",
      action: "Goal sheet approved",
      detail: "Locked 5 goals for FY 2026-27 after L1 review."
    },
    {
      id: "AUD-2",
      at: "2026-05-07T10:10:00.000Z",
      actorId: "MGR-201",
      employeeId: "EMP-101",
      action: "Shared KPI published",
      detail: "Strategic renewal hygiene KPI pushed to 3 Enterprise Sales employees."
    },
    {
      id: "AUD-3",
      at: "2026-05-09T16:20:00.000Z",
      actorId: "MGR-201",
      employeeId: "EMP-103",
      action: "Goal sheet returned",
      detail: "Manager requested weightage rebalancing before approval."
    },
    {
      id: "AUD-4",
      at: "2026-07-22T12:00:00.000Z",
      actorId: "MGR-201",
      employeeId: "EMP-101",
      action: "Q1 check-in completed",
      detail: "Manager comment saved with planned vs actual review."
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(initialState);
    const parsed = JSON.parse(raw);
    return mergeDefaults(structuredClone(initialState), parsed);
  } catch (error) {
    console.warn("State reset after load error", error);
    return structuredClone(initialState);
  }
}

function mergeDefaults(base, saved) {
  if (!saved || typeof saved !== "object") return base;
  for (const key of Object.keys(saved)) {
    if (saved[key] && typeof saved[key] === "object" && !Array.isArray(saved[key]) && base[key]) {
      base[key] = mergeDefaults(base[key], saved[key]);
    } else {
      base[key] = saved[key];
    }
  }
  return base;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  state = structuredClone(initialState);
  state.escalations = deriveEscalations();
  saveState();
  render();
  toast("Demo data restored.");
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`.toUpperCase();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function formatDate(value) {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return escapeHtml(value);
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function formatDateTime(value) {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return escapeHtml(value);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function formatTarget(goal) {
  if (goal.uom === "timeline") return formatDate(goal.target);
  if (goal.uom === "zero") return "Zero incidents";
  if (goal.uom.includes("percent")) return `${goal.target}%`;
  return Number(goal.target || 0).toLocaleString("en-IN");
}

function uomLabel(value) {
  return uomTypes.find((uom) => uom.value === value)?.short || value;
}

function getEmployee(id) {
  return state.employees.find((employee) => employee.id === id);
}

function getManager(id) {
  return state.managers.find((manager) => manager.id === id);
}

function getEmployeesForManager(managerId) {
  return state.employees.filter((employee) => employee.managerId === managerId);
}

function getSheet(employeeId) {
  if (!state.goalSheets[employeeId]) {
    state.goalSheets[employeeId] = {
      status: "draft",
      submittedAt: "",
      approvedAt: "",
      approvedBy: "",
      locked: false,
      returnComment: "",
      goals: []
    };
  }
  return state.goalSheets[employeeId];
}

function getQuarterRecord(employeeId, quarter) {
  if (!state.checkIns[employeeId]) state.checkIns[employeeId] = {};
  if (!state.checkIns[employeeId][quarter]) {
    state.checkIns[employeeId][quarter] = {
      employeeSubmitted: false,
      managerCompleted: false,
      managerComment: "",
      completedAt: "",
      goals: {}
    };
  }
  return state.checkIns[employeeId][quarter];
}

function activePerson() {
  if (state.ui.role === "employee") return getEmployee(state.ui.employeeId);
  if (state.ui.role === "manager") return getManager(state.ui.managerId);
  return state.admin;
}

function actorId() {
  if (state.ui.role === "employee") return state.ui.employeeId;
  if (state.ui.role === "manager") return state.ui.managerId;
  return state.admin.id;
}

function actorName(id) {
  return getEmployee(id)?.name || getManager(id)?.name || (state.admin.id === id ? state.admin.name : id);
}

function addAudit(action, detail, employeeId = "", goalId = "") {
  state.auditLog.unshift({
    id: uid("AUD"),
    at: new Date().toISOString(),
    actorId: actorId(),
    employeeId,
    goalId,
    action,
    detail
  });
}

function sheetWeight(sheet) {
  return sheet.goals.reduce((sum, goal) => sum + Number(goal.weight || 0), 0);
}

function validateSheet(sheet) {
  const messages = [];
  const total = sheetWeight(sheet);
  if (sheet.goals.length === 0) messages.push("At least one goal is required.");
  if (sheet.goals.length > 8) messages.push("Maximum 8 goals are allowed.");
  if (total !== 100) messages.push(`Total weightage must equal 100%. Current total is ${total}%.`);
  sheet.goals.forEach((goal, index) => {
    if (Number(goal.weight || 0) < 10) messages.push(`Goal ${index + 1} weightage must be at least 10%.`);
    if (!goal.thrust || !goal.title || !goal.description || !goal.uom || goal.target === "") {
      messages.push(`Goal ${index + 1} is missing required planning data.`);
    }
  });
  return { ok: messages.length === 0, messages };
}

function scoreGoal(goal, actualValue) {
  if (actualValue === undefined || actualValue === null || actualValue === "") return 0;
  const target = Number(goal.target);
  const actual = Number(actualValue);
  if (goal.uom === "timeline") {
    const deadline = new Date(goal.target);
    const completed = new Date(actualValue);
    if (Number.isNaN(deadline.getTime()) || Number.isNaN(completed.getTime())) return 0;
    const daysLate = Math.ceil((completed - deadline) / 86400000);
    return clamp(daysLate <= 0 ? 100 : 100 - daysLate * 5, 0, 100);
  }
  if (goal.uom === "zero") return Number(actualValue) === 0 ? 100 : 0;
  if (!Number.isFinite(target) || !Number.isFinite(actual) || target <= 0 || actual < 0) return 0;
  if (goal.uom.endsWith("min")) return clamp((actual / target) * 100, 0, 150);
  return actual === 0 ? 150 : clamp((target / actual) * 100, 0, 150);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function weightedProgress(employeeId, quarter = state.ui.selectedQuarter) {
  const sheet = getSheet(employeeId);
  if (sheet.status !== "approved") return 0;
  const record = getQuarterRecord(employeeId, quarter);
  const total = sheet.goals.reduce((sum, goal) => {
    const update = record.goals[goal.id];
    return sum + (scoreGoal(goal, update?.actual) * Number(goal.weight || 0)) / 100;
  }, 0);
  return Math.round(total);
}

function completionRate(quarter = state.ui.selectedQuarter, managerId = "") {
  const employees = managerId ? getEmployeesForManager(managerId) : state.employees;
  const eligible = employees.filter((employee) => getSheet(employee.id).status === "approved");
  if (!eligible.length) return 0;
  const complete = eligible.filter((employee) => getQuarterRecord(employee.id, quarter).managerCompleted).length;
  return Math.round((complete / eligible.length) * 100);
}

function employeeSubmissionRate() {
  const submitted = state.employees.filter((employee) => ["submitted", "approved"].includes(getSheet(employee.id).status)).length;
  return Math.round((submitted / state.employees.length) * 100);
}

function deriveEscalations() {
  const today = new Date("2026-05-17T09:00:00.000Z");
  const items = [];
  state.employees.forEach((employee) => {
    const sheet = getSheet(employee.id);
    const manager = getManager(employee.managerId);
    if (sheet.status === "draft" || sheet.status === "returned") {
      items.push({
        id: `ESC-SUB-${employee.id}`,
        severity: sheet.status === "returned" ? "warning" : "danger",
        owner: employee.name,
        manager: manager?.name || "",
        type: "Goal submission",
        message: `${employee.name} has not submitted an approvable goal sheet for ${state.cycle.name}.`,
        nextStep: `Notify employee now; escalate to ${manager?.name || "manager"} after ${state.escalationRules.submissionDays} days.`
      });
    }
    if (sheet.status === "submitted") {
      const submittedAt = new Date(sheet.submittedAt || today);
      const age = Math.ceil((today - submittedAt) / 86400000);
      if (age >= state.escalationRules.approvalDays) {
        items.push({
          id: `ESC-APR-${employee.id}`,
          severity: "warning",
          owner: manager?.name || "",
          manager: "HR Governance",
          type: "Manager approval",
          message: `${manager?.name || "Manager"} has a pending approval for ${employee.name} for ${age} days.`,
          nextStep: "Send manager reminder and copy skip-level if unresolved tomorrow."
        });
      }
    }
  });
  state.employees.forEach((employee) => {
    const sheet = getSheet(employee.id);
    if (sheet.status !== "approved") return;
    const record = getQuarterRecord(employee.id, state.ui.selectedQuarter);
    if (!record.managerCompleted && record.employeeSubmitted) {
      items.push({
        id: `ESC-CHK-${employee.id}-${state.ui.selectedQuarter}`,
        severity: "info",
        owner: getManager(employee.managerId)?.name || "",
        manager: "HR Governance",
        type: "Quarterly check-in",
        message: `${state.ui.selectedQuarter} manager check-in is pending for ${employee.name}.`,
        nextStep: "Notify L1 manager with direct check-in link."
      });
    }
  });
  return items;
}

function toast(message) {
  const toastEl = document.getElementById("toast");
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastEl.hideTimer);
  toastEl.hideTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = `${renderTopbar()}<div class="workspace">${renderRail()}${renderMain()}</div>`;
}

function renderTopbar() {
  const role = state.ui.role;
  return `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand-lockup">
          <div class="brand-mark" aria-hidden="true">GP</div>
          <div>
            <h1 class="brand-title">GoalPilot</h1>
            <p class="brand-subtitle">AtomQuest in-house goal setting and tracking portal</p>
          </div>
        </div>
        <div class="topbar-actions">
          <div class="role-switcher" aria-label="Role switcher">
            ${["employee", "manager", "admin"].map((item) => `
              <button class="role-btn ${role === item ? "active" : ""}" data-action="set-role" data-role="${item}">
                ${titleCase(item)}
              </button>
            `).join("")}
          </div>
          ${renderUserSwitcher()}
          <button class="btn" data-action="export-csv" title="Export achievement report">Export CSV</button>
          <button class="btn ghost" data-action="reset-state" title="Restore seeded demo data">Reset Demo</button>
        </div>
      </div>
    </header>
  `;
}

function renderUserSwitcher() {
  if (state.ui.role === "employee") {
    return `
      <div class="select-wrap">
        <label for="userSwitch">Employee</label>
        <select id="userSwitch" data-user-switch="employee">
          ${state.employees.map((employee) => `<option value="${employee.id}" ${state.ui.employeeId === employee.id ? "selected" : ""}>${escapeHtml(employee.name)}</option>`).join("")}
        </select>
      </div>
    `;
  }
  if (state.ui.role === "manager") {
    return `
      <div class="select-wrap">
        <label for="userSwitch">Manager</label>
        <select id="userSwitch" data-user-switch="manager">
          ${state.managers.map((manager) => `<option value="${manager.id}" ${state.ui.managerId === manager.id ? "selected" : ""}>${escapeHtml(manager.name)}</option>`).join("")}
        </select>
      </div>
    `;
  }
  return `
    <div class="select-wrap">
      <label>Admin</label>
      <strong>${escapeHtml(state.admin.name)}</strong>
    </div>
  `;
}

function renderRail() {
  const person = activePerson();
  const roleClass = state.ui.role === "admin" ? "admin" : state.ui.role === "manager" ? "manager" : "";
  const sheet = state.ui.role === "employee" ? getSheet(state.ui.employeeId) : null;
  const team = state.ui.role === "manager" ? getEmployeesForManager(state.ui.managerId) : [];
  return `
    <aside class="rail">
      <section class="profile-card">
        <div class="avatar-row">
          <div class="avatar ${roleClass}">${escapeHtml(person.avatar)}</div>
          <div>
            <p class="person-name">${escapeHtml(person.name)}</p>
            <p class="person-role">${escapeHtml(person.title)}</p>
          </div>
        </div>
        <div class="rail-meta">
          <div class="meta-row"><span>Role</span><strong>${titleCase(state.ui.role)}</strong></div>
          <div class="meta-row"><span>Department</span><strong>${escapeHtml(person.department)}</strong></div>
          <div class="meta-row"><span>Cycle</span><strong>${escapeHtml(state.cycle.name)}</strong></div>
          <div class="meta-row"><span>Active period</span><strong>${escapeHtml(state.cycle.activePeriod)}</strong></div>
          ${sheet ? `<div class="meta-row"><span>Sheet status</span><strong>${renderStatus(sheet.status)}</strong></div>` : ""}
          ${team.length ? `<div class="meta-row"><span>Team size</span><strong>${team.length}</strong></div>` : ""}
        </div>
      </section>
      <section class="rail-card">
        <h3>Quarter Windows</h3>
        <ul class="rail-list">
          ${state.cycle.windows.map((window) => `
            <li>
              <span>${escapeHtml(window.period)}</span>
              <strong>${formatDate(window.opens)}</strong>
            </li>
          `).join("")}
        </ul>
      </section>
      <section class="rail-card">
        <h3>Governance Rules</h3>
        <ul class="rail-list">
          <li><span>Total weightage</span><strong>100%</strong></li>
          <li><span>Minimum per goal</span><strong>10%</strong></li>
          <li><span>Goal limit</span><strong>8</strong></li>
          <li><span>Approval lock</span><strong>L1</strong></li>
        </ul>
      </section>
    </aside>
  `;
}

function renderMain() {
  if (state.ui.role === "employee") return `<main class="page">${renderEmployee()}</main>`;
  if (state.ui.role === "manager") return `<main class="page">${renderManager()}</main>`;
  return `<main class="page">${renderAdmin()}</main>`;
}

function renderEmployee() {
  const employee = getEmployee(state.ui.employeeId);
  const manager = getManager(employee.managerId);
  const sheet = getSheet(employee.id);
  const validation = validateSheet(sheet);
  const progress = weightedProgress(employee.id);
  return `
    <div class="page-head">
      <div>
        <p class="eyebrow">Employee Workspace</p>
        <h2 class="page-title">${escapeHtml(employee.name)}'s Goal Sheet</h2>
        <p class="page-summary">Manager: ${escapeHtml(manager?.name || "Unassigned")} | ${escapeHtml(employee.department)} | ${escapeHtml(employee.location)}</p>
      </div>
      <div class="quarter-tabs">
        ${quarters.map((quarter) => `<button class="tab-btn ${state.ui.selectedQuarter === quarter ? "active" : ""}" data-action="set-quarter" data-quarter="${quarter}">${quarter}</button>`).join("")}
      </div>
    </div>
    <section class="metric-grid">
      ${metricCard("Sheet Status", titleCase(sheet.status), sheet.locked ? "Locked after L1 approval" : "Editable before approval")}
      ${metricCard("Weightage", `${sheetWeight(sheet)}%`, validation.ok ? "Ready for submission" : "Needs validation")}
      ${metricCard("Goals", `${sheet.goals.length}/8`, "Maximum goals enforced")}
      ${metricCard(`${state.ui.selectedQuarter} Score`, `${progress}%`, "Computed for tracking only")}
    </section>
    ${sheet.returnComment ? `<section class="panel"><div class="panel-body"><span class="tag warning">Manager return note</span><p>${escapeHtml(sheet.returnComment)}</p></div></section>` : ""}
    ${renderGoalEditor(employee.id, "employee")}
    ${renderEmployeeCheckIn(employee.id)}
    ${renderEmployeeTimeline(employee.id)}
  `;
}

function renderGoalEditor(employeeId, mode) {
  const employee = getEmployee(employeeId);
  const sheet = getSheet(employeeId);
  const validation = validateSheet(sheet);
  const canAdd = mode === "employee" && !sheet.locked && ["draft", "returned"].includes(sheet.status) && sheet.goals.length < 8;
  const canSubmit = mode === "employee" && !sheet.locked && ["draft", "returned"].includes(sheet.status);
  return `
    <section class="panel" id="goal-editor">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Goal Sheet</h2>
          <p>${escapeHtml(employee.name)} | ${renderStatus(sheet.status)} | ${sheet.locked ? "Approval locked" : "Open for workflow action"}</p>
        </div>
        <div class="panel-actions">
          ${canAdd ? `<button class="btn" data-action="add-goal" data-employee-id="${employeeId}">Add Goal</button>` : ""}
          ${canSubmit ? `<button class="btn primary" data-action="submit-sheet" data-employee-id="${employeeId}">Submit to Manager</button>` : ""}
        </div>
      </div>
      <div class="panel-body">
        <div class="split">
          <div class="goal-grid">
            ${sheet.goals.length ? sheet.goals.map((goal, index) => renderGoalTile(employeeId, goal, index, mode)).join("") : renderEmpty("No goals yet", "Add goals for the active cycle.")}
          </div>
          <aside class="rail-card">
            <h3>Validation</h3>
            ${renderValidation(validation)}
            <div class="status-line" style="margin-top: 14px;">
              <span>Total weightage</span>
              <strong>${sheetWeight(sheet)}%</strong>
            </div>
            <div class="progress-track" aria-label="Weightage progress">
              <div class="progress-fill ${sheetWeight(sheet) > 100 ? "bad" : sheetWeight(sheet) === 100 ? "" : "warn"}" style="width:${Math.min(sheetWeight(sheet), 100)}%"></div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderGoalTile(employeeId, goal, index, mode) {
  const sheet = getSheet(employeeId);
  const isManagerApproval = mode === "manager-approval";
  const isAdmin = mode === "admin";
  const employeeCanEdit = mode === "employee" && !sheet.locked && ["draft", "returned"].includes(sheet.status);
  const sharedRecipient = goal.sharedId && goal.ownerId !== employeeId;
  const canPlanEdit = isAdmin || (employeeCanEdit && !sharedRecipient) || (isManagerApproval && !sharedRecipient);
  const canWeightEdit = isAdmin || employeeCanEdit || isManagerApproval;
  const canDelete = employeeCanEdit && !goal.sharedId;
  return `
    <article class="goal-tile">
      <div class="goal-topline">
        <div class="avatar-row">
          <span class="goal-number">${index + 1}</span>
          <div>
            <strong>${escapeHtml(goal.title || "Untitled goal")}</strong>
            <p class="person-role">${escapeHtml(goal.thrust || "No thrust area")}</p>
          </div>
        </div>
        <div class="table-actions">
          ${goal.sharedId ? `<span class="tag violet">Shared KPI</span>` : ""}
          ${canDelete ? `<button class="icon-btn" data-action="delete-goal" data-employee-id="${employeeId}" data-goal-id="${goal.id}" title="Delete goal">x</button>` : ""}
        </div>
      </div>
      <div class="form-grid">
        <div class="field span-6">
          <label>Thrust Area</label>
          <select data-goal-field="thrust" data-employee-id="${employeeId}" data-goal-id="${goal.id}" ${canPlanEdit ? "" : "disabled"}>
            ${thrustAreas.map((area) => `<option value="${escapeHtml(area)}" ${goal.thrust === area ? "selected" : ""}>${escapeHtml(area)}</option>`).join("")}
          </select>
        </div>
        <div class="field span-3">
          <label>UoM</label>
          <select data-goal-field="uom" data-employee-id="${employeeId}" data-goal-id="${goal.id}" ${canPlanEdit ? "" : "disabled"}>
            ${uomTypes.map((uom) => `<option value="${uom.value}" ${goal.uom === uom.value ? "selected" : ""}>${escapeHtml(uom.short)}</option>`).join("")}
          </select>
        </div>
        <div class="field span-3">
          <label>Weightage</label>
          <input type="number" min="0" max="100" value="${escapeHtml(goal.weight)}" data-goal-field="weight" data-employee-id="${employeeId}" data-goal-id="${goal.id}" ${canWeightEdit ? "" : "disabled"} />
        </div>
        <div class="field span-7">
          <label>Goal Title</label>
          <input value="${escapeHtml(goal.title)}" data-goal-field="title" data-employee-id="${employeeId}" data-goal-id="${goal.id}" ${canPlanEdit ? "" : "disabled"} />
        </div>
        <div class="field span-5">
          <label>Target</label>
          <input ${goal.uom === "timeline" ? "type=\"date\"" : "type=\"text\""} value="${escapeHtml(goal.target)}" data-goal-field="target" data-employee-id="${employeeId}" data-goal-id="${goal.id}" ${canPlanEdit ? "" : "disabled"} />
        </div>
        <div class="field span-12">
          <label>Description</label>
          <textarea data-goal-field="description" data-employee-id="${employeeId}" data-goal-id="${goal.id}" ${canPlanEdit ? "" : "disabled"}>${escapeHtml(goal.description)}</textarea>
        </div>
      </div>
    </article>
  `;
}

function renderValidation(validation) {
  if (validation.ok) {
    return `
      <ul class="validation-list">
        <li class="ok">OK: Total weightage equals 100%.</li>
        <li class="ok">OK: Each goal has at least 10% weightage.</li>
        <li class="ok">OK: Goal count is within the limit.</li>
      </ul>
    `;
  }
  return `
    <ul class="validation-list">
      ${validation.messages.map((message) => `<li class="fail">${escapeHtml(message)}</li>`).join("")}
    </ul>
  `;
}

function renderEmployeeCheckIn(employeeId) {
  const sheet = getSheet(employeeId);
  if (sheet.status !== "approved") {
    return `
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>Quarterly Achievement</h2>
            <p>Available after L1 approval locks the goal sheet.</p>
          </div>
        </div>
        <div class="panel-body">${renderEmpty("Goal sheet is not approved", "Quarterly actuals open after manager approval.")}</div>
      </section>
    `;
  }
  const record = getQuarterRecord(employeeId, state.ui.selectedQuarter);
  return `
    <section class="panel" id="quarterly-checkin">
      <div class="panel-header">
        <div class="panel-title">
          <h2>${state.ui.selectedQuarter} Achievement Capture</h2>
          <p>Planned target vs actual achievement with tracking score.</p>
        </div>
        <div class="panel-actions">
          <button class="btn primary" data-action="submit-checkin" data-employee-id="${employeeId}" data-quarter="${state.ui.selectedQuarter}">
            Submit ${state.ui.selectedQuarter}
          </button>
        </div>
      </div>
      <div class="panel-body">
        <div class="checkin-list">
          ${sheet.goals.map((goal) => renderCheckInRow(employeeId, goal, record, "employee")).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderCheckInRow(employeeId, goal, record, mode) {
  const update = record.goals[goal.id] || { actual: "", status: "Not Started" };
  const score = Math.round(scoreGoal(goal, update.actual));
  const inputType = goal.uom === "timeline" ? "date" : "text";
  const disabled = mode === "manager" ? "disabled" : "";
  return `
    <div class="checkin-row">
      <div class="checkin-goal">
        <strong>${escapeHtml(goal.title)}</strong>
        <span>${escapeHtml(goal.thrust)} | Target: ${formatTarget(goal)} | ${goal.weight}%</span>
      </div>
      <div class="field">
        <label>Actual</label>
        <input class="compact-input" ${inputType === "date" ? "type=\"date\"" : "type=\"text\""} value="${escapeHtml(update.actual)}" data-checkin-field="actual" data-employee-id="${employeeId}" data-goal-id="${goal.id}" data-quarter="${state.ui.selectedQuarter}" ${disabled} />
      </div>
      <div class="field">
        <label>Status</label>
        <select data-checkin-field="status" data-employee-id="${employeeId}" data-goal-id="${goal.id}" data-quarter="${state.ui.selectedQuarter}" ${disabled}>
          ${statusOptions.map((status) => `<option value="${status}" ${update.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </div>
      <span class="score-ring" style="--score:${Math.min(score, 100)}%">${score}%</span>
      <span class="tag ${record.employeeSubmitted ? "success" : "neutral"}">${record.employeeSubmitted ? "Submitted" : "Open"}</span>
    </div>
  `;
}

function renderEmployeeTimeline(employeeId) {
  const manager = getManager(getEmployee(employeeId).managerId);
  const items = quarters.map((quarter) => {
    const record = getQuarterRecord(employeeId, quarter);
    return { quarter, record };
  });
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Check-in Record</h2>
          <p>Structured manager comments and completion evidence.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="timeline">
          ${items.map(({ quarter, record }) => `
            <article class="timeline-item">
              <div class="timeline-topline">
                <strong>${quarter}</strong>
                <span class="tag ${record.managerCompleted ? "success" : record.employeeSubmitted ? "warning" : "neutral"}">${record.managerCompleted ? "Completed" : record.employeeSubmitted ? "Awaiting L1" : "Not started"}</span>
              </div>
              <p>${escapeHtml(record.managerComment || `No ${manager?.name || "manager"} comment recorded.`)}</p>
              <span class="helper-text">${record.completedAt ? formatDateTime(record.completedAt) : "No completion timestamp"}</span>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderManager() {
  const manager = getManager(state.ui.managerId);
  const team = getEmployeesForManager(manager.id);
  if (!team.some((employee) => employee.id === state.ui.managerFocusEmployee)) {
    state.ui.managerFocusEmployee = team[0]?.id || "";
  }
  const pending = team.filter((employee) => getSheet(employee.id).status === "submitted");
  return `
    <div class="page-head">
      <div>
        <p class="eyebrow">Manager Workspace</p>
        <h2 class="page-title">${escapeHtml(manager.name)}'s Team Dashboard</h2>
        <p class="page-summary">${escapeHtml(manager.department)} | ${team.length} employees | ${pending.length} approval item${pending.length === 1 ? "" : "s"}</p>
      </div>
      <div class="quarter-tabs">
        ${quarters.map((quarter) => `<button class="tab-btn ${state.ui.selectedQuarter === quarter ? "active" : ""}" data-action="set-quarter" data-quarter="${quarter}">${quarter}</button>`).join("")}
      </div>
    </div>
    <section class="metric-grid">
      ${metricCard("Approval Queue", String(pending.length), "Submitted goal sheets")}
      ${metricCard("Approved Sheets", String(team.filter((employee) => getSheet(employee.id).status === "approved").length), "Locked after review")}
      ${metricCard(`${state.ui.selectedQuarter} Completion`, `${completionRate(state.ui.selectedQuarter, manager.id)}%`, "Manager check-ins complete")}
      ${metricCard("Average Progress", `${managerAverageProgress(manager.id)}%`, "Weighted team score")}
    </section>
    ${renderManagerTeamTable(team)}
    ${renderApprovalQueue(team)}
    ${renderManagerCheckIn(team)}
    ${renderSharedGoalStudio(team)}
  `;
}

function managerAverageProgress(managerId) {
  const approved = getEmployeesForManager(managerId).filter((employee) => getSheet(employee.id).status === "approved");
  if (!approved.length) return 0;
  const total = approved.reduce((sum, employee) => sum + weightedProgress(employee.id, state.ui.selectedQuarter), 0);
  return Math.round(total / approved.length);
}

function renderManagerTeamTable(team) {
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Team Status</h2>
          <p>Goal sheet workflow, quarter completion and weighted progress.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Goal Sheet</th>
                <th>Weightage</th>
                <th>${state.ui.selectedQuarter} Score</th>
                <th>Check-in</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${team.map((employee) => {
                const sheet = getSheet(employee.id);
                const record = getQuarterRecord(employee.id, state.ui.selectedQuarter);
                return `
                  <tr>
                    <td><strong>${escapeHtml(employee.name)}</strong><br><span class="helper-text">${escapeHtml(employee.title)}</span></td>
                    <td>${renderStatus(sheet.status)}</td>
                    <td>${sheetWeight(sheet)}%</td>
                    <td>${weightedProgress(employee.id, state.ui.selectedQuarter)}%</td>
                    <td><span class="tag ${record.managerCompleted ? "success" : record.employeeSubmitted ? "warning" : "neutral"}">${record.managerCompleted ? "Complete" : record.employeeSubmitted ? "Needs L1" : "Open"}</span></td>
                    <td><button class="btn small" data-action="focus-team-member" data-employee-id="${employee.id}">Open</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderApprovalQueue(team) {
  const pending = team.filter((employee) => getSheet(employee.id).status === "submitted");
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>L1 Approval Queue</h2>
          <p>Inline target and weightage edits before approval lock.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="queue">
          ${pending.length ? pending.map((employee) => renderApprovalCard(employee)).join("") : renderEmpty("No pending approvals", "Submitted goal sheets will appear here.")}
        </div>
      </div>
    </section>
  `;
}

function renderApprovalCard(employee) {
  const sheet = getSheet(employee.id);
  const validation = validateSheet(sheet);
  return `
    <article class="approval-card">
      <div class="approval-head">
        <div class="person-block">
          <strong>${escapeHtml(employee.name)}</strong>
          <span>${escapeHtml(employee.title)} | Submitted ${formatDateTime(sheet.submittedAt)}</span>
        </div>
        <div class="table-actions">
          <span class="tag ${validation.ok ? "success" : "danger"}">${validation.ok ? "Validation OK" : "Needs fix"}</span>
          <button class="btn teal" data-action="approve-sheet" data-employee-id="${employee.id}">Approve & Lock</button>
        </div>
      </div>
      <div class="goal-grid">
        ${sheet.goals.map((goal, index) => renderGoalTile(employee.id, goal, index, "manager-approval")).join("")}
      </div>
      <div class="form-grid">
        <div class="field span-8">
          <label>Return Comment</label>
          <textarea data-return-comment="${employee.id}" placeholder="Document what needs rework before returning the sheet."></textarea>
        </div>
        <div class="field span-4">
          <label>Workflow</label>
          <button class="btn danger" data-action="return-sheet" data-employee-id="${employee.id}">Return for Rework</button>
        </div>
      </div>
    </article>
  `;
}

function renderManagerCheckIn(team) {
  const focus = getEmployee(state.ui.managerFocusEmployee) || team[0];
  if (!focus) return "";
  const sheet = getSheet(focus.id);
  const record = getQuarterRecord(focus.id, state.ui.selectedQuarter);
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Manager Check-in</h2>
          <p>Planned target, actual achievement and structured L1 comment.</p>
        </div>
        <div class="panel-actions">
          <div class="select-wrap">
            <label for="teamFocus">Employee</label>
            <select id="teamFocus" data-manager-focus>
              ${team.map((employee) => `<option value="${employee.id}" ${focus.id === employee.id ? "selected" : ""}>${escapeHtml(employee.name)}</option>`).join("")}
            </select>
          </div>
          <button class="btn primary" data-action="mark-manager-checkin" data-employee-id="${focus.id}" data-quarter="${state.ui.selectedQuarter}">Mark Complete</button>
        </div>
      </div>
      <div class="panel-body">
        ${sheet.status === "approved" ? `
          <div class="checkin-list">
            ${sheet.goals.map((goal) => renderCheckInRow(focus.id, goal, record, "manager")).join("")}
          </div>
          <div class="field" style="margin-top: 14px;">
            <label>Check-in Comment</label>
            <textarea data-manager-comment="${focus.id}" data-quarter="${state.ui.selectedQuarter}">${escapeHtml(record.managerComment)}</textarea>
          </div>
        ` : renderEmpty("Goal sheet is not approved", "Approve the goal sheet before completing quarterly check-ins.")}
      </div>
    </section>
  `;
}

function renderSharedGoalStudio(team) {
  const approvedOrOpen = team.filter((employee) => getSheet(employee.id).goals.length < 8);
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Shared KPI Studio</h2>
          <p>Push departmental goals while letting recipients adjust weightage only.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="form-grid">
          <div class="field span-4">
            <label>Primary Owner</label>
            <select id="sharedOwner">
              ${approvedOrOpen.map((employee) => `<option value="${employee.id}">${escapeHtml(employee.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field span-4">
            <label>Thrust Area</label>
            <select id="sharedThrust">
              ${thrustAreas.map((area) => `<option value="${escapeHtml(area)}">${escapeHtml(area)}</option>`).join("")}
            </select>
          </div>
          <div class="field span-4">
            <label>UoM</label>
            <select id="sharedUom">
              ${uomTypes.map((uom) => `<option value="${uom.value}">${escapeHtml(uom.short)}</option>`).join("")}
            </select>
          </div>
          <div class="field span-5">
            <label>Goal Title</label>
            <input id="sharedTitle" value="Increase enterprise adoption coverage" />
          </div>
          <div class="field span-3">
            <label>Target</label>
            <input id="sharedTarget" value="88" />
          </div>
          <div class="field span-4">
            <label>Default Weightage</label>
            <input id="sharedWeight" type="number" min="10" max="100" value="10" />
          </div>
          <div class="field span-12">
            <label>Description</label>
            <textarea id="sharedDescription">Drive consistent adoption governance for assigned enterprise customer cohorts.</textarea>
          </div>
          <div class="field span-12">
            <label>Recipients</label>
            <div class="three-col">
              ${approvedOrOpen.map((employee) => `
                <label class="select-wrap">
                  <input type="checkbox" value="${employee.id}" data-shared-recipient ${employee.id === approvedOrOpen[0]?.id ? "checked" : ""} />
                  <span>${escapeHtml(employee.name)}</span>
                </label>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="panel-actions" style="margin-top: 14px; justify-content: flex-start;">
          <button class="btn primary" data-action="push-shared-goal">Publish Shared KPI</button>
        </div>
      </div>
    </section>
  `;
}

function renderAdmin() {
  const view = state.ui.adminView;
  return `
    <div class="page-head">
      <div>
        <p class="eyebrow">Admin / HR Workspace</p>
        <h2 class="page-title">Goal Governance Command Center</h2>
        <p class="page-summary">Cycle control, exception handling, audit trail, completion reporting and analytics.</p>
      </div>
      <div class="view-tabs">
        ${[
          ["dashboard", "Dashboard"],
          ["governance", "Governance"],
          ["analytics", "Analytics"],
          ["architecture", "Architecture"]
        ].map(([id, label]) => `<button class="tab-btn ${view === id ? "active" : ""}" data-action="set-admin-view" data-view="${id}">${label}</button>`).join("")}
      </div>
    </div>
    ${renderAdminMetrics()}
    ${view === "dashboard" ? renderAdminDashboard() : ""}
    ${view === "governance" ? renderAdminGovernance() : ""}
    ${view === "analytics" ? renderAnalytics() : ""}
    ${view === "architecture" ? renderArchitecture() : ""}
  `;
}

function renderAdminMetrics() {
  return `
    <section class="metric-grid">
      ${metricCard("Submission Rate", `${employeeSubmissionRate()}%`, "Submitted or approved sheets")}
      ${metricCard("Approval Lock", `${state.employees.filter((employee) => getSheet(employee.id).locked).length}/${state.employees.length}`, "Locked by L1")}
      ${metricCard(`${state.ui.selectedQuarter} Check-ins`, `${completionRate(state.ui.selectedQuarter)}%`, "Manager completed")}
      ${metricCard("Open Escalations", String(deriveEscalations().length), "Rule-based queue")}
    </section>
  `;
}

function renderAdminDashboard() {
  return `
    <section class="two-col">
      ${renderCompletionDashboard()}
      ${renderAchievementReport()}
    </section>
    <section class="two-col">
      ${renderEscalationPanel()}
      ${renderAuditPanel()}
    </section>
  `;
}

function renderCompletionDashboard() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Completion Dashboard</h2>
          <p>Quarterly manager check-in completion by department.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="heatmap">
          <strong>Department</strong>
          ${quarters.map((quarter) => `<strong>${quarter}</strong>`).join("")}
          ${departments().map((department) => `
            <span class="helper-text">${escapeHtml(department)}</span>
            ${quarters.map((quarter) => {
              const rate = departmentCompletion(department, quarter);
              return `<span class="heatmap-cell ${rate >= 80 ? "good" : rate >= 50 ? "mid" : "low"}">${rate}%</span>`;
            }).join("")}
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function departments() {
  return [...new Set(state.employees.map((employee) => employee.department))];
}

function departmentCompletion(department, quarter) {
  const employees = state.employees.filter((employee) => employee.department === department && getSheet(employee.id).status === "approved");
  if (!employees.length) return 0;
  const done = employees.filter((employee) => getQuarterRecord(employee.id, quarter).managerCompleted).length;
  return Math.round((done / employees.length) * 100);
}

function renderAchievementReport() {
  const rows = reportRows().slice(0, 8);
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Achievement Report</h2>
          <p>Exportable planned target vs actual achievement.</p>
        </div>
        <div class="panel-actions">
          <button class="btn" data-action="export-csv">Export CSV</button>
        </div>
      </div>
      <div class="panel-body">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Goal</th>
                <th>Planned</th>
                <th>Actual</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${escapeHtml(row.employee)}</td>
                  <td>${escapeHtml(row.goal)}</td>
                  <td>${escapeHtml(row.planned)}</td>
                  <td>${escapeHtml(row.actual || "Open")}</td>
                  <td>${row.score}%</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderEscalationPanel() {
  const escalations = state.escalations.length ? state.escalations : deriveEscalations();
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Escalation Queue</h2>
          <p>Configurable rule-based reminders and HR visibility.</p>
        </div>
        <div class="panel-actions">
          <button class="btn primary" data-action="run-escalations">Run Sweep</button>
        </div>
      </div>
      <div class="panel-body">
        <div class="form-grid" style="margin-bottom: 14px;">
          <div class="field span-4">
            <label>Submission SLA Days</label>
            <input type="number" min="1" value="${state.escalationRules.submissionDays}" data-rule-field="submissionDays" />
          </div>
          <div class="field span-4">
            <label>Approval SLA Days</label>
            <input type="number" min="1" value="${state.escalationRules.approvalDays}" data-rule-field="approvalDays" />
          </div>
          <div class="field span-4">
            <label>Check-in SLA Days</label>
            <input type="number" min="1" value="${state.escalationRules.checkinDays}" data-rule-field="checkinDays" />
          </div>
        </div>
        <div class="timeline">
          ${escalations.length ? escalations.map((item) => `
            <article class="timeline-item">
              <div class="timeline-topline">
                <strong>${escapeHtml(item.type)}</strong>
                <span class="tag ${item.severity === "danger" ? "danger" : item.severity === "warning" ? "warning" : "info"}">${escapeHtml(item.severity)}</span>
              </div>
              <p>${escapeHtml(item.message)}</p>
              <span class="helper-text">${escapeHtml(item.nextStep)}</span>
            </article>
          `).join("") : renderEmpty("No escalations", "All active workflow SLAs are clear.")}
        </div>
      </div>
    </section>
  `;
}

function renderAuditPanel() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Audit Trail</h2>
          <p>Who changed what and when after workflow events.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="audit-log">
          ${state.auditLog.map((item) => `
            <article class="audit-item">
              <div class="audit-time">${formatDateTime(item.at)}</div>
              <div class="audit-copy">
                <strong>${escapeHtml(item.action)}</strong>
                <span>${escapeHtml(actorName(item.actorId))}${item.employeeId ? ` -> ${escapeHtml(getEmployee(item.employeeId)?.name || item.employeeId)}` : ""}</span>
                <p class="helper-text">${escapeHtml(item.detail)}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderAdminGovernance() {
  return `
    <section class="two-col">
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>Cycle Management</h2>
            <p>Window control and exception handling.</p>
          </div>
        </div>
        <div class="panel-body">
          <div class="form-grid">
            <div class="field span-6">
              <label>Active Period</label>
              <select data-cycle-field="activePeriod">
                ${["Goal Setting", ...quarters].map((period) => `<option value="${period}" ${state.cycle.activePeriod === period ? "selected" : ""}>${period}</option>`).join("")}
              </select>
            </div>
            <div class="field span-6">
              <label>Goal Lock Date</label>
              <input type="date" value="${state.cycle.lockDate}" data-cycle-field="lockDate" />
            </div>
          </div>
          <div class="table-wrap" style="margin-top: 14px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Period</th>
                  <th>Window Opens</th>
                  <th>Window Closes</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${state.cycle.windows.map((window) => `
                  <tr>
                    <td>${escapeHtml(window.period)}</td>
                    <td>${formatDate(window.opens)}</td>
                    <td>${formatDate(window.closes)}</td>
                    <td>${escapeHtml(window.action)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>Goal Unlock</h2>
            <p>Admin intervention creates an audit event.</p>
          </div>
        </div>
        <div class="panel-body">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Status</th>
                  <th>Locked</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${state.employees.map((employee) => {
                  const sheet = getSheet(employee.id);
                  return `
                    <tr>
                      <td>${escapeHtml(employee.name)}</td>
                      <td>${renderStatus(sheet.status)}</td>
                      <td>${sheet.locked ? "Yes" : "No"}</td>
                      <td>
                        <button class="btn small" data-action="admin-unlock" data-employee-id="${employee.id}" ${sheet.locked ? "" : "disabled"}>Unlock</button>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </section>
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Org Hierarchy</h2>
          <p>Manager relationships used for workflow routing and Entra mapping.</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="three-col">
          ${state.managers.map((manager) => `
            <article class="goal-tile">
              <div class="avatar-row">
                <div class="avatar manager">${escapeHtml(manager.avatar)}</div>
                <div>
                  <strong>${escapeHtml(manager.name)}</strong>
                  <p class="person-role">${escapeHtml(manager.department)}</p>
                </div>
              </div>
              <ul class="rail-list">
                ${getEmployeesForManager(manager.id).map((employee) => `<li><span>${escapeHtml(employee.name)}</span><strong>${renderStatus(getSheet(employee.id).status)}</strong></li>`).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderAnalytics() {
  const trend = quarters.map((quarter) => averageProgressByQuarter(quarter));
  return `
    <section class="analytics-grid">
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>QoQ Achievement Trend</h2>
            <p>Weighted score at organization level.</p>
          </div>
        </div>
        <div class="panel-body">
          ${sparkline(trend)}
          <div class="kpi-strip">
            ${quarters.map((quarter, index) => `<div class="kpi-box"><span>${quarter}</span><strong>${trend[index]}%</strong></div>`).join("")}
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>Goal Distribution</h2>
            <p>Breakdown by thrust area.</p>
          </div>
        </div>
        <div class="panel-body">${barChart(goalDistributionBy("thrust"), "teal")}</div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>UoM Mix</h2>
            <p>Measurement types across active sheets.</p>
          </div>
        </div>
        <div class="panel-body">${barChart(goalDistributionBy("uom"), "coral", uomLabel)}</div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <h2>Manager Effectiveness</h2>
            <p>Check-in completion by L1 manager.</p>
          </div>
        </div>
        <div class="panel-body">
          ${barChart(Object.fromEntries(state.managers.map((manager) => [manager.name, completionRate(state.ui.selectedQuarter, manager.id)])), "amber", null, true)}
        </div>
      </section>
    </section>
  `;
}

function renderArchitecture() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div class="panel-title">
          <h2>Architecture Diagram</h2>
          <p>Browser-first MVP with low-cost hosting path and integration-ready boundaries.</p>
        </div>
      </div>
      <div class="panel-body">
        <img class="architecture-img" src="assets/architecture.svg" alt="GoalPilot architecture diagram" />
      </div>
    </section>
  `;
}

function reportRows() {
  const rows = [];
  state.employees.forEach((employee) => {
    const manager = getManager(employee.managerId);
    const sheet = getSheet(employee.id);
    sheet.goals.forEach((goal) => {
      quarters.forEach((quarter) => {
        const record = getQuarterRecord(employee.id, quarter);
        const update = record.goals[goal.id] || {};
        rows.push({
          employee: employee.name,
          employeeId: employee.id,
          manager: manager?.name || "",
          department: employee.department,
          quarter,
          goal: goal.title,
          thrust: goal.thrust,
          uom: uomLabel(goal.uom),
          planned: formatTarget(goal),
          weight: goal.weight,
          actual: update.actual || "",
          status: update.status || "Not Started",
          score: Math.round(scoreGoal(goal, update.actual))
        });
      });
    });
  });
  return rows;
}

function averageProgressByQuarter(quarter) {
  const approved = state.employees.filter((employee) => getSheet(employee.id).status === "approved");
  if (!approved.length) return 0;
  return Math.round(approved.reduce((sum, employee) => sum + weightedProgress(employee.id, quarter), 0) / approved.length);
}

function goalDistributionBy(field) {
  const counts = {};
  state.employees.forEach((employee) => {
    getSheet(employee.id).goals.forEach((goal) => {
      const key = goal[field] || "Unknown";
      counts[key] = (counts[key] || 0) + 1;
    });
  });
  return counts;
}

function barChart(values, color = "teal", labelFormatter = null, asPercent = false) {
  const entries = Object.entries(values);
  const max = Math.max(...entries.map(([, value]) => Number(value)), 1);
  return `
    <div class="bar-list">
      ${entries.map(([label, value]) => `
        <div class="bar-row">
          <span class="bar-label">${escapeHtml(labelFormatter ? labelFormatter(label) : label)}</span>
          <div class="bar-track"><div class="bar-fill ${color}" style="width:${asPercent ? value : Math.round((value / max) * 100)}%"></div></div>
          <strong>${value}${asPercent ? "%" : ""}</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function sparkline(values) {
  const width = 420;
  const height = 118;
  const max = Math.max(...values, 100);
  const min = Math.min(...values, 0);
  const span = Math.max(max - min, 1);
  const points = values.map((value, index) => {
    const x = 18 + index * ((width - 36) / Math.max(values.length - 1, 1));
    const y = height - 18 - ((value - min) / span) * (height - 36);
    return [x, y];
  });
  const path = points.map(([x, y], index) => `${index ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return `
    <svg class="sparkline" viewBox="0 0 ${width} ${height}" role="img" aria-label="Quarter on quarter achievement trend">
      <path d="${path}"></path>
      ${points.map(([x, y], index) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"><title>${quarters[index]} ${values[index]}%</title></circle>`).join("")}
    </svg>
  `;
}

function metricCard(label, value, note) {
  return `
    <article class="metric-card">
      <span class="metric-label">${escapeHtml(label)}</span>
      <strong class="metric-value">${escapeHtml(value)}</strong>
      <span class="metric-note">${escapeHtml(note)}</span>
    </article>
  `;
}

function renderStatus(status) {
  return `<span class="status-pill ${escapeHtml(status)}">${titleCase(status)}</span>`;
}

function renderEmpty(title, copy) {
  return `
    <div class="empty-state">
      <div>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(copy)}</span>
      </div>
    </div>
  `;
}

function titleCase(value) {
  return String(value || "").replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function addGoal(employeeId) {
  const sheet = getSheet(employeeId);
  if (sheet.locked || !["draft", "returned"].includes(sheet.status)) {
    toast("This sheet is not open for employee edits.");
    return;
  }
  if (sheet.goals.length >= 8) {
    toast("Maximum 8 goals reached.");
    return;
  }
  sheet.goals.push({
    id: uid("G"),
    thrust: "Revenue Growth",
    title: "New measurable goal",
    description: "Define the business outcome, measurement scope and evidence expected at check-in.",
    uom: "numeric-min",
    target: "100",
    weight: 10
  });
  if (sheet.status === "returned") sheet.returnComment = "";
  saveState();
  render();
}

function deleteGoal(employeeId, goalId) {
  const sheet = getSheet(employeeId);
  const goal = sheet.goals.find((item) => item.id === goalId);
  if (goal?.sharedId) {
    toast("Shared KPIs cannot be removed by the recipient.");
    return;
  }
  sheet.goals = sheet.goals.filter((item) => item.id !== goalId);
  addAudit("Goal removed", `Removed goal from ${getEmployee(employeeId)?.name || employeeId}.`, employeeId, goalId);
  saveState();
  render();
}

function updateGoalField(employeeId, goalId, field, value) {
  const goal = getSheet(employeeId).goals.find((item) => item.id === goalId);
  if (!goal) return;
  goal[field] = field === "weight" ? Number(value || 0) : value;
  if (goal.sharedId && ["title", "description", "thrust", "uom", "target"].includes(field)) {
    syncSharedPlan(goal.sharedId, field, value);
  }
  saveState();
  render();
}

function syncSharedPlan(sharedId, field, value) {
  const shared = state.sharedGoals.find((item) => item.id === sharedId);
  if (shared) shared[field] = value;
  state.employees.forEach((employee) => {
    getSheet(employee.id).goals.forEach((goal) => {
      if (goal.sharedId === sharedId) goal[field] = value;
    });
  });
}

function submitSheet(employeeId) {
  const sheet = getSheet(employeeId);
  const validation = validateSheet(sheet);
  if (!validation.ok) {
    toast(validation.messages[0]);
    return;
  }
  sheet.status = "submitted";
  sheet.submittedAt = new Date().toISOString();
  sheet.locked = false;
  sheet.returnComment = "";
  addAudit("Goal sheet submitted", `${getEmployee(employeeId)?.name || employeeId} submitted ${sheet.goals.length} goals for L1 approval.`, employeeId);
  saveState();
  render();
  toast("Goal sheet submitted to manager.");
}

function approveSheet(employeeId) {
  const sheet = getSheet(employeeId);
  const validation = validateSheet(sheet);
  if (!validation.ok) {
    toast(validation.messages[0]);
    return;
  }
  sheet.status = "approved";
  sheet.approvedAt = new Date().toISOString();
  sheet.approvedBy = state.ui.managerId;
  sheet.locked = true;
  sheet.returnComment = "";
  addAudit("Goal sheet approved", `Locked ${sheet.goals.length} goals after L1 review.`, employeeId);
  saveState();
  render();
  toast("Goal sheet approved and locked.");
}

function returnSheet(employeeId) {
  const comment = document.querySelector(`[data-return-comment="${employeeId}"]`)?.value.trim();
  if (!comment) {
    toast("Add a return comment before sending back.");
    return;
  }
  const sheet = getSheet(employeeId);
  sheet.status = "returned";
  sheet.locked = false;
  sheet.returnComment = comment;
  addAudit("Goal sheet returned", comment, employeeId);
  saveState();
  render();
  toast("Goal sheet returned for rework.");
}

function updateCheckIn(employeeId, quarter, goalId, field, value) {
  const record = getQuarterRecord(employeeId, quarter);
  if (!record.goals[goalId]) record.goals[goalId] = { actual: "", status: "Not Started", updatedAt: "" };
  record.goals[goalId][field] = value;
  record.goals[goalId].updatedAt = new Date().toISOString();
  const goal = getSheet(employeeId).goals.find((item) => item.id === goalId);
  if (goal?.sharedId && goal.ownerId === employeeId) {
    syncSharedAchievement(goal.sharedId, quarter, value, record.goals[goalId].status, field);
  }
  saveState();
  render();
}

function syncSharedAchievement(sharedId, quarter, value, status, changedField) {
  state.employees.forEach((employee) => {
    getSheet(employee.id).goals.forEach((goal) => {
      if (goal.sharedId !== sharedId || goal.ownerId === employee.id) return;
      const recipientRecord = getQuarterRecord(employee.id, quarter);
      if (!recipientRecord.goals[goal.id]) recipientRecord.goals[goal.id] = { actual: "", status: "Not Started", updatedAt: "" };
      if (changedField === "actual") recipientRecord.goals[goal.id].actual = value;
      if (changedField === "status") recipientRecord.goals[goal.id].status = status;
      recipientRecord.goals[goal.id].updatedAt = new Date().toISOString();
    });
  });
}

function submitCheckIn(employeeId, quarter) {
  const sheet = getSheet(employeeId);
  const record = getQuarterRecord(employeeId, quarter);
  const missing = sheet.goals.find((goal) => !record.goals[goal.id]?.actual);
  if (missing) {
    toast(`Add actual achievement for ${missing.title}.`);
    return;
  }
  record.employeeSubmitted = true;
  addAudit(`${quarter} achievement submitted`, `${getEmployee(employeeId)?.name || employeeId} submitted planned vs actual progress.`, employeeId);
  saveState();
  render();
  toast(`${quarter} achievement submitted.`);
}

function saveManagerComment(employeeId, quarter, comment) {
  const record = getQuarterRecord(employeeId, quarter);
  record.managerComment = comment;
  saveState();
}

function markManagerCheckIn(employeeId, quarter) {
  const record = getQuarterRecord(employeeId, quarter);
  const comment = document.querySelector(`[data-manager-comment="${employeeId}"][data-quarter="${quarter}"]`)?.value.trim();
  if (!record.employeeSubmitted) {
    toast("Employee actuals must be submitted first.");
    return;
  }
  if (!comment) {
    toast("Add a structured check-in comment before completion.");
    return;
  }
  record.managerComment = comment;
  record.managerCompleted = true;
  record.completedAt = new Date().toISOString();
  addAudit(`${quarter} check-in completed`, `L1 check-in comment saved for ${getEmployee(employeeId)?.name || employeeId}.`, employeeId);
  saveState();
  render();
  toast("Manager check-in completed.");
}

function pushSharedGoal() {
  const ownerId = document.getElementById("sharedOwner")?.value;
  const recipients = [...document.querySelectorAll("[data-shared-recipient]:checked")].map((input) => input.value);
  const title = document.getElementById("sharedTitle")?.value.trim();
  const description = document.getElementById("sharedDescription")?.value.trim();
  const thrust = document.getElementById("sharedThrust")?.value;
  const uom = document.getElementById("sharedUom")?.value;
  const target = document.getElementById("sharedTarget")?.value.trim();
  const weight = Number(document.getElementById("sharedWeight")?.value || 10);
  const allRecipients = [...new Set([ownerId, ...recipients])].filter(Boolean);
  if (!title || !description || !target || !allRecipients.length) {
    toast("Complete the shared KPI form.");
    return;
  }
  const sharedId = uid("SH");
  state.sharedGoals.push({
    id: sharedId,
    title,
    description,
    thrust,
    uom,
    target,
    ownerId,
    recipientIds: allRecipients.filter((id) => id !== ownerId),
    createdBy: actorId(),
    createdAt: new Date().toISOString()
  });
  allRecipients.forEach((employeeId) => {
    const sheet = getSheet(employeeId);
    if (sheet.goals.length >= 8) return;
    sheet.goals.push({
      id: uid("G"),
      thrust,
      title,
      description,
      uom,
      target,
      weight,
      sharedId,
      ownerId
    });
    if (sheet.locked) {
      addAudit("Shared KPI added to locked sheet", `${title} was added by ${actorName(actorId())}.`, employeeId);
    }
  });
  addAudit("Shared KPI published", `${title} pushed to ${allRecipients.length} employee goal sheet${allRecipients.length === 1 ? "" : "s"}.`, ownerId);
  saveState();
  render();
  toast("Shared KPI published.");
}

function adminUnlock(employeeId) {
  const sheet = getSheet(employeeId);
  sheet.locked = false;
  sheet.status = "returned";
  sheet.returnComment = "Admin unlock granted for controlled correction. Resubmit after changes.";
  addAudit("Admin unlock", "Locked goal sheet opened for controlled correction.", employeeId);
  saveState();
  render();
  toast("Goal sheet unlocked with audit event.");
}

function runEscalations() {
  state.escalations = deriveEscalations();
  addAudit("Escalation sweep run", `${state.escalations.length} active escalation item${state.escalations.length === 1 ? "" : "s"} generated.`);
  saveState();
  render();
  toast("Escalation sweep completed.");
}

function exportCsv() {
  const headers = [
    "Employee ID",
    "Employee",
    "Manager",
    "Department",
    "Quarter",
    "Goal",
    "Thrust Area",
    "UoM",
    "Planned Target",
    "Weightage",
    "Actual Achievement",
    "Status",
    "Progress Score"
  ];
  const lines = [
    headers,
    ...reportRows().map((row) => [
      row.employeeId,
      row.employee,
      row.manager,
      row.department,
      row.quarter,
      row.goal,
      row.thrust,
      row.uom,
      row.planned,
      row.weight,
      row.actual,
      row.status,
      row.score
    ])
  ].map((line) => line.map(csvCell).join(","));
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "goalpilot-achievement-report.csv";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  toast("CSV export generated.");
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, "\"\"")}"`;
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-action]");
  if (!trigger) return;
  const { action } = trigger.dataset;
  if (action === "set-role") {
    state.ui.role = trigger.dataset.role;
    saveState();
    render();
  }
  if (action === "set-quarter") {
    state.ui.selectedQuarter = trigger.dataset.quarter;
    saveState();
    render();
  }
  if (action === "set-admin-view") {
    state.ui.adminView = trigger.dataset.view;
    saveState();
    render();
  }
  if (action === "reset-state") resetState();
  if (action === "export-csv") exportCsv();
  if (action === "add-goal") addGoal(trigger.dataset.employeeId);
  if (action === "delete-goal") deleteGoal(trigger.dataset.employeeId, trigger.dataset.goalId);
  if (action === "submit-sheet") submitSheet(trigger.dataset.employeeId);
  if (action === "approve-sheet") approveSheet(trigger.dataset.employeeId);
  if (action === "return-sheet") returnSheet(trigger.dataset.employeeId);
  if (action === "submit-checkin") submitCheckIn(trigger.dataset.employeeId, trigger.dataset.quarter);
  if (action === "focus-team-member") {
    state.ui.managerFocusEmployee = trigger.dataset.employeeId;
    saveState();
    render();
  }
  if (action === "mark-manager-checkin") markManagerCheckIn(trigger.dataset.employeeId, trigger.dataset.quarter);
  if (action === "push-shared-goal") pushSharedGoal();
  if (action === "admin-unlock") adminUnlock(trigger.dataset.employeeId);
  if (action === "run-escalations") runEscalations();
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.dataset.userSwitch === "employee") {
    state.ui.employeeId = target.value;
    saveState();
    render();
    return;
  }
  if (target.dataset.userSwitch === "manager") {
    state.ui.managerId = target.value;
    state.ui.managerFocusEmployee = getEmployeesForManager(target.value)[0]?.id || "";
    saveState();
    render();
    return;
  }
  if (target.dataset.managerFocus !== undefined) {
    state.ui.managerFocusEmployee = target.value;
    saveState();
    render();
    return;
  }
  if (target.dataset.goalField) {
    updateGoalField(target.dataset.employeeId, target.dataset.goalId, target.dataset.goalField, target.value);
    return;
  }
  if (target.dataset.checkinField) {
    updateCheckIn(target.dataset.employeeId, target.dataset.quarter, target.dataset.goalId, target.dataset.checkinField, target.value);
    return;
  }
  if (target.dataset.managerComment !== undefined) {
    saveManagerComment(target.dataset.managerComment, target.dataset.quarter, target.value);
    return;
  }
  if (target.dataset.ruleField) {
    state.escalationRules[target.dataset.ruleField] = Number(target.value || 1);
    saveState();
    render();
    return;
  }
  if (target.dataset.cycleField) {
    state.cycle[target.dataset.cycleField] = target.value;
    addAudit("Cycle setting updated", `${target.dataset.cycleField} changed to ${target.value}.`);
    saveState();
    render();
  }
});

state.escalations = state.escalations.length ? state.escalations : deriveEscalations();
saveState();
render();
