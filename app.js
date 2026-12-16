const students = [
  {
    id: "maya",
    name: "Maya Bowser",
    short: "Maya",
    grade: "Grade 4",
    band: "Elementary",
    teacher: "Ms. Ellison",
    room: "Room 12",
    bus: "Bus 844 AM · Bus 848 PM · Oak & 3rd",
    initials: "MB",
    mealBalance: 18.75,
    attendance: [
      { day: "Mon 13", status: "Present", note: "" },
      { day: "Tue 14", status: "Present", note: "" },
      { day: "Wed 15", status: "Late", note: "Arrived 8:21 · dentist" },
      { day: "Thu 16", status: "Present", note: "" },
      { day: "Fri 17", status: "Absent", note: "Parent: dentist Friday" },
    ],
    report: [
      { subject: "Reading", mark: "Exceeding", comment: "Strong inference; still rushing endings." },
      { subject: "Writing", mark: "Meeting", comment: "Voice is there. Need a second draft habit." },
      { subject: "Math", mark: "Meeting", comment: "Fractions clicked this week." },
      { subject: "Science", mark: "Exceeding", comment: "Led the erosion station." },
      { subject: "Art", mark: "Exceeding", comment: "Color mixing is becoming instinct." },
      { subject: "PE", mark: "Meeting", comment: "Good teammate; skip the sideline coaching." },
    ],
    meals: [
      { id: "harvest", day: "Mon", name: "Harvest pasta", price: 4.5, bought: true },
      { id: "taco", day: "Tue", name: "Bean taco Tuesday", price: 4.5, bought: false },
      { id: "soup", day: "Wed", name: "Tomato soup & bun", price: 4.0, bought: false },
      { id: "bowl", day: "Thu", name: "Rice bowl", price: 5.0, bought: false },
      { id: "pizza", day: "Fri", name: "Cheese pizza", price: 4.5, bought: false },
    ],
    activities: [
      {
        id: "erosion",
        title: "Erosion station",
        when: "Today · Science",
        body: "Maya’s group tested water vs. gravel vs. soil. Photo of her labeled tray is in the classroom feed.",
      },
      {
        id: "fractions",
        title: "Fraction pizza",
        when: "Yesterday · Math",
        body: "Class split a paper pizza into eighths. Maya explained 3/8 to the table.",
      },
    ],
    threads: [
      {
        id: "ellison",
        with: "Ms. Ellison",
        role: "Homeroom · Grade 4",
        preview: "Maya can stay for choir — I’ll send the late bus note.",
        messages: [
          { from: "them", lang: "en", text: "Maya had a strong share in science today. She asked if choir runs late on Tuesday." },
          { from: "me", lang: "es", text: "Sí, puede quedarse. Anotaré la salida tarde." },
          { from: "them", lang: "en", text: "Maya can stay for choir — I’ll send the late bus note." },
        ],
      },
    ],
  },
  {
    id: "noah",
    name: "Noah Bowser",
    short: "Noah",
    grade: "Kindergarten",
    band: "Primary",
    teacher: "Mr. Patel",
    room: "Room K2",
    bus: "Bus 844 AM · Bus 848 PM · Oak & 3rd",
    initials: "NB",
    mealBalance: 12.0,
    attendance: [
      { day: "Mon 13", status: "Present", note: "" },
      { day: "Tue 14", status: "Present", note: "" },
      { day: "Wed 15", status: "Present", note: "" },
      { day: "Thu 16", status: "Present", note: "" },
      { day: "Fri 17", status: "Upcoming", note: "" },
    ],
    report: [
      { subject: "Literacy", mark: "Meeting", comment: "Loves morning message. Still mixing b and d." },
      { subject: "Math", mark: "Exceeding", comment: "Counts past 20 with the bead string." },
      { subject: "Play", mark: "Exceeding", comment: "Builds with anyone. Kind to new friends." },
      { subject: "PE", mark: "Meeting", comment: "Line-up is getting smoother." },
    ],
    meals: [
      { id: "harvest", day: "Mon", name: "Harvest pasta", price: 4.5, bought: true },
      { id: "taco", day: "Tue", name: "Bean taco Tuesday", price: 4.5, bought: true },
      { id: "soup", day: "Wed", name: "Tomato soup & bun", price: 4.0, bought: false },
      { id: "bowl", day: "Thu", name: "Rice bowl", price: 5.0, bought: false },
      { id: "pizza", day: "Fri", name: "Cheese pizza", price: 4.5, bought: false },
    ],
    activities: [
      {
        id: "blocks",
        title: "Block city",
        when: "Today · Choice time",
        body: "Noah’s group built a bridge that actually stood. Photo is in the K2 feed.",
      },
      {
        id: "story",
        title: "Story rug",
        when: "Yesterday · Literacy",
        body: "He asked for the pumpkin book twice and whispered the last line.",
      },
    ],
    threads: [
      {
        id: "patel",
        with: "Mr. Patel",
        role: "Kindergarten · Room K2",
        preview: "Extra socks in the cubby helped today.",
        messages: [
          { from: "them", lang: "en", text: "Noah had a strong share at morning meeting. Extra socks in the cubby helped today." },
          { from: "me", lang: "fr", text: "Merci. J’en mettrai une autre paire." },
        ],
      },
    ],
  },
  {
    id: "samira",
    name: "Samira Bowser",
    short: "Samira",
    grade: "Grade 8",
    band: "Middle school",
    teacher: "Coach Rivera",
    room: "Room 28",
    bus: "Walks · dismisses 3:10",
    initials: "SB",
    mealBalance: 6.5,
    attendance: [
      { day: "Mon 13", status: "Present", note: "" },
      { day: "Tue 14", status: "Present", note: "" },
      { day: "Wed 15", status: "Left early", note: "Volleyball away game" },
      { day: "Thu 16", status: "Present", note: "" },
      { day: "Fri 17", status: "Upcoming", note: "" },
    ],
    report: [
      { subject: "English", mark: "Exceeding", comment: "Essay voice is sharp. Cite sources in the body, not the footnote." },
      { subject: "Algebra", mark: "Meeting", comment: "Systems of equations clicked after Thursday’s clinic." },
      { subject: "Science", mark: "Exceeding", comment: "Led the lab group without taking over." },
      { subject: "French", mark: "Meeting", comment: "Speaking is ahead of writing." },
      { subject: "PE / Athletics", mark: "Exceeding", comment: "Captain energy. Keep the sideline comments kind." },
    ],
    meals: [
      { id: "harvest", day: "Mon", name: "Harvest pasta", price: 4.5, bought: false },
      { id: "taco", day: "Tue", name: "Bean taco Tuesday", price: 4.5, bought: false },
      { id: "soup", day: "Wed", name: "Tomato soup & bun", price: 4.0, bought: true },
      { id: "bowl", day: "Thu", name: "Rice bowl", price: 5.0, bought: true },
      { id: "pizza", day: "Fri", name: "Cheese pizza", price: 4.5, bought: false },
    ],
    activities: [
      {
        id: "algebra",
        title: "Systems clinic",
        when: "Today · Math",
        body: "Samira explained substitution to two classmates. Quiz is Friday.",
      },
      {
        id: "vball",
        title: "Away game",
        when: "Wednesday · Athletics",
        body: "Early dismissal 1:30. Bus back by 6:15. She played all four sets.",
      },
    ],
    threads: [
      {
        id: "rivera",
        with: "Coach Rivera",
        role: "Homeroom · Grade 8",
        preview: "Quiz Friday. No extra practice needed.",
        messages: [
          { from: "them", lang: "en", text: "Samira is ready for Friday’s algebra quiz. No extra practice needed unless she wants it." },
          { from: "me", lang: "fr", text: "Parfait. On garde le soir libre." },
        ],
      },
    ],
  },
];

const ATTENDANCE_DAYS = ["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17"];

const SEED_ROSTER = [
  { id: "maya", name: "Maya Bowser", grade: "Grade 4", room: "Room 12", teacher: "Ms. Ellison", externalId: "S-1001" },
  { id: "noah", name: "Noah Bowser", grade: "Kindergarten", room: "Room K2", teacher: "Mr. Patel", externalId: "S-1002" },
  { id: "samira", name: "Samira Bowser", grade: "Grade 8", room: "Room 28", teacher: "Coach Rivera", externalId: "S-1003" },
  { id: "leo", name: "Leo Park", grade: "Grade 4", room: "Room 12", teacher: "Ms. Ellison", externalId: "S-1004" },
  { id: "amira", name: "Amira Chen", grade: "Grade 4", room: "Room 12", teacher: "Ms. Ellison", externalId: "S-1005" },
  { id: "priya", name: "Priya Nair", grade: "Grade 4", room: "Room 12", teacher: "Ms. Ellison", externalId: "S-1006" },
  { id: "jonas", name: "Jonas Feldt", grade: "Grade 4", room: "Room 12", teacher: "Ms. Ellison", externalId: "S-1007" },
  { id: "elias", name: "Elias Okonkwo", grade: "Kindergarten", room: "Room K2", teacher: "Mr. Patel", externalId: "S-1008" },
  { id: "hana", name: "Hana Sato", grade: "Kindergarten", room: "Room K2", teacher: "Mr. Patel", externalId: "S-1009" },
  { id: "sofia", name: "Sofia Alvarez", grade: "Grade 2", room: "Room 8", teacher: "Ms. Grant", externalId: "S-1010" },
  { id: "ben", name: "Ben Walsh", grade: "Grade 2", room: "Room 8", teacher: "Ms. Grant", externalId: "S-1011" },
  { id: "omar", name: "Omar Haddad", grade: "Grade 6", room: "Room 21", teacher: "Mr. Singh", externalId: "S-1012" },
  { id: "rue", name: "Rue Thompson", grade: "Grade 6", room: "Room 21", teacher: "Mr. Singh", externalId: "S-1013" },
  { id: "lina", name: "Lina Berg", grade: "Grade 8", room: "Room 28", teacher: "Coach Rivera", externalId: "S-1014" },
  { id: "kai", name: "Kai Nguyen", grade: "Grade 8", room: "Room 28", teacher: "Coach Rivera", externalId: "S-1015" },
];

/** Live school roster snapshot — mutated by the Setup CSV wizard (localStorage). */
let roster = SEED_ROSTER.map((s) => ({ ...s }));

const SETUP_KEY = "harborSetup";
const ROSTER_STORE_KEY = "harborRosterStore";
const INVITES_KEY = "harborInvites";

const CSV_TEMPLATES = {
  students: {
    label: "Students",
    filename: "harbor-students-template.csv",
    headers: ["external_id", "first_name", "last_name", "grade", "room"],
    sample: [
      ["S-1001", "Maya", "Bowser", "Grade 4", "Room 12"],
      ["S-1002", "Noah", "Bowser", "Kindergarten", "Room K2"],
      ["S-1099", "Avery", "Nguyen", "Grade 3", "Room 10"],
    ],
  },
  classes: {
    label: "Classes / rooms",
    filename: "harbor-classes-template.csv",
    headers: ["room_id", "label", "grade", "teacher_external_id"],
    sample: [
      ["R12", "Room 12", "Grade 4", "T-2001"],
      ["RK2", "Room K2", "Kindergarten", "T-2002"],
    ],
  },
  staff: {
    label: "Staff",
    filename: "harbor-staff-template.csv",
    headers: ["external_id", "first_name", "last_name", "email", "role"],
    sample: [
      ["T-2001", "Alicia", "Ellison", "a.ellison@cedarhill.example", "teacher"],
      ["A-100", "Chris", "Okonkwo", "c.okonkwo@cedarhill.example", "admin"],
    ],
  },
  guardians: {
    label: "Parents / guardians",
    filename: "harbor-guardians-template.csv",
    headers: ["guardian_external_id", "first_name", "last_name", "email"],
    sample: [
      ["G-3001", "Jordan", "Bowser", "jordan.bowser@example.com"],
      ["G-3002", "Sam", "Park", "sam.park@example.com"],
    ],
  },
  relationships: {
    label: "Relationships",
    filename: "harbor-relationships-template.csv",
    headers: ["student_external_id", "guardian_external_id", "relationship"],
    sample: [
      ["S-1001", "G-3001", "parent"],
      ["S-1002", "G-3001", "parent"],
      ["S-1003", "G-3001", "parent"],
      ["S-1004", "G-3002", "parent"],
    ],
  },
};

function defaultSetupFlags() {
  return {
    profileDone: false,
    themeLinked: false,
    tilesLinked: false,
    bankingDeferred: true,
    rosterMode: null,
    rosterImported: false,
    staffInvited: false,
    parentsInvited: false,
    schoolName: "Cedar Hill K–8",
    timezone: "America/Toronto",
    language: "en",
  };
}

function defaultRosterStore() {
  return {
    students: SEED_ROSTER.map((s) => ({
      external_id: s.externalId,
      first_name: s.name.split(" ")[0],
      last_name: s.name.split(" ").slice(1).join(" "),
      grade: s.grade,
      room: s.room,
      teacher: s.teacher,
      id: s.id,
    })),
    classes: [
      { room_id: "R12", label: "Room 12", grade: "Grade 4", teacher_external_id: "T-2001" },
      { room_id: "RK2", label: "Room K2", grade: "Kindergarten", teacher_external_id: "T-2002" },
      { room_id: "R8", label: "Room 8", grade: "Grade 2", teacher_external_id: "T-2003" },
      { room_id: "R21", label: "Room 21", grade: "Grade 6", teacher_external_id: "T-2004" },
      { room_id: "R28", label: "Room 28", grade: "Grade 8", teacher_external_id: "T-2005" },
    ],
    staff: [
      { external_id: "T-2001", first_name: "Alicia", last_name: "Ellison", email: "a.ellison@cedarhill.example", role: "teacher", room_id: "R12" },
      { external_id: "T-2002", first_name: "Raj", last_name: "Patel", email: "r.patel@cedarhill.example", role: "teacher", room_id: "RK2" },
      { external_id: "A-100", first_name: "Chris", last_name: "Okonkwo", email: "c.okonkwo@cedarhill.example", role: "admin" },
    ],
    guardians: [
      { guardian_external_id: "G-3001", first_name: "Jordan", last_name: "Bowser", email: "jordan.bowser@example.com" },
      { guardian_external_id: "G-3002", first_name: "Sam", last_name: "Park", email: "sam.park@example.com" },
      { guardian_external_id: "G-3003", first_name: "Priya", last_name: "Nair", email: "priya.nair.parent@example.com" },
    ],
    relationships: [
      { student_external_id: "S-1001", guardian_external_id: "G-3001", relationship: "parent" },
      { student_external_id: "S-1002", guardian_external_id: "G-3001", relationship: "parent" },
      { student_external_id: "S-1003", guardian_external_id: "G-3001", relationship: "parent" },
      { student_external_id: "S-1004", guardian_external_id: "G-3002", relationship: "parent" },
      { student_external_id: "S-1006", guardian_external_id: "G-3003", relationship: "parent" },
    ],
  };
}

function defaultInvites() {
  return [
    {
      id: "inv-staff-1",
      kind: "staff",
      name: "Alicia Ellison",
      email: "a.ellison@cedarhill.example",
      role: "teacher",
      status: "claimed",
      students: [],
      sentAt: "Mon 9:12",
    },
    {
      id: "inv-parent-1",
      kind: "parent",
      name: "Jordan Bowser",
      email: "jordan.bowser@example.com",
      role: "parent",
      status: "pending",
      students: ["Maya", "Noah", "Samira"],
      studentIds: ["maya", "noah", "samira"],
      sentAt: "—",
      claimToken: "demo-jordan",
    },
    {
      id: "inv-parent-2",
      kind: "parent",
      name: "Sam Park",
      email: "sam.park@example.com",
      role: "parent",
      status: "pending",
      students: ["Leo"],
      studentIds: ["leo"],
      sentAt: "—",
      claimToken: "demo-sam",
    },
    {
      id: "inv-parent-3",
      kind: "parent",
      name: "Priya Nair",
      email: "priya.nair.parent@example.com",
      role: "parent",
      status: "claimed",
      students: ["Priya"],
      studentIds: ["priya"],
      sentAt: "Tue 14:05",
      claimedAt: "Tue 16:40",
    },
  ];
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback();
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : fallback();
  } catch {
    return fallback();
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadSetupFlags() {
  return { ...defaultSetupFlags(), ...loadJson(SETUP_KEY, defaultSetupFlags) };
}

function saveSetupFlags(flags) {
  saveJson(SETUP_KEY, flags);
}

function loadRosterStore() {
  return loadJson(ROSTER_STORE_KEY, defaultRosterStore);
}

function saveRosterStore(store) {
  saveJson(ROSTER_STORE_KEY, store);
}

function loadInvites() {
  const list = loadJson(INVITES_KEY, defaultInvites);
  return Array.isArray(list) ? list : defaultInvites();
}

function saveInvites(list) {
  saveJson(INVITES_KEY, list);
}

function hydrateRosterFromStore() {
  const store = loadRosterStore();
  const flags = loadSetupFlags();
  if (!flags.rosterImported || !store.students?.length) {
    roster.splice(0, roster.length, ...SEED_ROSTER.map((s) => ({ ...s })));
    return;
  }
  const mapped = store.students.map((row, i) => {
    const external = row.external_id || row.id || `imp-${i}`;
    const first = row.first_name || "";
    const last = row.last_name || "";
    const name = [first, last].filter(Boolean).join(" ") || external;
    const seed = SEED_ROSTER.find((s) => s.externalId === external || s.id === row.id);
    const id =
      seed?.id ||
      String(name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") ||
      `stu-${i}`;
    return {
      id,
      name,
      grade: row.grade || "Grade ?",
      room: row.room || "Room ?",
      teacher: row.teacher || row.homeroom_teacher_id || "—",
      externalId: external,
    };
  });
  roster.splice(0, roster.length, ...mapped);
}

hydrateRosterFromStore();

const STORE_SIZES = ["YS", "YM", "YL", "AS", "AM", "AL", "AXL"];
const STORE_SIZE_LABEL = {
  YS: "Youth S",
  YM: "Youth M",
  YL: "Youth L",
  AS: "Adult S",
  AM: "Adult M",
  AL: "Adult L",
  AXL: "Adult XL",
};
const STORE_FILTERS = [
  ["all", "All"],
  ["shirt", "T-shirts"],
  ["sweater", "Sweaters"],
  ["hoodie", "Hoodies"],
  ["ipad", "iPads"],
];

function defaultStoreCatalog() {
  return [
    {
      id: "tee-navy",
      kind: "shirt",
      name: "Spirit tee",
      color: "Navy",
      price: 18,
      listed: true,
      blurb: "Soft cotton. Cedar Hill wordmark on the chest. Pickup at the office window.",
      swatch: "#1e3a5f",
      ink: "#e8eef6",
      stock: { YS: 6, YM: 12, YL: 9, AS: 7, AM: 14, AL: 8, AXL: 3 },
    },
    {
      id: "tee-white",
      kind: "shirt",
      name: "Spirit tee",
      color: "White",
      price: 18,
      listed: true,
      blurb: "Same cut as the navy tee. Holds up in the wash. Pickup at the office window.",
      swatch: "#eef2f7",
      ink: "#152033",
      stock: { YS: 4, YM: 10, YL: 8, AS: 5, AM: 11, AL: 6, AXL: 2 },
    },
    {
      id: "crew",
      kind: "sweater",
      name: "Crewneck",
      color: "Heather gray",
      price: 32,
      listed: true,
      blurb: "Midweight fleece. Small hill mark on the left chest.",
      swatch: "#c5c9d1",
      ink: "#152033",
      stock: { YS: 2, YM: 5, YL: 4, AS: 3, AM: 8, AL: 5, AXL: 1 },
    },
    {
      id: "hoodie",
      kind: "hoodie",
      name: "Harbor hoodie",
      color: "Forest",
      price: 42,
      listed: true,
      blurb: "Kangaroo pocket. School name on the back. The one students actually wear.",
      swatch: "#2c4a3e",
      ink: "#e8eef6",
      stock: { YS: 1, YM: 4, YL: 3, AS: 2, AM: 7, AL: 4, AXL: 0 },
    },
    {
      id: "ipad-8",
      kind: "ipad",
      name: "iPad (8th gen)",
      color: "Space gray",
      price: 89,
      listed: true,
      qty: 4,
      condition: "Good",
      spec: "32 GB · Wi-Fi · classroom wipe, ready for a new Apple ID",
      blurb: "Retired Room 12 tablets. Sold as-is. Charging brick included. Pickup in the office.",
    },
    {
      id: "ipad-7",
      kind: "ipad",
      name: "iPad (7th gen)",
      color: "Silver",
      price: 69,
      listed: true,
      qty: 2,
      condition: "Fair",
      spec: "128 GB · Wi-Fi · light scuffs on the back, screen is clean",
      blurb: "Pulled from the cart when the school bought newer sets. Sold as-is.",
    },
    {
      id: "ipad-air3",
      kind: "ipad",
      name: "iPad Air (3rd gen)",
      color: "Space gray",
      price: 129,
      listed: true,
      qty: 1,
      condition: "Good",
      spec: "64 GB · Wi-Fi · includes brick and a basic case",
      blurb: "One left from the office loaner shelf. Sold as-is.",
    },
  ];
}

function rosterStudent(id) {
  return roster.find((s) => s.id === id);
}

const ATTEND_START = "2026-09-08";
const ATTEND_END = "2026-10-17";
const ATTEND_HOLIDAYS = new Set(["2026-10-12"]);
const WEEK_DAY_ISO = {
  "Mon 13": "2026-10-13",
  "Tue 14": "2026-10-14",
  "Wed 15": "2026-10-15",
  "Thu 16": "2026-10-16",
  "Fri 17": "2026-10-17",
};

function attendHash(id, iso) {
  let h = 2166136261;
  const s = `${id}:${iso}`;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}

function attendSchoolDays(from, to) {
  const days = [];
  const end = parseIso(to);
  for (let dt = parseIso(from); dt <= end; dt.setDate(dt.getDate() + 1)) {
    const iso = isoDay(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const dow = dt.getDay();
    if (dow < 1 || dow > 5 || ATTEND_HOLIDAYS.has(iso)) continue;
    days.push({ iso, dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dow] });
  }
  return days;
}

function mondayIndex(iso) {
  const start = parseIso(mondayIso(ATTEND_START));
  const cur = parseIso(mondayIso(iso));
  return Math.round((cur - start) / 604800000);
}

function seedAttendanceRow(id, day) {
  if (day.iso > "2026-10-16") {
    if (id === "maya" && day.iso === "2026-10-17") {
      return { iso: day.iso, dow: day.dow, status: "Absent", note: "Parent: dentist Friday" };
    }
    if (id === "amira" && day.iso === "2026-10-17") {
      return { iso: day.iso, dow: day.dow, status: "Absent", note: "Parent: family day" };
    }
    if (id === "leo" && day.iso === "2026-10-17") {
      return { iso: day.iso, dow: day.dow, status: "Absent", note: "Parent: family travel Friday" };
    }
    return { iso: day.iso, dow: day.dow, status: "Upcoming", note: "" };
  }
  const week = mondayIndex(day.iso);
  if (id === "priya" && day.dow === "Mon" && week % 2 === 1) {
    return { iso: day.iso, dow: day.dow, status: "Absent", note: "Parent: absent Monday" };
  }
  if (id === "jonas" && day.dow === "Tue") {
    return { iso: day.iso, dow: day.dow, status: "Late", note: "Arrived 8:24" };
  }
  if (id === "leo" && day.dow === "Fri" && week % 2 === 0) {
    return { iso: day.iso, dow: day.dow, status: "Absent", note: "Family travel" };
  }
  if (id === "maya" && day.iso === "2026-10-15") {
    return { iso: day.iso, dow: day.dow, status: "Late", note: "Arrived 8:21 · dentist" };
  }
  if (id === "samira" && day.iso === "2026-10-15") {
    return { iso: day.iso, dow: day.dow, status: "Left early", note: "Volleyball away game" };
  }
  if (id === "priya" && day.iso === "2026-10-16") {
    return { iso: day.iso, dow: day.dow, status: "Absent", note: "Parent: absent Thu" };
  }
  const r = attendHash(id, day.iso);
  const quiet = id === "maya" || id === "noah" || id === "elias";
  if (r < (quiet ? 0.015 : 0.045)) return { iso: day.iso, dow: day.dow, status: "Absent", note: "Illness" };
  if (r < (quiet ? 0.03 : 0.07)) return { iso: day.iso, dow: day.dow, status: "Late", note: "Arrived late" };
  if (r < (quiet ? 0.04 : 0.085)) return { iso: day.iso, dow: day.dow, status: "Left early", note: "Appointment" };
  return { iso: day.iso, dow: day.dow, status: "Present", note: "" };
}

function buildAttendanceLog() {
  const days = attendSchoolDays(ATTEND_START, ATTEND_END);
  const log = {};
  roster.forEach((s) => {
    log[s.id] = days.map((day) => seedAttendanceRow(s.id, day));
  });
  return log;
}

function upsertAttendance(studentId, iso, status, note) {
  const rows = state.attendanceByStudent[studentId];
  if (rows) {
    const row = rows.find((r) => r.iso === iso);
    if (row) {
      row.status = status;
      row.note = note || "";
    } else {
      const meta = lunchDateMeta(iso);
      rows.push({ iso, dow: meta.dow, status, note: note || "" });
      rows.sort((a, b) => a.iso.localeCompare(b.iso));
    }
  }
  const kid = students.find((s) => s.id === studentId);
  const label = Object.keys(WEEK_DAY_ISO).find((k) => WEEK_DAY_ISO[k] === iso);
  if (kid && label) {
    const weekRow = kid.attendance.find((d) => d.day === label);
    if (weekRow) {
      weekRow.status = status;
      weekRow.note = note || "";
    }
  }
}

function trendHref() {
  return "#/admin/attendance/trends";
}

function attendBaseHref() {
  if (state.role === "teacher") return "#/teach/attendance";
  if (state.role === "admin") return "#/admin/attendance";
  return "#/attendance";
}

function trendRoster() {
  let list = roster.slice();
  const { grade, room, student } = state.attTrend;
  if (grade && grade !== "all") list = list.filter((s) => s.grade === grade);
  if (room && room !== "all") list = list.filter((s) => s.room === room);
  if (student && student !== "all") list = list.filter((s) => s.id === student);
  return list;
}

function studentTrendRows(id) {
  const from = state.attTrend.from || ATTEND_START;
  const to = state.attTrend.to || "2026-10-16";
  return (state.attendanceByStudent[id] || []).filter((row) => row.iso >= from && row.iso <= to && row.status !== "Upcoming");
}

function detectAttendFlags(s, rows) {
  const flags = [];
  const name = s.name.split(" ")[0];
  ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((dow) => {
    const of = rows.filter((r) => r.dow === dow);
    if (of.length < 3) return;
    ["Absent", "Late", "Left early"].forEach((st) => {
      const hits = of.filter((r) => r.status === st);
      if (hits.length >= 2 && hits.length / of.length >= 0.5) {
        const word = st === "Left early" ? "leaving early" : st.toLowerCase();
        const days = { Mon: "Mondays", Tue: "Tuesdays", Wed: "Wednesdays", Thu: "Thursdays", Fri: "Fridays" };
        flags.push({
          id: `${s.id}-${dow}-${st}`,
          tone: st === "Absent" ? "risk" : "amber",
          text: `${name} is ${word} most ${days[dow]} · ${hits.length} of ${of.length}`,
        });
      }
    });
  });
  const mondays = rows.filter((r) => r.dow === "Mon").sort((a, b) => a.iso.localeCompare(b.iso));
  if (mondays.length >= 4) {
    const abs = mondays.map((m) => m.status === "Absent");
    const odd = abs.filter((a, i) => a === (i % 2 === 1)).length;
    const even = abs.filter((a, i) => a === (i % 2 === 0)).length;
    const absCount = abs.filter(Boolean).length;
    if (absCount >= 2 && (odd >= mondays.length - 1 || even >= mondays.length - 1)) {
      flags.push({ id: `${s.id}-alt-mon`, tone: "risk", text: `${name} is absent every other Monday` });
    }
  }
  let streak = 0;
  let max = 0;
  rows
    .slice()
    .sort((a, b) => a.iso.localeCompare(b.iso))
    .forEach((r) => {
      if (r.status === "Absent") {
        streak += 1;
        if (streak > max) max = streak;
      } else streak = 0;
    });
  if (max >= 3) flags.push({ id: `${s.id}-streak`, tone: "risk", text: `${name} had ${max} absences in a row` });
  const weeks = {};
  rows.forEach((r) => {
    const w = mondayIso(r.iso);
    if (!weeks[w]) weeks[w] = { p: 0, n: 0 };
    weeks[w].n += 1;
    if (r.status === "Present") weeks[w].p += 1;
  });
  const keys = Object.keys(weeks).sort();
  if (keys.length >= 4) {
    const early = keys.slice(0, 2);
    const latew = keys.slice(-2);
    const rate = (ks) => ks.reduce((sum, k) => sum + weeks[k].p, 0) / Math.max(1, ks.reduce((sum, k) => sum + weeks[k].n, 0));
    if (rate(early) - rate(latew) >= 0.2 && rate(latew) < 0.85) {
      flags.push({ id: `${s.id}-drop`, tone: "amber", text: `${name}’s attendance dropped in the last two weeks` });
    }
  }
  return flags;
}

function summarizeStudentAttend(s) {
  const rows = studentTrendRows(s.id);
  const count = (st) => rows.filter((r) => r.status === st).length;
  const present = count("Present");
  const absent = count("Absent");
  const late = count("Late");
  const early = count("Left early");
  const n = rows.length;
  return {
    student: s,
    rows,
    present,
    absent,
    late,
    early,
    n,
    rate: n ? Math.round((present / n) * 100) : 0,
    flags: detectAttendFlags(s, rows),
  };
}

function trendSummaries() {
  return trendRoster()
    .map(summarizeStudentAttend)
    .sort((a, b) => b.flags.length - a.flags.length || a.rate - b.rate || a.student.name.localeCompare(b.student.name));
}

function schoolAttendMix(summaries) {
  const mix = { Present: 0, Late: 0, Absent: 0, "Left early": 0 };
  summaries.forEach((row) => {
    mix.Present += row.present;
    mix.Late += row.late;
    mix.Absent += row.absent;
    mix["Left early"] += row.early;
  });
  const total = mix.Present + mix.Late + mix.Absent + mix["Left early"];
  return { mix, total, rate: total ? Math.round((mix.Present / total) * 100) : 0 };
}

function weeklyAttendSeries(summaries) {
  const weeks = {};
  summaries.forEach((row) => {
    row.rows.forEach((r) => {
      const w = mondayIso(r.iso);
      if (!weeks[w]) weeks[w] = { p: 0, n: 0 };
      weeks[w].n += 1;
      if (r.status === "Present") weeks[w].p += 1;
    });
  });
  return Object.keys(weeks)
    .sort()
    .map((iso) => {
      const meta = lunchDateMeta(iso);
      const n = weeks[iso].n;
      return { iso, label: `${meta.month.slice(0, 3)} ${meta.day}`, rate: n ? Math.round((weeks[iso].p / n) * 100) : 0 };
    });
}

function weekdayAbsentSeries(summaries) {
  const order = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const counts = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0 };
  summaries.forEach((row) => {
    row.rows.forEach((r) => {
      if (r.status === "Absent" && counts[r.dow] !== undefined) counts[r.dow] += 1;
    });
  });
  const max = Math.max(1, ...order.map((d) => counts[d]));
  return order.map((dow) => ({ dow, count: counts[dow], pct: Math.round((counts[dow] / max) * 100) }));
}

function csvCell(value) {
  const s = String(value ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function exportAttendanceCsv() {
  const summaries = trendSummaries();
  const lines = [["Student", "Grade", "Room", "Date", "Weekday", "Status", "Note"].map(csvCell).join(",")];
  summaries.forEach((row) => {
    row.rows.forEach((r) => {
      lines.push(
        [row.student.name, row.student.grade, row.student.room, r.iso, r.dow, r.status, r.note].map(csvCell).join(",")
      );
    });
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `cedar-hill-attendance-${state.attTrend.from}-to-${state.attTrend.to}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  state.notice = tx("Attendance CSV downloaded.");
}

function donutStyle(mix, total) {
  if (!total) return "conic-gradient(var(--paper-2) 0 360deg)";
  const parts = [
    ["#1e3a5f", mix.Present],
    ["#a67c3d", mix.Late],
    ["#8f2d3a", mix.Absent],
    ["#5b6b8a", mix["Left early"]],
  ];
  let start = 0;
  const stops = parts.map(([color, n]) => {
    const end = start + (n / total) * 360;
    const slice = `${color} ${start}deg ${end}deg`;
    start = end;
    return slice;
  });
  return `conic-gradient(${stops.join(", ")})`;
}

const DISMISS_MODES = [
  { id: "bus", title: "Bus", lane: "Bus loop" },
  { id: "carpool", title: "Carpool", lane: "Carpool line" },
  { id: "walk", title: "Walker", lane: "Walker door" },
  { id: "care", title: "After-school", lane: "Kids Club" },
  { id: "early", title: "Early pickup", lane: "Office" },
];

const USUAL_DISMISS = {
  maya: { mode: "bus", detail: "Bus 844 / 848" },
  noah: { mode: "bus", detail: "Bus 844 / 848" },
  samira: { mode: "walk", detail: "Walker door · 3:10" },
  leo: { mode: "carpool", detail: "Loop A" },
  amira: { mode: "bus", detail: "Bus 4" },
  priya: { mode: "care", detail: "Kids Club until 5:15" },
  jonas: { mode: "bus", detail: "Route 7" },
  elias: { mode: "bus", detail: "Route 7" },
  hana: { mode: "carpool", detail: "Loop B" },
  sofia: { mode: "care", detail: "Kids Club until 4:30" },
  ben: { mode: "bus", detail: "Bus 4" },
  omar: { mode: "bus", detail: "Route 12" },
  rue: { mode: "carpool", detail: "Loop A" },
  lina: { mode: "walk", detail: "Walker door · 3:10" },
  kai: { mode: "bus", detail: "Route 12" },
};

// Mock district bus feed shaped like the vendor transportation portal (routes + stops + map).
const BUS_HOME = [45.88235, -64.5519];
const BUS_SCHOOL = [45.9011, -64.5684];
const BUS_PATH_AM = [
  BUS_HOME,
  [45.8852, -64.5551],
  [45.8896, -64.5598],
  [45.8948, -64.5642],
  BUS_SCHOOL,
];
const BUS_PATH_PM = [...BUS_PATH_AM].reverse();

const BUS_MAYA_NOAH = {
  eligibility: "Bussed",
  metAtBus: false,
  school: "Cedar Hill K–8",
  toSchool: {
    label: "To school",
    route: "844",
    operator: "District Transport",
    pickup: { time: "7:42 AM", stop: "Oak & 3rd", kind: "AM pickup" },
    dropoff: { time: "7:58 AM", stop: "Cedar Hill loop", kind: "AM dropoff" },
    path: BUS_PATH_AM,
  },
  fromSchool: {
    label: "From school",
    route: "848",
    operator: "District Transport",
    pickup: { time: "3:20 PM", stop: "Cedar Hill loop", kind: "PM pickup" },
    dropoff: { time: "3:38 PM", stop: "Oak & 3rd", kind: "PM dropoff" },
    path: BUS_PATH_PM,
  },
};

const BUS_PLANS = {
  maya: BUS_MAYA_NOAH,
  noah: BUS_MAYA_NOAH,
};

let busLiveTimer = null;
let busMap = null;
let busLiveMarker = null;
let busLiveProgress = 0.38;
let busLiveLeg = "toSchool";
let leafletReady = null;
let busMountToken = 0;

function dismissMode(id) {
  return DISMISS_MODES.find((m) => m.id === id) || DISMISS_MODES[0];
}

function usualDismiss(id) {
  return USUAL_DISMISS[id] || { mode: "bus", detail: "Route 7" };
}

function dismissNoteFor(id) {
  return (state.dismissNotes || []).find((note) => note.studentId === id);
}

function todayDismiss(id) {
  const usual = usualDismiss(id);
  const note = dismissNoteFor(id);
  const status = (state.dismissStatus || {})[id] || note?.status || "waiting";
  if (!note) {
    return { ...usual, usual, change: false, note: "", from: "", at: "", status };
  }
  return {
    mode: note.mode,
    detail: note.detail,
    usual,
    change: note.mode !== usual.mode || note.detail !== usual.detail,
    note: note.note || "",
    from: note.from || "parent",
    at: note.at || "",
    status,
  };
}

function dismissChangedCount(room) {
  return roster.filter((s) => (!room || s.room === room) && todayDismiss(s.id).change && todayDismiss(s.id).status !== "released").length;
}

function rosterGrades() {
  const order = ["Kindergarten", "Grade 2", "Grade 4", "Grade 6", "Grade 8"];
  return [...new Set(roster.map((s) => s.grade))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
}

function rosterRooms() {
  return [...new Set(roster.map((s) => s.room))].sort((a, b) => a.localeCompare(b));
}

function filteredRoster() {
  if (isParentRole()) return [];
  const q = (state.officeFind.q || "").trim().toLowerCase();
  const grade = state.officeFind.grade;
  const room = state.officeFind.room;
  return roster
    .filter((s) => (grade === "all" || s.grade === grade) && (room === "all" || s.room === room))
    .filter((s) => {
      if (!q) return true;
      return [s.name, s.grade, s.room, s.teacher].join(" ").toLowerCase().includes(q);
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

function child() {
  return students.find((s) => s.id === state.childId) || students[0];
}

function isParentRole() {
  return state.role === "parent";
}

function parentBlockedPath(parts) {
  const head = parts[0] || "";
  return head === "scan" || head === "teach" || head === "admin" || head === "glance";
}

function sendParentHome() {
  if (location.hash && location.hash !== "#" && location.hash !== "#/") {
    history.replaceState(null, "", `${location.pathname}${location.search}#/`);
  }
  return state.edition === "mvp" ? mvpParentHome() : parentHome();
}

function requireStaff() {
  if (!isParentRole()) return true;
  sendParentHome();
  return false;
}

function parentMaySeeRecord(item) {
  if (!item || typeof item !== "object") return false;
  if (item.staffOnly) return false;
  if (item.audience && item.audience !== "parent") return false;
  const who = item.for;
  if (!who || who === "all") return true;
  const id = child().id;
  return Array.isArray(who) ? who.includes(id) : who === id;
}

function kidItems(list) {
  const rows = list || [];
  if (!isParentRole()) return rows;
  return rows.filter(parentMaySeeRecord);
}

function parentThreads() {
  return [...child().threads, state.officeThread];
}

function dreamThreads() {
  return state.role === "parent" ? parentThreads() : state.staffThreads;
}

function kidComms() {
  return state.role === "parent" ? kidItems(state.comms) : state.comms;
}

function commSource(item) {
  return item.source === "teacher" ? "teacher" : "office";
}

function filteredComms() {
  const source = state.inboxFilter || "all";
  const items = kidComms();
  return source === "all" ? items : items.filter((item) => commSource(item) === source);
}

function inboxFilterBar() {
  const on = state.inboxFilter || "all";
  return `
    <div class="event-filters" role="tablist" aria-label="${tx("Inbox")}">
      <button type="button" data-inbox-source="all" class="${on === "all" ? "is-on" : ""}">${tx("All")}</button>
      <button type="button" data-inbox-source="teacher" class="${on === "teacher" ? "is-on" : ""}">${tx("Teacher")}</button>
      <button type="button" data-inbox-source="office" class="${on === "office" ? "is-on" : ""}">${tx("Office")}</button>
    </div>`;
}

function bindInboxFilters() {
  view.querySelectorAll("[data-inbox-source]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.inboxFilter = btn.dataset.inboxSource;
      mvpInbox();
    });
  });
}

function kidSchedule() {
  return state.role === "parent" ? kidItems(state.scheduleItems) : state.scheduleItems;
}

function kidDocs() {
  return state.role === "parent" ? kidItems(state.docs) : state.docs;
}

function kidEvents() {
  return state.role === "parent" ? kidItems(state.schoolEvents) : state.schoolEvents;
}

const EVENT_KINDS = [
  { id: "dance", title: "Dances", singular: "Dance" },
  { id: "sport", title: "Sports", singular: "Sport" },
  { id: "fundraiser", title: "Fundraisers", singular: "Fundraiser" },
];

function eventKindMeta(kind) {
  return EVENT_KINDS.find((k) => k.id === kind) || EVENT_KINDS[0];
}

function eventKindTone(kind) {
  if (kind === "fundraiser") return "risk";
  if (kind === "sport") return "amber";
  return "";
}

function unreadEventsCount() {
  return kidEvents().filter((item) => item.unread).length;
}

function filteredEvents() {
  const kind = state.eventFilter || "all";
  const items = kidEvents();
  return kind === "all" ? items : items.filter((item) => item.kind === kind);
}

const DOC_BUCKETS = [
  { id: "school", title: "School documents" },
  { id: "classroom", title: "Classroom" },
  { id: "fundraiser", title: "Fundraisers" },
];

function docBucket(item) {
  return item.bucket || (item.source === "teacher" ? "classroom" : "school");
}

function bucketTitle(id) {
  return DOC_BUCKETS.find((b) => b.id === id)?.title || "School documents";
}

function docsInBucket(bucketId) {
  return kidDocs().filter((d) => docBucket(d) === bucketId);
}

function docsByBucket() {
  return DOC_BUCKETS.map((bucket) => ({
    ...bucket,
    items: docsInBucket(bucket.id),
  }));
}

function forKid(list, id) {
  return list.filter((item) => {
    const who = item.for;
    if (!who || who === "all") return true;
    return Array.isArray(who) ? who.includes(id) : who === id;
  });
}

function visibleAlerts() {
  return state.alerts.filter((alert) => {
    const audience = alert.audience || "parent";
    if (audience !== state.role) return false;
    if (!isParentRole()) return true;
    return parentMaySeeRecord({ ...alert, audience: "parent" });
  });
}

function unreadAlerts() {
  return visibleAlerts().filter((alert) => alert.unread);
}

function unreadComms() {
  return kidComms().filter((item) => item.unread).length;
}

function unreadDocsCount() {
  return kidDocs().filter((item) => item.unread).length;
}

function childUnread(id) {
  return forKid(
    state.alerts.filter((alert) => (alert.audience || "parent") === "parent"),
    id
  ).filter((alert) => alert.unread).length;
}

function normalizeNavItem(item) {
  if (Array.isArray(item)) {
    const [id, label, href] = item;
    return { id, label, href };
  }
  return item;
}

function currentNavItems() {
  const raw = state.edition === "mvp" ? mvpNavByRole[state.role] : navByRole[state.role];
  return (raw || []).map(normalizeNavItem);
}

function findNavItem(id) {
  for (const item of currentNavItems()) {
    if (item.id === id) return item;
    const child = item.children?.find((entry) => entry.id === id);
    if (child) return child;
  }
  return null;
}

function hubForLeaf(leafId) {
  if (state.edition !== "dream") return null;
  for (const item of currentNavItems()) {
    if (item.children?.some((entry) => entry.id === leafId)) return item;
  }
  return null;
}

function railActiveId(active) {
  const hub = hubForLeaf(active);
  return hub ? hub.id : active;
}

let railOpenHubId = null;
let railUserCollapsedHubId = null;
let railUserForcedOpenId = null;
let lastRailActive = "home";
let railCollapseTimer = 0;

const DREAM_HUB_PATHS = new Set(["life", "transit", "buy", "publish", "duty", "ops", "cal"]);

function collapseRailHub(group) {
  const hubId = group?.dataset?.hub;
  if (!hubId) return;
  railUserCollapsedHubId = hubId;
  railUserForcedOpenId = null;
  railOpenHubId = null;
  const hubLink = group.querySelector(".rail-link.has-kids");
  const sub = group.querySelector(".rail-subnav");
  group.classList.remove("is-open");
  hubLink?.classList.remove("is-expanded");
  hubLink?.setAttribute("aria-expanded", "false");
  group.querySelectorAll(".rail-sublink").forEach((link) => link.setAttribute("tabindex", "-1"));

  const finish = () => {
    if (railUserCollapsedHubId !== hubId) return;
    if (sub) {
      sub.setAttribute("aria-hidden", "true");
      sub.setAttribute("inert", "");
    }
    paintChrome(lastRailActive);
  };

  if (preferReducedMotion() || !sub) {
    finish();
    return;
  }

  window.clearTimeout(railCollapseTimer);
  let done = false;
  const once = (event) => {
    if (event && event.target !== sub) return;
    if (done) return;
    done = true;
    sub.removeEventListener("transitionend", once);
    finish();
  };
  sub.addEventListener("transitionend", once);
  railCollapseTimer = window.setTimeout(once, 380);
}

function leafNavBadge(id) {
  const reminders = unreadAlerts().filter((alert) => alert.section === id || (id === "calendar" && alert.section === "schedule")).length;
  if (id === "alerts") return unreadAlerts().length;
  if (id === "messages" || id === "inbox") return unreadComms();
  if (id === "docs") return unreadDocsCount();
  if (id === "events") return unreadEventsCount();
  if (id === "store") {
    if (state.role === "admin") return waitingStorePickups().length;
    return storeCartCount();
  }
  if (id === "fundraise") {
    const open = state.fundCampaigns?.filter((c) => fundTicketsLeft(c) > 0 && c.unread).length || 0;
    const draftRows = state.fundDraft?.rows?.length || state.fundDraft?.qty || 0;
    return open || (draftRows ? 1 : 0);
  }
  if (id === "lunch") {
    if (state.role === "parent") return cartCount();
    if (state.role === "teacher") {
      return roster.filter((s) => s.room === (state.lunchRoom || "Room K2") && lunchLinesForChild(LUNCH_TODAY, s.id).length).length;
    }
    return 0;
  }
  if (id === "calendar" || id === "schedule") return reminders;
  if (id === "dismiss") {
    if (state.role === "teacher") return dismissChangedCount(state.dismissRoom || "Room 12");
    if (state.role === "admin") return dismissChangedCount();
    return todayDismiss(child().id).change ? 1 : 0;
  }
  if (id === "bus" || id === "class" || id === "attendance") return reminders;
  return 0;
}

function navBadgeCount(id) {
  const item = findNavItem(id);
  if (item?.children?.length) {
    return item.children.reduce((sum, child) => sum + leafNavBadge(child.id), 0);
  }
  return leafNavBadge(id);
}

function crumbsWithHub(_leafId, leafCrumb, extras = []) {
  // Hub landing pages are gone — crumbs go straight to the destination.
  return [boardCrumb(), leafCrumb, ...extras];
}

function badgeMarkup(count) {
  if (!count) return "";
  return `<span class="nav-badge">${count > 9 ? "9+" : count}</span>`;
}

function alertHref(alert) {
  if (state.edition === "mvp") {
    if (alert.section === "class") return "#/";
    return alert.href;
  }
  if (alert.section === "docs") return "#/";
  if (alert.section === "inbox") return "#/messages";
  if (alert.section === "schedule") return "#/calendar";
  if (alert.section === "events") return alert.ref ? `#/events/${alert.ref}` : "#/events";
  if (alert.section === "dismiss") return "#/dismiss";
  return alert.href;
}

function markAlertsFor(ref) {
  if (!ref) return;
  visibleAlerts().forEach((alert) => {
    if (alert.ref === ref) alert.unread = false;
  });
}

function pushAlert(alert) {
  state.alerts.unshift({
    id: "a" + Date.now(),
    unread: true,
    when: "Just now",
    audience: "parent",
    kind: "notice",
    ...alert,
  });
}

const REMINDER_SECTIONS = [
  ["schedule", "Schedule"],
  ["class", "Classroom"],
  ["attendance", "Attendance"],
  ["bus", "Bus"],
  ["dismiss", "Dismissal"],
  ["events", "Events"],
  ["docs", "Documents"],
];

function reminderHref(section) {
  if (section === "schedule") return "#/schedule";
  if (section === "class") return "#/class";
  if (section === "attendance") return "#/attendance";
  if (section === "bus") return "#/bus";
  if (section === "dismiss") return "#/dismiss";
  if (section === "events") return "#/events";
  if (section === "docs") return "#/docs";
  if (section === "fundraise") return "#/fundraise";
  return "#/";
}

function reminderTargets() {
  if (state.role === "teacher") {
    const kids = roster.filter((s) => s.room === "Room 12");
    return {
      defaultValue: "class",
      groups: [
        { label: "Class", options: [["class", "Room 12 · every family"]] },
        { label: "Student", options: kids.map((s) => [s.id, `${s.name} · ${s.grade}`]) },
      ],
    };
  }
  const grades = [...new Set(roster.map((s) => s.grade))];
  const rooms = [...new Set(roster.map((s) => s.room))];
  return {
    defaultValue: "all",
    groups: [
      { label: "School", options: [["all", "All families"]] },
      { label: "Grade", options: grades.map((g) => [`grade:${g}`, g]) },
      { label: "Classroom", options: rooms.map((r) => [`room:${r}`, r]) },
      { label: "Student", options: roster.map((s) => [s.id, `${s.name} · ${s.grade}`]) },
    ],
  };
}

function reminderForFromTarget(value) {
  if (value === "all") return "all";
  if (value === "class") return roster.filter((s) => s.room === "Room 12").map((s) => s.id);
  if (value.startsWith("grade:")) return roster.filter((s) => s.grade === value.slice(6)).map((s) => s.id);
  if (value.startsWith("room:")) return roster.filter((s) => s.room === value.slice(5)).map((s) => s.id);
  return value;
}

function reminderTargetLabel(value) {
  if (value === "all") return "all families";
  if (value === "class") return "Room 12";
  if (value.startsWith("grade:")) return value.slice(6);
  if (value.startsWith("room:")) return value.slice(5);
  return roster.find((s) => s.id === value)?.name || "families";
}

function sendReminder({ title, body, target, section }) {
  const who = reminderForFromTarget(target);
  const source = state.role === "teacher" ? "teacher" : "admin";
  const from = state.role === "teacher" ? "Ms. Ellison" : "Front office";
  const href = reminderHref(section);
  pushAlert({
    kind: "reminder",
    audience: "parent",
    source,
    from,
    for: who,
    section,
    href,
    title,
    body,
  });
  pushAlert({
    kind: "reminder",
    audience: state.role,
    source,
    from,
    section,
    href,
    title,
    body: `Sent to ${reminderTargetLabel(target)}. ${body}`,
  });
}

function reminderComposer() {
  const targets = reminderTargets();
  const isTeacher = state.role === "teacher";
  return `
    <section class="card panel" style="padding-bottom:18px">
      <h2>Send a reminder</h2>
      <p class="lede" style="margin-bottom:12px">${
        isTeacher
          ? "Room 12 families see it tonight on Today and in Notifications. Existing reminders stay on the board."
          : "The office can ping every family, a grade, a room, or one child. Existing reminders stay on the board."
      }</p>
      <form id="reminder-form">
        <div class="field">
          <label for="reminder-to">Send to</label>
          <select id="reminder-to">
            ${targets.groups
              .map(
                (group) => `
              <optgroup label="${group.label}">
                ${group.options
                  .map(
                    ([value, label]) =>
                      `<option value="${value}" ${value === targets.defaultValue ? "selected" : ""}>${label}</option>`
                  )
                  .join("")}
              </optgroup>`
              )
              .join("")}
          </select>
        </div>
        <div class="field">
          <label for="reminder-section">About</label>
          <select id="reminder-section">
            ${REMINDER_SECTIONS.map(([id, label]) => `<option value="${id}">${label}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="reminder-title">Title</label>
          <input id="reminder-title" required placeholder="${isTeacher ? "Library books go back tomorrow" : "Picture day Friday"}" />
        </div>
        <div class="field">
          <label for="reminder-body">What to remember</label>
          <textarea id="reminder-body" rows="3" required placeholder="${
            isTeacher ? "Pack the two books tonight so they are in the backpack before the bus." : "Portraits in the gym at 9:00. Spirit-day green."
          }"></textarea>
        </div>
        <button class="btn" type="submit">Send reminder</button>
      </form>
    </section>`;
}

function bindReminderComposer(done) {
  document.getElementById("reminder-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("reminder-title").value.trim();
    const body = document.getElementById("reminder-body").value.trim();
    if (!title || !body) return;
    sendReminder({
      title,
      body,
      target: document.getElementById("reminder-to").value,
      section: document.getElementById("reminder-section").value,
    });
    state.notice = `Reminder sent to ${reminderTargetLabel(document.getElementById("reminder-to").value)}. Families see it on Today.`;
    done();
  });
}

function ridesBus() {
  return /route|bus\s*\d/i.test(child().bus);
}

function weekByDay() {
  const days = { Mon: [], Tue: [], Wed: [], Thu: [], Fri: [] };
  kidSchedule().forEach((item) => {
    if (days[item.day]) days[item.day].push(`${tx(item.title)} ${item.time}`);
  });
  return days;
}

function weekBoardHtml() {
  return `
    <section class="week">
      ${["Mon", "Tue", "Wed", "Thu", "Fri"]
        .map((day) => {
          const items = kidSchedule().filter((item) => item.day === day);
          const stamp = WEEK_DATES[day];
          const dateLabel = stamp ? stamp.label.replace(/^[^,]+,\s*/, "") : "";
          return `
            <article class="card day">
              <h3>${tx(day)}</h3>
              ${dateLabel ? `<p class="kicker">${dateLabel}</p>` : ""}
              ${
                items.length
                  ? items
                      .map(
                        (item) => `
                <p>
                  <strong>${item.time}</strong>
                  ${tx(item.title)}${item.where ? ` · ${tx(item.where)}` : ""}
                </p>`
                      )
                      .join("")
                  : "<p>—</p>"
              }
            </article>`;
        })
        .join("")}
    </section>`;
}

const SCHOOL_YEAR_MONTHS = [
  { y: 2026, m: 8, name: "September" },
  { y: 2026, m: 9, name: "October" },
  { y: 2026, m: 10, name: "November" },
  { y: 2026, m: 11, name: "December" },
  { y: 2027, m: 0, name: "January" },
  { y: 2027, m: 1, name: "February" },
  { y: 2027, m: 2, name: "March" },
  { y: 2027, m: 3, name: "April" },
  { y: 2027, m: 4, name: "May" },
  { y: 2027, m: 5, name: "June" },
];

const SCHOOL_YEAR_MARKS = {
  "2026-09-07": "closed",
  "2026-09-08": "first",
  "2026-09-25": "students",
  "2026-09-30": "friday",
  "2026-10-06": "friday",
  "2026-10-09": "students",
  "2026-10-12": "closed",
  "2026-10-22": "friday",
  "2026-10-23": "students",
  "2026-11-11": "closed",
  "2026-11-17": "friday",
  "2026-11-20": "students",
  "2026-12-03": "friday",
  "2026-12-04": "students",
  "2026-12-21": "closed",
  "2026-12-22": "closed",
  "2026-12-23": "closed",
  "2026-12-24": "closed",
  "2026-12-25": "closed",
  "2026-12-28": "closed",
  "2026-12-29": "closed",
  "2026-12-30": "closed",
  "2026-12-31": "closed",
  "2027-01-01": "closed",
  "2027-01-26": "friday",
  "2027-01-29": "students",
  "2027-02-01": "secondary",
  "2027-02-10": "friday",
  "2027-02-12": "students",
  "2027-02-15": "closed",
  "2027-03-01": "closed",
  "2027-03-02": "closed",
  "2027-03-03": "closed",
  "2027-03-04": "closed",
  "2027-03-05": "closed",
  "2027-03-19": "students",
  "2027-03-25": "friday",
  "2027-03-26": "closed",
  "2027-03-29": "closed",
  "2027-04-02": "students",
  "2027-04-13": "friday",
  "2027-04-16": "students",
  "2027-05-05": "friday",
  "2027-05-07": "students",
  "2027-05-20": "friday",
  "2027-05-21": "students",
  "2027-05-24": "closed",
  "2027-06-18": "primary",
  "2027-06-25": "last",
};

const YEAR_LEGEND = [
  ["first", "First day of class"],
  ["last", "Last day of class"],
  ["closed", "No class for students or staff"],
  ["students", "Holiday for all students"],
  ["primary", "Holiday for primary only"],
  ["secondary", "Holiday for secondary only"],
  ["friday", "Friday timetable"],
];

const CAL_TODAY = "2026-10-16";
const LUNCH_TODAY = "2026-10-22";
const LUNCH_LAST = "2026-11-06";
const LUNCH_CATS = [
  { id: "main", title: "Main" },
  { id: "sandwich", title: "Sandwich" },
  { id: "salad", title: "Salad" },
  { id: "drink", title: "Drink" },
  { id: "dessert", title: "Dessert" },
];
const LUNCH_SIDES = [
  { id: "grilled-cheese", cat: "sandwich", name: "Grilled cheese", price: 4.5 },
  { id: "ham", cat: "sandwich", name: "Ham sandwich", price: 4.5 },
  { id: "ham-cheese-hot", cat: "sandwich", name: "Ham & cheese, grilled", price: 4.5 },
  { id: "ham-cheese", cat: "sandwich", name: "Ham & cheese", price: 4.5 },
  { id: "caesar", cat: "salad", name: "Caesar salad", price: 6 },
  { id: "protein", cat: "salad", name: "Extra protein", price: 3.25 },
  { id: "milk", cat: "drink", name: "White milk", price: 0.8 },
  { id: "water", cat: "drink", name: "Water 500 ml", price: 2 },
  { id: "dessert-day", cat: "dessert", name: "Dessert of the day", price: 2 },
  { id: "cookie", cat: "dessert", name: "Cookie", price: 1.5 },
  { id: "muffin", cat: "dessert", name: "Muffin", price: 2 },
];
const LUNCH_MAINS = {
  1: [
    { id: "chicken-burger", name: "Chicken burger with potatoes & vegetables (with milk)", price: 4 },
    { id: "veggie-burger", name: "Veggie burger with potatoes & vegetables (with milk)", price: 4 },
  ],
  2: [
    { id: "spaghetti-meat", name: "Spaghetti with meat sauce and bun (with milk)", price: 4 },
    { id: "spaghetti-tomato", name: "Spaghetti with tomato sauce and bun (with milk)", price: 4 },
  ],
  3: [
    { id: "harvest", name: "Harvest pasta", price: 4.5 },
    { id: "soup", name: "Tomato soup & bun", price: 4 },
  ],
  4: [
    { id: "bowl", name: "Rice bowl", price: 5 },
    { id: "taco", name: "Bean taco", price: 4.5 },
  ],
  5: [
    { id: "pizza", name: "Cheese pizza", price: 4.5 },
    { id: "chicken-burger", name: "Chicken burger with potatoes & vegetables (with milk)", price: 4 },
  ],
};
const WEEK_ISO = {
  "2026-10-13": "Mon",
  "2026-10-14": "Tue",
  "2026-10-15": "Wed",
  "2026-10-16": "Thu",
  "2026-10-17": "Fri",
};

function isoDay(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function monthWeekdays(y, m) {
  // School year grid is Mon–Fri only — weekends never have class.
  const firstDow = new Date(y, m, 1).getDay();
  const monBased = firstDow === 0 ? 6 : firstDow - 1;
  const lead = monBased < 5 ? monBased : 0;
  const last = new Date(y, m + 1, 0).getDate();
  const cells = Array(lead).fill(null);
  for (let d = 1; d <= last; d += 1) {
    const dow = new Date(y, m, d).getDay();
    if (dow === 0 || dow === 6) continue;
    cells.push(d);
  }
  while (cells.length % 5) cells.push(null);
  return cells;
}

function currentSchoolMonthIndex() {
  const dt = parseIso(CAL_TODAY);
  const i = SCHOOL_YEAR_MONTHS.findIndex((month) => month.y === dt.getFullYear() && month.m === dt.getMonth());
  return i >= 0 ? i : 1;
}

function eventIso(item) {
  const when = item.when || "";
  const match = when.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})\b/i);
  if (!match) return "";
  const month = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 }[match[1].slice(0, 3).toLowerCase()];
  if (month == null) return "";
  return isoDay(month >= 8 ? 2026 : 2027, month, Number(match[2]));
}

function calDayEvents(iso) {
  return kidEvents().filter((item) => eventIso(item) === iso);
}

function calDaySchedule(iso) {
  const dow = lunchDateMeta(iso).dow;
  if (dow === "Sat" || dow === "Sun") return [];
  return kidSchedule().filter((item) => item.day === dow);
}

function calDayAttend(iso) {
  if (!isParentRole()) return null;
  return (state.attendanceByStudent[child().id] || []).find((row) => row.iso === iso) || null;
}

function calDayHasItems(iso) {
  return Boolean(SCHOOL_YEAR_MARKS[iso] || calDayEvents(iso).length || calDaySchedule(iso).length || calDayAttend(iso));
}

function kidBandKind(kid) {
  const band = (kid?.band || "").toLowerCase();
  if (band === "middle school" || band === "secondary") return "secondary";
  if (band === "primary" || band === "elementary") return "primary";
  return "";
}

function isStudentOffDay(iso, kid) {
  const mark = SCHOOL_YEAR_MARKS[iso];
  if (mark === "closed" || mark === "students") return true;
  if (!kid) return false;
  const kind = kidBandKind(kid);
  return (mark === "primary" && kind === "primary") || (mark === "secondary" && kind === "secondary");
}

function closeCalDay() {
  state.calDay = "";
  document.removeEventListener("keydown", onCalModalKey);
  document.getElementById("cal-modal-host")?.replaceChildren();
}

function calDayModalHtml(iso) {
  const meta = lunchDateMeta(iso);
  const mark = SCHOOL_YEAR_MARKS[iso];
  const legend = YEAR_LEGEND.find((row) => row[0] === mark);
  const weekend = meta.dow === "Sat" || meta.dow === "Sun";
  const events = calDayEvents(iso);
  const holds = calDaySchedule(iso);
  const attend = calDayAttend(iso);
  const empty = !legend && !events.length && !holds.length && !attend && !weekend;
  return `
    <div class="cal-modal-scrim" id="cal-modal" role="presentation">
      <div class="cal-modal" role="dialog" aria-modal="true" aria-labelledby="cal-modal-title">
        <p class="kicker">${iso === CAL_TODAY ? tx("Today") : tx("School year")}</p>
        <h2 id="cal-modal-title">${tx(meta.dow)} · ${tx(meta.month)} ${meta.day}, ${meta.year}</h2>
        ${legend ? `<p class="lede">${tx(legend[1])}</p>` : ""}
        ${weekend && !legend ? `<p class="lede">${tx("Weekend. No school.")}</p>` : ""}
        ${empty ? `<p class="lede">${tx("A regular school day. Nothing extra is on the calendar.")}</p>` : ""}
        ${
          attend
            ? `<div class="list-row">
                <div class="title-block"><span class="kicker">${tx("Attendance")}</span><strong>${tx(attend.status)}</strong><span class="kicker">${attend.note ? tx(attend.note) : tx("No note")}</span></div>
                ${pill(attend.status, statusKind(attend.status))}
              </div>`
            : ""
        }
        ${holds
          .map(
            (item) => `
          <div class="list-row">
            <div class="title-block">
              <span class="kicker">${item.time} · ${tx(item.where || "")}</span>
              <strong>${tx(item.title)}</strong>
            </div>
            ${sourcePill(item.source)}
          </div>`
          )
          .join("")}
        ${events
          .map(
            (item) => `
          <a class="list-row" href="#/events/${item.id}">
            <div class="title-block">
              <span class="kicker">${tx(eventKindMeta(item.kind).singular)} · ${tx(item.where || "")}</span>
              <strong>${tx(item.title)}</strong>
            </div>
            ${pill(eventKindMeta(item.kind).singular, eventKindTone(item.kind))}
          </a>`
          )
          .join("")}
        <div class="actions"><button type="button" class="btn" id="cal-modal-close">${tx("Close")}</button></div>
      </div>
    </div>`;
}

function onCalModalKey(e) {
  if (e.key === "Escape") closeCalDay();
}

function openCalDay(iso) {
  state.calDay = iso;
  const host = document.getElementById("cal-modal-host");
  if (!host) return;
  host.innerHTML = calDayModalHtml(iso);
  document.getElementById("cal-modal-close")?.addEventListener("click", closeCalDay);
  document.getElementById("cal-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "cal-modal") closeCalDay();
  });
  document.removeEventListener("keydown", onCalModalKey);
  document.addEventListener("keydown", onCalModalKey);
  document.getElementById("cal-modal-close")?.focus();
}

function bindYearCalendar() {
  const rerender = () => (state.edition === "mvp" ? mvpSchedule() : calendar());
  document.getElementById("cal-prev")?.addEventListener("click", () => {
    if (state.calMonthIndex > 0) {
      state.calMonthIndex -= 1;
      state.calDay = "";
      rerender();
    }
  });
  document.getElementById("cal-next")?.addEventListener("click", () => {
    if (state.calMonthIndex < SCHOOL_YEAR_MONTHS.length - 1) {
      state.calMonthIndex += 1;
      state.calDay = "";
      rerender();
    }
  });
  document.getElementById("cal-month")?.addEventListener("change", (e) => {
    state.calMonthIndex = Number(e.target.value);
    state.calDay = "";
    rerender();
  });
  view.querySelectorAll("[data-cal-iso]").forEach((btn) => {
    btn.addEventListener("click", () => openCalDay(btn.dataset.calIso));
  });
}

function yearCalendarHtml() {
  const kid = state.role === "parent" ? child() : null;
  if (state.calMonthIndex == null || state.calMonthIndex < 0) state.calMonthIndex = currentSchoolMonthIndex();
  const month = SCHOOL_YEAR_MONTHS[state.calMonthIndex] || SCHOOL_YEAR_MONTHS[1];
  const cells = monthWeekdays(month.y, month.m);
  const prevOff = state.calMonthIndex <= 0;
  const nextOff = state.calMonthIndex >= SCHOOL_YEAR_MONTHS.length - 1;
  return `
    <section class="year-wrap">
      <div class="widget-head">
        <h2>${tx("School year")} 2026–2027</h2>
        <span class="kicker">${tx("Cedar Hill K–8")}</span>
      </div>
      <p class="lede year-lede">${
        kid
          ? txf("Holidays and Friday timetables for the whole school. Primary days matter for {primary}. Secondary days matter for {secondary}.", {
              primary: "Maya · Noah",
              secondary: "Samira",
            })
          : tx("Holidays, PD days, and Friday timetables for students and staff.")
      }</p>
      <article class="card year-month year-month-lg">
        <div class="year-nav">
          <button type="button" class="btn ghost" id="cal-prev" ${prevOff ? "disabled" : ""}>${tx("Previous month")}</button>
          <label class="year-month-pick">
            <span class="visually-hidden">${tx("Month")}</span>
            <select id="cal-month">
              ${SCHOOL_YEAR_MONTHS.map(
                (item, i) =>
                  `<option value="${i}" ${i === state.calMonthIndex ? "selected" : ""}>${tx(item.name)} ${item.y}</option>`
              ).join("")}
            </select>
          </label>
          <button type="button" class="btn ghost" id="cal-next" ${nextOff ? "disabled" : ""}>${tx("Next month")}</button>
        </div>
        <div class="year-grid" role="grid" aria-label="${tx(month.name)} ${month.y}">
          ${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => `<span class="year-dow">${tx(d)}</span>`).join("")}
          ${cells
            .map((d) => {
              if (!d) return `<span class="year-day is-empty"></span>`;
              const iso = isoDay(month.y, month.m, d);
              const mark = SCHOOL_YEAR_MARKS[iso] || "";
              const label = YEAR_LEGEND.find((row) => row[0] === mark);
              const today = iso === CAL_TODAY ? " is-today" : "";
              const off = Boolean(kid && isStudentOffDay(iso, kid));
              const title = off ? tx("No classes") : label ? tx(label[1]) : tx(month.name) + " " + d;
              const aria = off ? `${d}, ${tx("No classes")}` : String(d);
              return `<button type="button" class="year-day ${mark}${off ? " is-off" : ""}${today}" data-cal-iso="${iso}" title="${title}" aria-label="${aria}">
                <span class="year-num">${d}</span>
                ${off ? `<span class="year-note">${tx("No classes")}</span>` : ""}
                ${!off && calDayHasItems(iso) ? `<span class="year-dot" aria-hidden="true"></span>` : ""}
              </button>`;
            })
            .join("")}
        </div>
      </article>
      <ul class="year-legend">
        ${YEAR_LEGEND.map(([id, label]) => `<li><span class="year-swatch ${id}"></span>${tx(label)}</li>`).join("")}
      </ul>
      <div id="cal-modal-host"></div>
    </section>`;
}

function parseIso(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function lunchDateMeta(iso) {
  const dt = parseIso(iso);
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dow = dows[dt.getDay()];
  return {
    iso,
    dt,
    dow,
    month: months[dt.getMonth()],
    day: dt.getDate(),
    year: dt.getFullYear(),
    label: `${dow} ${months[dt.getMonth()].slice(0, 3)} ${dt.getDate()}`,
    long: `${months[dt.getMonth()]} ${dt.getDate()}, ${dt.getFullYear()}`,
    today: iso === LUNCH_TODAY,
  };
}

function mondayIso(iso) {
  const dt = parseIso(iso);
  const offset = dt.getDay() === 0 ? -6 : 1 - dt.getDay();
  dt.setDate(dt.getDate() + offset);
  return isoDay(dt.getFullYear(), dt.getMonth(), dt.getDate());
}

function lunchDays() {
  const days = [];
  const seen = new Set();
  const start = parseIso(LUNCH_TODAY);
  const end = parseIso(LUNCH_LAST);
  for (let dt = new Date(start); dt <= end; dt.setDate(dt.getDate() + 1)) {
    const dow = dt.getDay();
    if (dow === 0 || dow === 6) continue;
    const iso = isoDay(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const mark = SCHOOL_YEAR_MARKS[iso];
    if (mark === "closed" || mark === "students") continue;
    days.push(lunchDateMeta(iso));
    seen.add(iso);
  }
  // Published Coup d’œil cafeteria weeks (e.g. Dec demo) join the cafeteria strip.
  (state.weeklyGlances || [])
    .filter((g) => g.status === "published")
    .forEach((g) => {
      (g.cafeteriaDays || []).forEach((day) => {
        if (!day?.date || seen.has(day.date)) return;
        const mark = SCHOOL_YEAR_MARKS[day.date];
        if (mark === "closed" || mark === "students") return;
        const dt = parseIso(day.date);
        if (dt.getDay() === 0 || dt.getDay() === 6) return;
        days.push(lunchDateMeta(day.date));
        seen.add(day.date);
      });
    });
  days.sort((a, b) => a.iso.localeCompare(b.iso));
  return days;
}

function defaultLunchMenu(iso) {
  const dt = parseIso(iso);
  const mains = (LUNCH_MAINS[dt.getDay()] || []).map((item) => ({ ...item, cat: "main" }));
  return [...mains, ...LUNCH_SIDES.map((item) => ({ ...item }))];
}

function lunchMenu(iso) {
  if (Object.prototype.hasOwnProperty.call(state.lunchMenuByIso, iso)) {
    return state.lunchMenuByIso[iso];
  }
  return defaultLunchMenu(iso);
}

function lunchDaysInWeek(week) {
  return lunchDays().filter((day) => mondayIso(day.iso) === week);
}

function lunchOrdersForDay(iso) {
  const rows = state.lunchOrders.filter((order) => order.lines.some((line) => line.iso === iso));
  if (!isParentRole()) return rows;
  return rows.filter((order) => order.childId === child().id);
}

function lunchLinesForChild(iso, childId) {
  return lunchOrdersForDay(iso)
    .filter((order) => order.childId === childId)
    .flatMap((order) => order.lines.filter((line) => line.iso === iso));
}

const LUNCH_ROOMS = [
  { id: "Room K2", title: "Kindergarten · Room K2", teacher: "Mr. Patel" },
  { id: "Room 8", title: "Grade 2 · Room 8", teacher: "Ms. Grant" },
  { id: "Room 12", title: "My class · Room 12", teacher: "Ms. Ellison" },
];

function lunchItem(iso, itemId) {
  return lunchMenu(iso).find((item) => item.id === itemId);
}

function money(n) {
  return `$${Number(n).toFixed(2)}`;
}

function defaultFundBankAccounts() {
  return [
    {
      id: "committee",
      label: "Parents' Committee",
      hint: "General Parents' Committee account for school investment",
      bankName: "Scotiabank",
      accountName: "Cedar Hill Parents' Committee",
      transit: "12345",
      institution: "002",
      accountNumber: "•••• 4412",
      purpose: "Committee operating / fundraisers",
    },
    {
      id: "school",
      label: "Cedar Hill School",
      hint: "School board operating account",
      bankName: "RBC",
      accountName: "Cedar Hill K–8",
      transit: "67890",
      institution: "003",
      accountNumber: "•••• 2201",
      purpose: "School acquisitions",
    },
    {
      id: "playground",
      label: "Playground fund",
      hint: "Restricted account for playground improvement",
      bankName: "Scotiabank",
      accountName: "Cedar Hill Playground Fund",
      transit: "12345",
      institution: "002",
      accountNumber: "•••• 8830",
      purpose: "Playground acquisitions",
    },
    {
      id: "abbey",
      label: "Abbey-Backyard project",
      hint: "Outdoor classroom / experiential learning fund",
      bankName: "Scotiabank",
      accountName: "Abbey-Backyard Project",
      transit: "12345",
      institution: "002",
      accountNumber: "•••• 1194",
      purpose: "Abbey-Backyard acquisitions",
    },
  ];
}

function defaultFundCampaigns() {
  return [
    {
      id: "loto500",
      title: "Loto 500",
      organizer: "Parents' Committee",
      // Organizer setting: bank account id money / sheets are directed to.
      payDestination: "committee",
      season: "2026–2027",
      ticketPrice: 20,
      ticketCap: 500,
      ticketsSold: 142,
      ageMin: 19,
      sellBy: "Tickets on sale until Nov 3 (first draw)",
      draws: "5 weekly draws · $500 each week for 5 weeks",
      drawNote: "Each draw is filmed and posted on the school's Facebook page that day. A Parents' Committee member calls the winner.",
      studentPerk: "Student prize draws too — families who sell more tickets have a better chance.",
      license: "1527544 56 005",
      dropOffNote:
        "You can pay online here, or drop off cash or a cheque in a Ziplock-style bag at the office in the morning.",
      goals: [
        "Playground improvement",
        "Abbey-Backyard outdoor classroom / experiential learning",
        "Classroom projects and school equipment not covered by school budgets",
      ],
      body: "Parents' Committee order form for Loto 500 — digitize the paper bon de commande. $20 per ticket, 500-ticket cap, 19+ only. Enter each participant online, then pay online or drop off cash or cheques at the office.",
      eventId: "e9",
      unread: true,
    },
  ];
}

function fundCampaign(id) {
  return state.fundCampaigns.find((c) => c.id === id);
}

function fundBankAccounts() {
  return state.fundBankAccounts || [];
}

function fundBankAccount(id) {
  return fundBankAccounts().find((a) => a.id === id);
}

function fundPayDestination(campaign) {
  const id = campaign?.payDestination || fundBankAccounts()[0]?.id || "committee";
  return fundBankAccount(id) || fundBankAccounts()[0] || { id, label: id, hint: "" };
}

function fundAccountLabel(account) {
  if (!account) return "";
  return account.label || account.accountName || account.id;
}

function fundTicketsLeft(campaign) {
  if (!campaign) return 0;
  return Math.max(0, (campaign.ticketCap || 0) - (campaign.ticketsSold || 0));
}

function fundSheetTotal(sheet, campaign) {
  const qty = Array.isArray(sheet?.rows) ? sheet.rows.length : Math.max(0, Number(sheet?.qty) || 0);
  return qty * (campaign?.ticketPrice || 0);
}

function fundDraftTotal(draft, campaign) {
  if (draft?.rows) return fundSheetTotal(draft, campaign);
  const qty = Math.max(0, Number(draft?.qty) || 0);
  return qty * (campaign?.ticketPrice || 0);
}

function emptyFundRow(studentHint = "") {
  return { buyerName: "", studentClass: studentHint, phone: "" };
}

function myFundOrders() {
  if (state.role === "admin") return state.fundOrders;
  if (state.role === "parent") {
    return state.fundOrders.filter((order) => order.sellerRole === "parent" && order.family === "bowser");
  }
  return state.fundOrders.filter((order) => order.sellerRole === state.role && order.sellerName === people[state.role].name);
}

function fundCrumbs(extra) {
  return crumbsWithHub("fundraise", { label: "Fundraise", href: "#/fundraise" }, extra || []);
}

function storeProduct(id) {
  return state.storeCatalog.find((item) => item.id === id);
}

function storeKindLabel(kind) {
  if (kind === "shirt") return "T-shirt";
  if (kind === "sweater") return "Sweater";
  if (kind === "hoodie") return "Hoodie";
  if (kind === "ipad") return "iPad";
  return "Item";
}

function storeOnHand(item) {
  if (!item) return 0;
  if (item.kind === "ipad") return Math.max(0, item.qty || 0);
  return STORE_SIZES.reduce((sum, size) => sum + Math.max(0, item.stock?.[size] || 0), 0);
}

function storeSizeStock(item, size) {
  if (!item) return 0;
  if (item.kind === "ipad") return storeOnHand(item);
  return Math.max(0, item.stock?.[size] || 0);
}

function storeLow(item) {
  if (!item || !item.listed) return false;
  if (item.kind === "ipad") return storeOnHand(item) <= 1;
  return STORE_SIZES.some((size) => storeSizeStock(item, size) > 0 && storeSizeStock(item, size) < 3) || storeOnHand(item) < 8;
}

function listedStoreItems() {
  return state.storeCatalog.filter((item) => item.listed && storeOnHand(item) >= 0);
}

function storeBag() {
  const key = state.role;
  if (!state.storeCart[key]) state.storeCart[key] = [];
  return state.storeCart[key];
}

function storeLines() {
  return storeBag().filter((line) => line.qty > 0);
}

function storeCartCount() {
  return storeLines().reduce((sum, line) => sum + line.qty, 0);
}

function storeCartTotal() {
  return storeLines().reduce((sum, line) => {
    const item = storeProduct(line.productId);
    return sum + (item ? item.price * line.qty : 0);
  }, 0);
}

function storeLineMatch(line, productId, size) {
  return line.productId === productId && (line.size || "") === (size || "");
}

function storeLineQty(productId, size) {
  return storeBag().find((line) => storeLineMatch(line, productId, size))?.qty || 0;
}

function setStoreQty(productId, size, qty) {
  const item = storeProduct(productId);
  if (!item) return;
  const cap = item.kind === "ipad" ? storeOnHand(item) : storeSizeStock(item, size);
  const next = Math.max(0, Math.min(qty, cap));
  const bag = storeBag();
  const line = bag.find((row) => storeLineMatch(row, productId, size));
  if (!next) {
    state.storeCart[state.role] = bag.filter((row) => !storeLineMatch(row, productId, size));
    return;
  }
  if (line) line.qty = next;
  else bag.push({ productId, size: size || "", qty: next });
}

function addStoreItem(productId, size) {
  const item = storeProduct(productId);
  if (!item) return false;
  if (item.kind !== "ipad" && !size) {
    state.notice = tx("Pick a size first.");
    return false;
  }
  const cap = item.kind === "ipad" ? storeOnHand(item) : storeSizeStock(item, size);
  if (!cap) {
    state.notice = tx("That size is sold out.");
    return false;
  }
  setStoreQty(productId, size, storeLineQty(productId, size) + 1);
  state.notice = "";
  return true;
}

function takeStoreStock(productId, size, qty) {
  const item = storeProduct(productId);
  if (!item) return;
  if (item.kind === "ipad") {
    item.qty = Math.max(0, (item.qty || 0) - qty);
    return;
  }
  if (!item.stock) item.stock = {};
  item.stock[size] = Math.max(0, (item.stock[size] || 0) - qty);
}

function myStoreOrders() {
  if (state.role === "admin") return state.storeOrders;
  if (state.role === "parent") return state.storeOrders.filter((order) => order.buyerRole === "parent" && order.family === "bowser");
  return state.storeOrders.filter((order) => order.buyerRole === state.role && order.buyer === people[state.role].name);
}

function waitingStorePickups() {
  return state.storeOrders.filter((order) => order.pickup === "waiting");
}

function storeCrumbs(extra) {
  return crumbsWithHub("store", { label: "Store", href: "#/store" }, extra || []);
}

function storePayLabel(method, last4) {
  if (method === "apple") return tx("Apple Pay");
  if (method === "google") return tx("Google Pay");
  if (method === "pickup") return tx("Pay at pickup");
  if (method === "dropoff") return tx("Cash drop-off");
  if (last4) return `${tx("Card")} · ${last4}`;
  return tx("Credit card");
}

function cartBag() {
  const id = child().id;
  if (!state.lunchCart[id]) state.lunchCart[id] = [];
  return state.lunchCart[id];
}

function cartLines() {
  return cartBag().filter((line) => line.qty > 0);
}

function cartQty(iso, itemId) {
  return cartBag().find((line) => line.iso === iso && line.itemId === itemId)?.qty || 0;
}

function cartCount() {
  return cartLines().reduce((sum, line) => sum + line.qty, 0);
}

function cartTotal() {
  return cartLines().reduce((sum, line) => {
    const item = lunchItem(line.iso, line.itemId);
    return sum + (item ? item.price * line.qty : 0);
  }, 0);
}

function dayCartTotal(iso) {
  return cartLines()
    .filter((line) => line.iso === iso)
    .reduce((sum, line) => {
      const item = lunchItem(line.iso, line.itemId);
      return sum + (item ? item.price * line.qty : 0);
    }, 0);
}

function setLunchQty(iso, itemId, qty) {
  const bag = cartBag();
  qty = Math.max(0, Math.min(9, Number(qty) || 0));
  const line = bag.find((row) => row.iso === iso && row.itemId === itemId);
  if (line) {
    line.qty = qty;
    if (!qty) state.lunchCart[child().id] = bag.filter((row) => row !== line);
  } else if (qty) {
    bag.push({ iso, itemId, qty });
  }
}

function lunchWeeks() {
  const groups = [];
  lunchDays().forEach((day) => {
    const week = mondayIso(day.iso);
    let group = groups.find((g) => g.week === week);
    if (!group) {
      const meta = lunchDateMeta(week);
      group = {
        week,
        title: week === mondayIso(LUNCH_TODAY) ? tx("This week") : txf("Week of {date}", { date: `${tx(meta.dow)} ${meta.day}` }),
        days: [],
      };
      groups.push(group);
    }
    group.days.push(day);
  });
  return groups;
}

function lastLunchOrder() {
  return state.lunchOrders.find((order) => order.childId === child().id) || null;
}

function teacherThreadId() {
  return child().threads[0]?.id || "office";
}

function nextHold() {
  return kidSchedule().find((item) => item.source === "teacher") || kidSchedule()[0];
}

function unsignedForms() {
  return kidDocs().filter((d) => !d.signed && d.kind.includes("Form"));
}

const THEME_PRESETS = [
  {
    id: "default",
    label: "Default",
    hint: "Current Harbor look",
    rail: "#152033",
    paper: "#f4f5f8",
    accent: "#1e3a5f",
  },
  {
    id: "dark",
    label: "Dark",
    hint: "Low-light board",
    rail: "#0d1219",
    paper: "#121820",
    accent: "#7aa7d9",
  },
  {
    id: "coastal-clarity",
    label: "Coastal Clarity",
    hint: "Mist · sea-glass teal",
    rail: "#fbfcfd",
    paper: "#f5f7f8",
    accent: "#2a8a84",
  },
  {
    id: "soft-fog",
    label: "Soft Fog",
    hint: "Warm fog · seafoam",
    rail: "#f7f6f3",
    paper: "#f3f2ef",
    accent: "#5f8f86",
  },
  {
    id: "utility-modern",
    label: "Utility Modern",
    hint: "Ink navy · amber",
    rail: "#141820",
    paper: "#eef0f3",
    accent: "#d97706",
  },
];

const SCHOOL_PRIMARIES = [
  { id: "auto", label: "Auto (theme)", color: null },
  { id: "navy", label: "Harbor Navy", color: "#1e3a5f" },
  { id: "black", label: "Black", color: "#1a1d24" },
  { id: "teal", label: "Deep Teal", color: "#1e4a47" },
  { id: "forest", label: "Forest", color: "#1e4535" },
  { id: "slate", label: "Slate Blue", color: "#2a3a55" },
  { id: "royal", label: "Royal Blue", color: "#1a3f7a" },
  { id: "cobalt", label: "Cobalt", color: "#1a3d66" },
  { id: "crimson", label: "Crimson", color: "#6b2430" },
  { id: "maroon", label: "Maroon", color: "#5c2438" },
  { id: "wine", label: "Wine", color: "#4a2a38" },
  { id: "purple", label: "Purple", color: "#3d2a55" },
];

const SCHOOL_SECONDARIES = [
  { id: "auto", label: "Auto (theme)", color: null },
  { id: "burgundy", label: "Cedar Burgundy", color: "#8f2d3a" },
  { id: "crimson", label: "Crimson", color: "#9a3040" },
  { id: "clay", label: "Warm Clay", color: "#8f4a2d" },
  { id: "rose", label: "Soft Rose", color: "#8f2d55" },
  { id: "gold", label: "Gold", color: "#8f7324" },
  { id: "amber", label: "Amber Deep", color: "#8f6b2d" },
  { id: "mustard", label: "Mustard", color: "#8a7a2e" },
  { id: "sky", label: "Sky Blue", color: "#2d5a8f" },
  { id: "olive", label: "Olive", color: "#5a6f2d" },
  { id: "steel", label: "Steel", color: "#3d4f5f" },
  { id: "chalk", label: "Chalk (white)", color: "#8a8580" },
];

const SCHOOL_PAIRS = [
  { id: "black-gold", label: "Black & yellow", primary: "black", secondary: "gold", a: "#1a1d24", b: "#8f7324" },
  { id: "crimson-sky", label: "Red & blue", primary: "crimson", secondary: "sky", a: "#6b2430", b: "#2d5a8f" },
  { id: "royal-gold", label: "Blue & yellow", primary: "royal", secondary: "gold", a: "#1a3f7a", b: "#8f7324" },
  { id: "maroon-chalk", label: "Maroon & white", primary: "maroon", secondary: "chalk", a: "#5c2438", b: "#8a8580" },
  { id: "purple-chalk", label: "Purple & white", primary: "purple", secondary: "chalk", a: "#3d2a55", b: "#8a8580" },
  { id: "navy-gold", label: "Navy & gold", primary: "navy", secondary: "gold", a: "#1e3a5f", b: "#8f7324" },
  { id: "forest-gold", label: "Forest & gold", primary: "forest", secondary: "gold", a: "#1e4535", b: "#8f7324" },
];

function normalizeThemeId(theme) {
  if (theme === "light") return "default";
  return THEME_PRESETS.some((p) => p.id === theme) ? theme : "default";
}

function applySchoolTheme() {
  const root = document.documentElement;
  const theme = normalizeThemeId(state.theme);
  const primary = SCHOOL_PRIMARIES.some((c) => c.id === state.schoolPrimary) ? state.schoolPrimary : "auto";
  const secondary = SCHOOL_SECONDARIES.some((c) => c.id === state.schoolSecondary)
    ? state.schoolSecondary
    : "auto";
  state.theme = theme;
  state.schoolPrimary = primary;
  state.schoolSecondary = secondary;
  root.setAttribute("data-theme", theme);
  if (primary === "auto") root.removeAttribute("data-primary");
  else root.setAttribute("data-primary", primary);
  if (secondary === "auto") root.removeAttribute("data-secondary");
  else root.setAttribute("data-secondary", secondary);
  localStorage.setItem("harborTheme", theme);
  localStorage.setItem("harborPrimary", primary);
  localStorage.setItem("harborSecondary", secondary);
}

const SEND_HOME_KEY = "harborSendHome";

function defaultSendHomeItems() {
  return [
    {
      id: "sh1",
      method: "manual",
      title: "Friday spirit day reminder",
      body: "Wear green. No early dismissals after 1:30.",
      dateStart: "2026-10-24",
      dateEnd: "",
      attachmentName: "",
      audience: "parents",
      staffOnly: false,
      source: "admin",
      from: "Front office",
      createdAt: "Mon",
      flyerId: null,
    },
    {
      id: "sh2",
      method: "manual",
      title: "Picture-day staging notes",
      body: "Gym doors open 8:40. Grade 4 lines by the north wall. Keep siblings with younger classes.",
      dateStart: "2026-10-24",
      dateEnd: "",
      attachmentName: "picture-day-staging.pdf",
      audience: "staff",
      staffOnly: true,
      source: "admin",
      from: "Front office",
      createdAt: "Yesterday",
      flyerId: null,
    },
  ];
}

function loadSendHomeItems() {
  try {
    const raw = localStorage.getItem(SEND_HOME_KEY);
    if (!raw) return defaultSendHomeItems();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultSendHomeItems();
  } catch {
    return defaultSendHomeItems();
  }
}

function persistSendHomeItems() {
  localStorage.setItem(SEND_HOME_KEY, JSON.stringify(state.sendHomeItems || []));
}

const GLANCE_KEY = "harborWeeklyGlances";
const GLANCE_PLACEHOLDER_RE =
  /titre avec|message à copier-coller|lorem ipsum|copy[\s-]?paste here|title with words|placeholder/i;

function addDaysIso(iso, days) {
  const dt = parseIso(iso);
  dt.setDate(dt.getDate() + days);
  return isoDay(dt.getFullYear(), dt.getMonth(), dt.getDate());
}

function fridayFromMonday(weekStart) {
  return addDaysIso(weekStart, 4);
}

function glanceWeekdayIsos(weekStart) {
  return [0, 1, 2, 3, 4].map((i) => addDaysIso(weekStart, i));
}

function formatGlanceRange(weekStart, weekEnd) {
  const a = lunchDateMeta(weekStart);
  const b = lunchDateMeta(weekEnd || fridayFromMonday(weekStart));
  const frMonths = [
    "jan",
    "fév",
    "mars",
    "avr",
    "mai",
    "juin",
    "juil",
    "août",
    "sept",
    "oct",
    "nov",
    "déc",
  ];
  if (readLang() === "fr") {
    return `${a.day}–${b.day} ${frMonths[b.dt.getMonth()]} ${b.year}`;
  }
  return `${a.month.slice(0, 3)} ${a.day}–${b.day}, ${b.year}`;
}

function emptyThemeDays(weekStart) {
  return glanceWeekdayIsos(weekStart).map((date) => ({
    date,
    label: "",
    optionalNote: "",
  }));
}

function emptyCafeteriaDays(weekStart) {
  return glanceWeekdayIsos(weekStart).map((date) => ({
    date,
    main: "",
    sides: "",
    special: "",
    orderEnabled: true,
  }));
}

function emptyGlance(weekStart) {
  const start = mondayIso(weekStart);
  return {
    weekStart: start,
    weekEnd: fridayFromMonday(start),
    status: "draft",
    themeDays: emptyThemeDays(start),
    cafeteriaDays: emptyCafeteriaDays(start),
    cafeteriaBound: false,
    noHotLunchWeek: false,
    events: [],
    notes: [],
    emailOverrides: { subject: "", intro: "" },
    publishedAt: null,
    publishOverrideReason: "",
  };
}

function seedGlanceDec7() {
  const weekStart = "2026-12-07";
  const pkg = emptyGlance(weekStart);
  pkg.status = "published";
  pkg.publishedAt = "2026-12-05T15:00:00";
  pkg.themeDays = [
    { date: "2026-12-07", label: "Journée « VERT et ROUGE »", optionalNote: "Jour 1" },
    { date: "2026-12-08", label: "Journée esprit de Noël", optionalNote: "Jour 2" },
    { date: "2026-12-09", label: "Journée « Personnage de Noël »", optionalNote: "Lutin, Père Noël…" },
    { date: "2026-12-10", label: "Journée « Pyjamas de Noël »", optionalNote: "Jour 4" },
    { date: "2026-12-11", label: "Journée « Bas de Noël »", optionalNote: "Jour 5" },
  ];
  pkg.cafeteriaDays = [
    { date: "2026-12-07", main: "Burger au poulet avec petites patates et légumes", sides: "", special: "", orderEnabled: true },
    { date: "2026-12-08", main: "Dîner de Noël", sides: "", special: "Dîner de Noël", orderEnabled: true },
    { date: "2026-12-09", main: "Pizza BBQ au poulet avec salade césar", sides: "Salade césar", special: "", orderEnabled: true },
    { date: "2026-12-10", main: "Croquettes avec petites patates et légumes", sides: "", special: "", orderEnabled: true },
    { date: "2026-12-11", main: "Macaroni et fromage avec poulet et légumes", sides: "", special: "", orderEnabled: true },
  ];
  pkg.cafeteriaBound = true;
  pkg.events = [
    {
      id: "ge-noel-comm",
      title: "Noël communautaire 2026",
      whenStart: "2026-12-08T11:00",
      whenEnd: "2026-12-08T12:30",
      place: "Abbey-Landry · gymnase",
      audience: "K–8 · familles",
      entry: "Porte principale · annonce à l’intercom",
      pickupRules: "Récupérer l’enfant dans sa classe. Places libres après le repas.",
      earlyDismissalNotice: "Familles multi-enfants : aviser les enseignants.",
      livestreamUrl: "",
      cost: "Gratuit",
      donations: "Photos Père/Mère Noël — dons bienvenus",
      rsvpNeeded: false,
      pinToGlance: true,
      body: "Marché de Noël, photo avec Père/Mère Noël (11h30–12h30), dîner à la dinde (K–4 : 11h–11h45 · 5–8 : 11h45–12h30).",
      eventId: "e-glance-noel-comm",
    },
    {
      id: "ge-spectacle",
      title: "Spectacle de Noël 2026",
      whenStart: "2026-12-08T13:20",
      whenEnd: "2026-12-08T14:20",
      place: "Gymnase",
      audience: "K–8 · familles",
      entry: "Gymnase · direction M. Pierre-Paul Ledoux",
      pickupRules: "Sortie anticipée après le spectacle : aviser l’enseignant.",
      earlyDismissalNotice: "Aviser l’enseignant pour un départ hâtif.",
      livestreamUrl: "https://youtube.com/@abbeylandry",
      cost: "Gratuit",
      donations: "Dons pour les instruments",
      rsvpNeeded: false,
      pinToGlance: true,
      body: "Maximum 1 h. Diffusion YouTube en direct + rediffusion sur la chaîne de l’école.",
      eventId: "e-glance-spectacle",
    },
  ];
  pkg.notes = [
    {
      id: "gn-collecte",
      title: "Collecte de nourriture",
      body: "Concours de classes (30 nov–14 déc) avec le Village de Memramcook. Non-périssable = 1 point. Niveau gagnant : chocolat chaud la semaine du 14–18 déc.",
      pinToGlance: true,
    },
  ];
  pkg.emailOverrides = {
    subject: "Coup d’œil — Abbey-Landry · 7–11 déc",
    intro: "Semaine de Noël à Abbey-Landry : thèmes, menus et deux grands moments mardi.",
  };
  return pkg;
}

function seedGlanceDec14() {
  const weekStart = "2026-12-14";
  const pkg = emptyGlance(weekStart);
  pkg.status = "draft";
  pkg.themeDays = [
    { date: "2026-12-14", label: "Décore-toi comme un sapin de Noël", optionalNote: "Jour 6" },
    { date: "2026-12-15", label: "Chapeau de Noël", optionalNote: "Jour 7" },
    { date: "2026-12-16", label: "Chandail de Noël laid", optionalNote: "Jour 8" },
    { date: "2026-12-17", label: "La Fureur de Noël", optionalNote: "Jour 9" },
    { date: "2026-12-18", label: "Canne de Noël pour tous", optionalNote: "Jour 10 · conseil des élèves" },
  ];
  pkg.cafeteriaDays = [
    { date: "2026-12-14", main: "Hamburger avec petites patates et légumes", sides: "", special: "", orderEnabled: true },
    { date: "2026-12-15", main: "Pizza au fromage et salade", sides: "Salade", special: "", orderEnabled: true },
    { date: "2026-12-16", main: "Lasagne et salade césar", sides: "Salade césar", special: "", orderEnabled: true },
    { date: "2026-12-17", main: "Boulettes de viande avec riz et légumes", sides: "", special: "", orderEnabled: true },
    { date: "2026-12-18", main: "Sandwich grillé au fromage et soupe tomate", sides: "Soupe tomate", special: "", orderEnabled: true },
  ];
  pkg.cafeteriaBound = true;
  pkg.notes = [
    {
      id: "gn-placeholder-1",
      title: "Titre avec mots dernier mot du titre",
      body: "Message à copier-coller ici",
      pinToGlance: true,
    },
    {
      id: "gn-marie",
      title: "21 déc · Salle Marie-Léonie",
      body: "Bricolage 14h–15h, film Klaus 15h30 + chocolat chaud. Gratuit. 580 rue Centrale, Memramcook (derrière l’Église Saint-Thomas).",
      pinToGlance: true,
    },
  ];
  pkg.emailOverrides = {
    subject: "Coup d’œil — Abbey-Landry · 14–18 déc",
    intro: "",
  };
  return pkg;
}

function defaultGlances() {
  return [seedGlanceDec7(), seedGlanceDec14()];
}

function loadGlances() {
  try {
    const raw = localStorage.getItem(GLANCE_KEY);
    if (!raw) return defaultGlances();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : defaultGlances();
  } catch {
    return defaultGlances();
  }
}

function persistGlances() {
  localStorage.setItem(GLANCE_KEY, JSON.stringify(state.weeklyGlances || []));
}

function glanceByWeek(weekStart) {
  const start = mondayIso(weekStart);
  return state.weeklyGlances.find((g) => g.weekStart === start) || null;
}

function ensureGlance(weekStart) {
  const start = mondayIso(weekStart);
  let pkg = glanceByWeek(start);
  if (!pkg) {
    pkg = emptyGlance(start);
    state.weeklyGlances.push(pkg);
    persistGlances();
  }
  return pkg;
}

function latestPublishedGlance() {
  const published = state.weeklyGlances
    .filter((g) => g.status === "published")
    .sort((a, b) => String(b.publishedAt || b.weekStart).localeCompare(String(a.publishedAt || a.weekStart)));
  return published[0] || null;
}

function glanceEventWhenLabel(ev, forceFr = false) {
  if (!ev?.whenStart) return "";
  const start = new Date(ev.whenStart);
  if (Number.isNaN(start.getTime())) return ev.whenStart;
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const frDows = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
  const frMonths = ["jan", "fév", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"];
  const useFr = forceFr || readLang() === "fr";
  const dow = useFr ? frDows[start.getDay()] : dows[start.getDay()];
  const mon = useFr ? frMonths[start.getMonth()] : months[start.getMonth()];
  const hm = `${String(start.getHours()).padStart(2, "0")}h${String(start.getMinutes()).padStart(2, "0")}`;
  let end = "";
  if (ev.whenEnd) {
    const e = new Date(ev.whenEnd);
    if (!Number.isNaN(e.getTime())) {
      end = `–${String(e.getHours()).padStart(2, "0")}h${String(e.getMinutes()).padStart(2, "0")}`;
    }
  }
  return `${dow} ${start.getDate()} ${mon} · ${hm}${end}`;
}

function glanceHarborWhen(ev) {
  if (!ev?.whenStart) return "";
  const start = new Date(ev.whenStart);
  if (Number.isNaN(start.getTime())) return ev.whenStart;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const hm = start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  let end = "";
  if (ev.whenEnd) {
    const e = new Date(ev.whenEnd);
    if (!Number.isNaN(e.getTime())) {
      end = `–${e.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
    }
  }
  return `${dows[start.getDay()]} ${months[start.getMonth()]} ${start.getDate()} · ${hm}${end}`;
}

function glancePublishIssues(pkg) {
  const issues = [];
  if (!pkg) return [{ id: "missing", level: "block", text: "No weekly package selected." }];
  (pkg.themeDays || []).forEach((day, i) => {
    const label = (day.label || "").trim();
    if (!label) {
      issues.push({ id: `theme-empty-${i}`, level: "block", text: `Theme day ${i + 1} is empty.` });
    } else if (GLANCE_PLACEHOLDER_RE.test(label)) {
      issues.push({ id: `theme-ph-${i}`, level: "block", text: `Theme day ${i + 1} still looks like a placeholder.` });
    }
  });
  const hasCafeteria = (pkg.cafeteriaDays || []).some((d) => (d.main || "").trim() || (d.special || "").trim());
  if (!pkg.noHotLunchWeek && !hasCafeteria && !pkg.cafeteriaBound) {
    issues.push({ id: "cafe-missing", level: "block", text: "Cafeteria week is empty — fill menus or mark “No hot lunch this week”." });
  }
  (pkg.events || []).forEach((ev, i) => {
    const title = (ev.title || "").trim();
    const body = (ev.body || "").trim();
    if (GLANCE_PLACEHOLDER_RE.test(title) || GLANCE_PLACEHOLDER_RE.test(body)) {
      issues.push({ id: `ev-ph-${i}`, level: "block", text: `Event “${title || i + 1}” still has placeholder copy.` });
    }
    if (ev.pinToGlance) {
      if (!ev.whenStart) issues.push({ id: `ev-time-${i}`, level: "block", text: `Pinned event “${title || i + 1}” needs a start time.` });
      if (!(ev.place || "").trim()) issues.push({ id: `ev-place-${i}`, level: "block", text: `Pinned event “${title || i + 1}” needs a place.` });
    }
  });
  (pkg.notes || []).forEach((note, i) => {
    const title = (note.title || "").trim();
    const body = (note.body || "").trim();
    if (GLANCE_PLACEHOLDER_RE.test(title) || GLANCE_PLACEHOLDER_RE.test(body)) {
      issues.push({ id: `note-ph-${i}`, level: "block", text: `Note “${title || i + 1}” still has placeholder copy.` });
    }
  });
  return issues;
}

function glanceLogisticsChips(ev) {
  const chips = [];
  if (ev.entry) chips.push({ label: "Entry", value: ev.entry });
  if (ev.pickupRules) chips.push({ label: "Pickup rules", value: ev.pickupRules });
  if (ev.earlyDismissalNotice) chips.push({ label: "Early pickup", value: ev.earlyDismissalNotice });
  if (ev.livestreamUrl) chips.push({ label: "Livestream", value: ev.livestreamUrl, href: ev.livestreamUrl });
  if (ev.donations) chips.push({ label: "Donations", value: ev.donations });
  if (ev.cost) chips.push({ label: "Cost", value: ev.cost });
  return chips;
}

function fanOutGlanceCafeteria(pkg) {
  (pkg.cafeteriaDays || []).forEach((day) => {
    const main = (day.special || day.main || "").trim();
    if (!main) return;
    const menu = [
      { id: `gm-${day.date}`, cat: "main", name: main, price: 4.5 },
      ...LUNCH_SIDES.map((item) => ({ ...item })),
    ];
    state.lunchMenuByIso[day.date] = menu;
  });
}

function fanOutGlanceEvents(pkg) {
  (pkg.events || []).forEach((ev) => {
    const eventId = ev.eventId || `e-glance-${ev.id}`;
    ev.eventId = eventId;
    const existing = state.schoolEvents.find((item) => item.id === eventId);
    const payload = {
      id: eventId,
      kind: "dance",
      source: "admin",
      for: "all",
      title: ev.title,
      when: glanceEventWhenLabel(ev, true) || glanceHarborWhen(ev) || ev.whenStart || "",
      where: ev.place || "",
      who: ev.audience || "K–8",
      unread: existing ? existing.unread : true,
      going: existing?.going || false,
      lang: "fr",
      body: ev.body || "",
      glanceLogistics: {
        entry: ev.entry || "",
        pickupRules: ev.pickupRules || "",
        earlyDismissalNotice: ev.earlyDismissalNotice || "",
        livestreamUrl: ev.livestreamUrl || "",
        donations: ev.donations || "",
        cost: ev.cost || "",
      },
      glanceWeek: pkg.weekStart,
    };
    if (existing) Object.assign(existing, payload);
    else state.schoolEvents.unshift(payload);
  });
}

function fanOutGlanceNotes(pkg) {
  (pkg.notes || []).forEach((note) => {
    const title = (note.title || "").trim();
    const body = (note.body || "").trim();
    if (!title && !body) return;
    if (GLANCE_PLACEHOLDER_RE.test(title) || GLANCE_PLACEHOLDER_RE.test(body)) return;
    const id = `sh-glance-${pkg.weekStart}-${note.id}`;
    const existing = (state.sendHomeItems || []).find((item) => item.id === id);
    const item = {
      id,
      method: "manual",
      title: title || "Note",
      body,
      dateStart: pkg.weekStart,
      dateEnd: pkg.weekEnd,
      attachmentName: "",
      audience: "parents",
      staffOnly: false,
      source: "admin",
      from: "Front office",
      createdAt: existing?.createdAt || "Just now",
      flyerId: null,
      glanceWeek: pkg.weekStart,
    };
    if (existing) Object.assign(existing, item);
    else state.sendHomeItems.unshift(item);
    const commId = `c-glance-${pkg.weekStart}-${note.id}`;
    const existingComm = state.comms.find((c) => c.id === commId);
    const comm = {
      id: commId,
      source: "admin",
      for: "all",
      from: "Front office",
      title: item.title,
      body: item.body,
      time: existingComm?.time || "Just now",
      unread: existingComm ? existingComm.unread : true,
      lang: "fr",
      replies: existingComm?.replies || [],
      glanceWeek: pkg.weekStart,
    };
    if (existingComm) Object.assign(existingComm, comm);
    else state.comms.unshift(comm);
  });
  persistSendHomeItems();
}

function publishGlance(pkg, overrideReason) {
  const issues = glancePublishIssues(pkg);
  const blocking = issues.filter((i) => i.level === "block");
  if (blocking.length && !(overrideReason || "").trim()) {
    return { ok: false, issues: blocking };
  }
  pkg.status = "published";
  pkg.publishedAt = new Date().toISOString();
  pkg.publishOverrideReason = (overrideReason || "").trim();
  fanOutGlanceCafeteria(pkg);
  fanOutGlanceEvents(pkg);
  fanOutGlanceNotes(pkg);
  persistGlances();
  const themes = (pkg.themeDays || [])
    .filter((d) => (d.label || "").trim())
    .map((d) => `${lunchDateMeta(d.date).dow}: ${d.label}`)
    .join(" · ");
  if (themes) {
    pushAlert({
      for: "all",
      kind: "reminder",
      section: "schedule",
      ref: `glance-themes-${pkg.weekStart}`,
      title: "Theme days",
      body: themes,
      href: state.edition === "mvp" ? "#/schedule" : "#/calendar",
    });
  }
  pushAlert({
    for: "all",
    section: "events",
    ref: `glance-${pkg.weekStart}`,
    title: "Coup d’œil published",
    body: `Week of ${formatGlanceRange(pkg.weekStart, pkg.weekEnd)} — check Events, Cafeteria, and Inbox.`,
    href: "#/events",
  });
  return { ok: true, issues };
}

function saveGlanceDraft(pkg) {
  if (pkg.status !== "published") pkg.status = "draft";
  persistGlances();
}

function glanceComposerWeeks() {
  const seeded = ["2026-12-07", "2026-12-14"];
  const fromState = (state.weeklyGlances || []).map((g) => g.weekStart);
  return [...new Set([...seeded, ...fromState])].sort();
}

const state = {
  role: (() => {
    const fromQuery = new URLSearchParams(location.search).get("role");
    if (fromQuery === "parent" || fromQuery === "teacher" || fromQuery === "admin") return fromQuery;
    return "parent";
  })(),
  childId: localStorage.getItem("harborChild") || "maya",
  dismissLane: "all",
  dismissRoom: "Room 12",
  dismissFind: "",
  dismissStatus: {
    sofia: "called",
    leo: "sent",
  },
  dismissNotes: [
    {
      id: "dn1",
      studentId: "maya",
      mode: "carpool",
      detail: "Loop A · Jordan in the grey CR-V",
      note: "Maya taking carpool today instead of Route 7.",
      from: "parent",
      at: "1:12 PM",
    },
    {
      id: "dn2",
      studentId: "noah",
      mode: "care",
      detail: "Kids Club until 5:00",
      note: "Grandma is running late. After-school instead of the bus.",
      from: "parent",
      at: "12:40 PM",
    },
    {
      id: "dn3",
      studentId: "hana",
      mode: "bus",
      detail: "Bus 4",
      note: "Hana taking Bus 4 today instead of carpool.",
      from: "parent",
      at: "2:02 PM",
    },
    {
      id: "dn4",
      studentId: "sofia",
      mode: "early",
      detail: "Office · 2:30 · Uncle Rafael",
      note: "Early pickup for a dentist appointment.",
      from: "parent",
      at: "11:18 AM",
    },
  ],
  lunchDay: LUNCH_TODAY,
  lunchOpen: {},
  lunchPay: "card",
  lunchCart: {},
  lunchMenuByIso: {},
  lunchRoom: "Room K2",
  lunchOrders: [
    {
      id: "o-maya",
      childId: "maya",
      method: "account",
      last4: "",
      total: 5.8,
      paidAt: "This morning",
      lines: [
        { iso: LUNCH_TODAY, itemId: "bowl", name: "Rice bowl", qty: 1, price: 5 },
        { iso: LUNCH_TODAY, itemId: "milk", name: "White milk", qty: 1, price: 0.8 },
      ],
    },
    {
      id: "o-k1",
      childId: "noah",
      method: "account",
      last4: "",
      total: 5,
      paidAt: "This morning",
      lines: [{ iso: LUNCH_TODAY, itemId: "bowl", name: "Rice bowl", qty: 1, price: 5 }],
    },
    {
      id: "o-k2",
      childId: "hana",
      method: "card",
      last4: "1881",
      total: 4.8,
      paidAt: "This morning",
      lines: [
        { iso: LUNCH_TODAY, itemId: "taco", name: "Bean taco", qty: 1, price: 4.5 },
        { iso: LUNCH_TODAY, itemId: "milk", name: "White milk", qty: 1, price: 0.8 },
      ],
    },
    {
      id: "o-g2",
      childId: "sofia",
      method: "apple",
      last4: "",
      total: 6,
      paidAt: "Yesterday",
      lines: [{ iso: LUNCH_TODAY, itemId: "caesar", name: "Caesar salad", qty: 1, price: 6 }],
    },
  ],
  storeFilter: "all",
  storePay: "card",
  storeSize: {},
  storeCart: { parent: [], teacher: [], admin: [] },
  storeCatalog: defaultStoreCatalog(),
  storeOrders: [
    {
      id: "so1",
      buyer: "Jordan Bowser",
      buyerRole: "parent",
      family: "bowser",
      method: "card",
      last4: "4242",
      total: 18,
      paidAt: "Tue 21",
      pickup: "waiting",
      lines: [{ productId: "tee-navy", name: "Spirit tee", color: "Navy", size: "AM", qty: 1, price: 18 }],
    },
    {
      id: "so2",
      buyer: "Alicia Ellison",
      buyerRole: "teacher",
      family: "",
      method: "pickup",
      last4: "",
      total: 42,
      paidAt: "Mon 20",
      pickup: "done",
      lines: [{ productId: "hoodie", name: "Harbor hoodie", color: "Forest", size: "AM", qty: 1, price: 42 }],
    },
  ],
  fundCampaigns: defaultFundCampaigns(),
  fundBankAccounts: defaultFundBankAccounts(),
  fundOrders: [],
  fundDraft: null,
  fundBuyDraft: null,
  fundPendingPay: null,
  fundPay: "card",
  fundReceipt: "",
  eventFilter: "all",
  inboxFilter: "all",
  schoolEvents: [
    {
      id: "e1",
      kind: "dance",
      source: "admin",
      for: "samira",
      title: "Grade 8 fall dance",
      when: "Fri Oct 24 · 6:30–8:30 PM",
      where: "Gym",
      who: "Grade 8",
      unread: true,
      going: false,
      lang: "en",
      body: "Doors at 6:30. No re-entry after 7:15. Pick up at the gym lobby by 8:45. Phones stay in pockets on the floor.",
    },
    {
      id: "e2",
      kind: "dance",
      source: "admin",
      for: "all",
      title: "Halloween dance",
      when: "Fri Oct 31 · 6:00–8:00 PM",
      where: "Gym",
      who: "K–8 families",
      unread: true,
      going: false,
      lang: "en",
      body: "Costume-friendly, no masks that cover the face. Concession in the cafeteria. Younger siblings stay with a parent.",
    },
    {
      id: "e3",
      kind: "sport",
      source: "teacher",
      for: "samira",
      title: "Volleyball away game",
      when: "Wed Oct 15 · 1:30 PM",
      where: "Bus loop",
      who: "Grade 8 volleyball",
      unread: false,
      going: true,
      lang: "en",
      docId: "d5",
      body: "Early dismissal 1:30. Team bus back by 6:15. Pack a snack and the athletic travel consent.",
    },
    {
      id: "e4",
      kind: "sport",
      source: "teacher",
      for: "maya",
      title: "Grade 4 soccer clinic",
      when: "Thu Oct 16 · 3:20 PM",
      where: "Field",
      who: "Room 12",
      unread: true,
      going: false,
      lang: "en",
      body: "Optional clinic after school. Cleats or running shoes. Pickup at the field gate at 4:20 — not the bus loop.",
    },
    {
      id: "e5",
      kind: "sport",
      source: "teacher",
      for: "noah",
      title: "Kindergarten fun run",
      when: "Fri Oct 17 · 10:15 AM",
      where: "Playground",
      who: "Room K2",
      unread: false,
      going: false,
      lang: "en",
      body: "Three loops of the playground path. Wear runners. Families can watch from the fence — no need to sign.",
    },
    {
      id: "e6",
      kind: "sport",
      source: "admin",
      for: ["maya", "samira"],
      title: "Cedar Hill vs. Oakridge",
      when: "Tue Oct 21 · 4:00 PM",
      where: "Gym",
      who: "Grade 4–8",
      unread: false,
      going: false,
      lang: "en",
      body: "Home basketball opener. Student section in the east bleachers. Doors at 3:40. Walkers stay until a parent arrives.",
    },
    {
      id: "e9",
      kind: "fundraiser",
      source: "admin",
      for: "all",
      title: "Loto 500",
      when: "Tickets until Nov 3 · draws Nov 3–Dec 1",
      where: "Parents' Committee",
      who: "K–8 families · 19+",
      unread: true,
      going: false,
      lang: "en",
      campaignId: "loto500",
      body: "Parents' Committee Loto 500 — $20 tickets, 500-ticket cap, weekly $500 draws. Enter order forms in Fundraise, then drop off cash or cheques at the office.",
    },
    {
      id: "e7",
      kind: "fundraiser",
      source: "admin",
      for: "all",
      title: "PTO pizza kits",
      when: "Order due Fri · pickup 3:30",
      where: "Cafeteria",
      who: "K–8",
      unread: true,
      going: false,
      lang: "en",
      docId: "d6",
      body: "Optional pizza kits, $12 each. Sign the form in Documents to order. Pickup Friday 3:30 in the cafeteria.",
    },
    {
      id: "e8",
      kind: "fundraiser",
      source: "admin",
      for: "all",
      title: "Fall walkathon",
      when: "Fri Oct 24 · after pictures",
      where: "Track",
      who: "K–8",
      unread: false,
      going: false,
      lang: "en",
      docId: "d7",
      body: "K–8 walkathon after picture day. Pledge sheets go to the office. Families can skip if they already gave.",
    },
  ],
  busChange: "Bus 844 running 12 minutes late this morning. Pickup still Oak & 3rd.",
  draft: "",
  notice: "",
  setupWizard: {
    step: "templates",
    entity: "students",
    fileName: "",
    rows: [],
    errors: [],
    warnings: [],
  },
  claimToken: "demo-jordan",
  edition: (() => {
    const fromQuery = new URLSearchParams(location.search).get("edition");
    if (fromQuery === "dream" || fromQuery === "mvp") {
      localStorage.setItem("harborEdition", fromQuery);
      return fromQuery;
    }
    return localStorage.getItem("harborEdition") === "dream" ? "dream" : "mvp";
  })(),
  parentLang: ["fr", "en", "zh", "pa", "es"].includes(localStorage.getItem("harborLang"))
    ? localStorage.getItem("harborLang")
    : "fr",
  theme: normalizeThemeId(localStorage.getItem("harborTheme") || "default"),
  schoolPrimary: (() => {
    const p = localStorage.getItem("harborPrimary") || "auto";
    return SCHOOL_PRIMARIES.some((c) => c.id === p) ? p : "auto";
  })(),
  schoolSecondary: (() => {
    const s = localStorage.getItem("harborSecondary") || "auto";
    return SCHOOL_SECONDARIES.some((c) => c.id === s) ? s : "auto";
  })(),
  showOriginal: {},
  widgets: { comms: true, schedule: true, docs: true, attendance: true, events: true },
  officeFind: { q: "", grade: "all", room: "all", pick: "" },
  attTrend: { from: ATTEND_START, to: "2026-10-16", grade: "all", room: "all", student: "all" },
  calMonthIndex: null,
  calDay: "",
  attendanceByStudent: buildAttendanceLog(),
  officeAttendance: [
    {
      id: "oa1",
      studentId: "maya",
      day: "Wed 15",
      status: "Late",
      note: "Parent: late Wed · dentist",
      source: "parent",
      confirmed: true,
    },
    {
      id: "oa2",
      studentId: "priya",
      day: "Thu 16",
      status: "Absent",
      note: "Parent: absent Thu",
      source: "parent",
      confirmed: false,
    },
    {
      id: "oa3",
      studentId: "leo",
      day: "Thu 16",
      status: "Left early",
      note: "Early pickup 1:30",
      source: "office",
      confirmed: true,
    },
    {
      id: "oa4",
      studentId: "maya",
      day: "Fri 17",
      status: "Absent",
      note: "Parent: dentist Friday",
      source: "parent",
      confirmed: false,
    },
    {
      id: "oa5",
      studentId: "amira",
      day: "Fri 17",
      status: "Absent",
      note: "Parent: family day",
      source: "parent",
      confirmed: false,
    },
    {
      id: "oa6",
      studentId: "leo",
      day: "Fri 17",
      status: "Absent",
      note: "Parent: family travel Friday",
      source: "parent",
      confirmed: false,
    },
  ],
  comms: [
    {
      id: "c1",
      source: "teacher",
      from: "Ms. Ellison",
      for: "maya",
      title: "Choir runs late Tuesday",
      body: "We’ll keep Maya until 4:00. Late bus note is already with the office.",
      time: "Today 9:14",
      unread: true,
      lang: "en",
      replies: [
        {
          id: "r1",
          from: "parent",
          name: "Jordan Bowser",
          lang: "es",
          text: "¿Maya necesita botas para la caminata?",
          time: "Today 10:02",
        },
      ],
    },
    {
      id: "c2",
      source: "admin",
      from: "Front office",
      for: "all",
      title: "Curriculum night Thursday",
      body: "Doors at 6:00 in the cafeteria. K–8 classrooms present in waves.",
      time: "Yesterday",
      unread: true,
      lang: "en",
      replies: [],
    },
    {
      id: "c3",
      source: "admin",
      from: "Principal Shah",
      for: "all",
      title: "Friday is spirit day",
      body: "Wear green. No early dismissals after 1:30.",
      time: "Mon",
      unread: false,
      lang: "en",
      replies: [],
    },
    {
      id: "c4",
      source: "admin",
      from: "Front office",
      for: "all",
      title: "Picture day Friday",
      body: "Portraits in the gym at 9:00 on Friday, Oct 24. Wear spirit-day green. Retakes Nov 12.",
      time: "This morning",
      unread: true,
      lang: "en",
      replies: [],
    },
    {
      id: "c5",
      source: "teacher",
      from: "Mr. Patel",
      for: "noah",
      title: "Pumpkin story day",
      body: "Kindergarten visits the library pumpkin display Tuesday at 10:00. Extra socks in the cubby.",
      time: "Today 8:02",
      unread: true,
      lang: "en",
      replies: [],
    },
    {
      id: "c6",
      source: "teacher",
      from: "Coach Rivera",
      for: "samira",
      title: "Algebra quiz Friday",
      body: "Grade 8 quiz Friday. Early dismissal Wednesday for the volleyball away game.",
      time: "Yesterday",
      unread: true,
      lang: "en",
      replies: [],
    },
  ],
  scheduleItems: [
    { id: "s1", source: "admin", for: ["maya", "noah"], day: "Mon", time: "8:40", title: "Assembly", where: "Gym" },
    { id: "s2", source: "teacher", for: "maya", day: "Tue", time: "15:15", title: "Choir", where: "Music room" },
    { id: "s3", source: "teacher", for: "maya", day: "Wed", time: "10:30", title: "Science walk", where: "Meet Room 12" },
    { id: "s4", source: "admin", for: "all", day: "Thu", time: "18:00", title: "Curriculum night", where: "Cafeteria" },
    { id: "s5", source: "admin", for: "all", day: "Fri", time: "9:00", title: "Picture day", where: "Gym" },
    { id: "s6", source: "teacher", for: "noah", day: "Tue", time: "10:00", title: "Pumpkin story", where: "Library" },
    { id: "s7", source: "teacher", for: "samira", day: "Wed", time: "13:30", title: "Volleyball away", where: "Bus loop" },
    { id: "s8", source: "teacher", for: "samira", day: "Fri", time: "15:15", title: "Algebra clinic", where: "Room 28" },
  ],
  docs: [
    { id: "d1", source: "admin", bucket: "school", for: "all", title: "October newsletter", kind: "PDF · 2 pages", unread: true, signed: false, lang: "en", body: "Principal Shah on curriculum night, cafeteria week, and the Route 7 delay. Cedar Hill is K–8.", replies: [] },
    { id: "d2", source: "teacher", bucket: "classroom", for: "maya", title: "Science walk permission", kind: "Form · due Wed", unread: true, signed: false, lang: "en", body: "Walking the creek behind the school Wednesday 10:30–11:30. Sign to confirm Maya can go.", replies: [
      { id: "rd2", from: "parent", name: "Jordan Bowser", lang: "es", text: "Maya puede ir. ¿Llevan agua?", time: "Yesterday" },
    ] },
    { id: "d3", source: "admin", bucket: "school", for: "all", title: "Curriculum night flyer", kind: "PDF", unread: false, signed: false, lang: "en", body: "Thursday 6:00. Childcare in the library. K–8 classrooms present in the cafeteria.", replies: [] },
    { id: "d4", source: "teacher", bucket: "classroom", for: "noah", title: "Pumpkin visit permission", kind: "Form · due Tue", unread: true, signed: false, lang: "en", body: "Kindergarten walks to the library pumpkin display Tuesday 10:00. Sign if Noah can go.", replies: [] },
    { id: "d5", source: "teacher", bucket: "classroom", for: "samira", title: "Athletic travel consent", kind: "Form · due Wed", unread: true, signed: false, lang: "en", body: "Volleyball away game Wednesday. Early dismissal 1:30, return 6:15. Sign for Samira to ride the team bus.", replies: [] },
    { id: "d6", source: "admin", bucket: "fundraiser", for: "all", title: "PTO pizza kits", kind: "Order · due Fri", unread: true, signed: false, lang: "en", body: "Optional pizza kits, $12 each. Pickup Friday 3:30 in the cafeteria. Sign to order one kit.", replies: [] },
    { id: "d7", source: "admin", bucket: "fundraiser", for: "all", title: "Fall walkathon pledge", kind: "Form · due Thu", unread: false, signed: false, lang: "en", body: "K–8 walkathon Friday after picture day. Pledge sheets go to the office. Families can skip if they already gave.", replies: [] },
  ],
  alerts: [
    {
      id: "a1",
      audience: "parent",
      kind: "reminder",
      for: "maya",
      section: "class",
      title: "Library books go back tomorrow",
      body: "Maya’s library day is Tuesday. Pack the two books tonight so they are in the backpack before the bus.",
      when: "Mon 7:00 PM",
      href: "#/class",
      unread: true,
    },
    {
      id: "a2",
      audience: "parent",
      kind: "notice",
      for: "maya",
      section: "docs",
      ref: "d2",
      title: "New classroom document",
      body: "Science walk permission was sent by Ms. Ellison. It still needs a signature.",
      when: "Today 9:20",
      href: "#/docs/d2",
      unread: true,
    },
    {
      id: "a3",
      audience: "parent",
      kind: "notice",
      for: "maya",
      section: "inbox",
      ref: "c1",
      title: "Choir runs late Tuesday",
      body: "Ms. Ellison will keep Maya until 4:00. The late bus note is already with the office.",
      when: "Today 9:14",
      href: "#/inbox/c1",
      unread: true,
    },
    {
      id: "a4",
      audience: "parent",
      kind: "reminder",
      for: ["maya", "noah"],
      section: "bus",
      title: "Route 7 is still late",
      body: "Pickup is still Oak & 3rd. Leave a few extra minutes in the morning.",
      when: "This morning",
      href: "#/bus",
      unread: true,
    },
    {
      id: "a5",
      audience: "parent",
      kind: "reminder",
      for: "noah",
      section: "class",
      title: "Pumpkin story in the morning",
      body: "Noah visits the library pumpkin display Tuesday at 10:00. Extra socks in the cubby.",
      when: "Mon 7:00 PM",
      href: "#/class",
      unread: true,
    },
    {
      id: "a6",
      audience: "parent",
      kind: "notice",
      for: "noah",
      section: "docs",
      ref: "d4",
      title: "New classroom document",
      body: "Pumpkin visit permission was sent by Mr. Patel. Sign if Noah can go.",
      when: "Today 8:05",
      href: "#/docs/d4",
      unread: true,
    },
    {
      id: "a7",
      audience: "parent",
      kind: "reminder",
      for: "samira",
      section: "schedule",
      title: "Early dismissal Wednesday",
      body: "Volleyball away game. Samira leaves at 1:30. Pack a snack and the travel consent.",
      when: "Tue 6:30 PM",
      href: "#/schedule",
      unread: true,
    },
    {
      id: "a8",
      audience: "parent",
      kind: "notice",
      for: "samira",
      section: "docs",
      ref: "d5",
      title: "New classroom document",
      body: "Athletic travel consent was sent by Coach Rivera. Sign so Samira can ride the team bus.",
      when: "Yesterday",
      href: "#/docs/d5",
      unread: true,
    },
    {
      id: "a9",
      audience: "parent",
      kind: "notice",
      for: "all",
      section: "docs",
      ref: "d6",
      title: "New fundraiser",
      body: "PTO pizza kits were added to Documents. Optional, $12, pickup Friday.",
      when: "This morning",
      href: "#/docs/d6",
      unread: true,
    },
    {
      id: "a10",
      audience: "parent",
      kind: "reminder",
      for: "all",
      section: "schedule",
      title: "Picture day Friday",
      body: "Portraits in the gym at 9:00. Spirit-day green. Retakes Nov 12.",
      when: "Thu 6:00 PM",
      href: "#/schedule",
      unread: false,
    },
    {
      id: "a11",
      audience: "teacher",
      kind: "reminder",
      section: "attendance",
      title: "Confirm Priya’s absence",
      body: "Jordan marked nothing. Priya is still absent on Thursday’s roster.",
      when: "Today 8:40",
      href: "#/teach/attendance",
      unread: true,
    },
    {
      id: "a12",
      audience: "teacher",
      kind: "notice",
      section: "docs",
      title: "Family replied on a form",
      body: "Jordan asked if Maya’s science walk group is bringing water.",
      when: "Yesterday",
      href: "#/docs/d2",
      unread: true,
    },
    {
      id: "a13",
      audience: "admin",
      kind: "reminder",
      section: "bus",
      title: "Route 7 delay still live",
      body: "Families on Oak & 3rd should keep seeing the 12-minute late banner.",
      when: "Today 7:10",
      href: "#/bus",
      unread: true,
    },
    {
      id: "a14",
      audience: "admin",
      kind: "notice",
      section: "docs",
      title: "Pizza kits landed in Fundraisers",
      body: "The PTO flyer is on the family board. Four households have not opened it.",
      when: "This morning",
      href: "#/docs/d6",
      unread: true,
    },
    {
      id: "a15",
      audience: "parent",
      kind: "notice",
      for: "all",
      section: "events",
      ref: "e2",
      title: "Halloween dance",
      body: "Friday Oct 31, 6:00 in the gym. Costumes without face masks. Younger siblings stay with a parent.",
      when: "Today 7:40",
      href: "#/events/e2",
      unread: true,
    },
    {
      id: "a18",
      audience: "parent",
      kind: "reminder",
      for: "all",
      section: "fundraise",
      ref: "loto500",
      title: "Loto 500 order form",
      body: "Parents' Committee Loto 500 is open — enter ticket orders online ($20, 500-cap), then pay online or drop off cash or cheques.",
      when: "Today 8:05",
      href: "#/fundraise/loto500",
      unread: true,
    },
    {
      id: "a16",
      audience: "parent",
      kind: "reminder",
      for: "maya",
      section: "events",
      ref: "e4",
      title: "Soccer clinic after school",
      body: "Room 12 clinic Thursday 3:20 on the field. Pickup at the field gate at 4:20, not the bus loop.",
      when: "Thu 7:00 AM",
      href: "#/events/e4",
      unread: true,
    },
    {
      id: "a17",
      audience: "admin",
      kind: "notice",
      section: "events",
      ref: "e2",
      title: "Halloween dance is live",
      body: "Families can RSVP from Events. Concession staff still needs two volunteers.",
      when: "This morning",
      href: "#/events/e2",
      unread: true,
    },
    {
      id: "a18",
      audience: "teacher",
      kind: "notice",
      section: "dismiss",
      title: "Maya is carpool, not Route 7",
      body: "Jordan changed dismissal. Loop A, grey CR-V. Don’t walk her to the bus loop.",
      when: "1:12 PM",
      href: "#/dismiss",
      unread: true,
    },
    {
      id: "a19",
      audience: "admin",
      kind: "reminder",
      section: "dismiss",
      title: "Four live pickup changes",
      body: "Carpool, Kids Club, Bus 4, and an early dentist pickup. Duty board is the source of truth.",
      when: "2:02 PM",
      href: "#/dismiss",
      unread: true,
    },
    {
      id: "a20",
      audience: "parent",
      kind: "notice",
      for: "maya",
      section: "dismiss",
      title: "Carpool today is on the board",
      body: "Room 12 and the carpool line can see Maya is Loop A, not Route 7.",
      when: "1:12 PM",
      href: "#/dismiss",
      unread: false,
    },
  ],
  officeThread: {
    id: "office",
    with: "Front office",
    role: "K–8 office",
    preview: "Attendance notes land here.",
    messages: [
      {
        from: "them",
        lang: "en",
        text: "Attendance notes for this week are on file. Reply if something should be excused.",
      },
    ],
  },
  staffThreads: [
    {
      id: "bowser",
      with: "Jordan Bowser",
      role: "Parent · Maya, Noah, Samira · K–8",
      preview: "Maya can stay for choir — I’ll send the late bus note.",
      messages: [
        { from: "them", lang: "en", text: "Maya had a strong share in science today. She asked if choir runs late on Tuesday." },
        { from: "me", lang: "es", text: "Sí, puede quedarse. Anotaré la salida tarde." },
        { from: "them", lang: "en", text: "Maya can stay for choir — I’ll send the late bus note." },
      ],
    },
  ],
  scan: null,
  sendHomeItems: loadSendHomeItems(),
  weeklyGlances: loadGlances(),
  glanceWeek: "2026-12-07",
  glancePanel: "compose",
  glanceOverride: "",
  glanceExpandId: "",
};

const navByRole = {
  parent: [
    { id: "home", label: "Today", href: "#/" },
    { id: "messages", label: "Messages", href: "#/messages" },
    { id: "attendance", label: "Attendance", href: "#/attendance" },
    {
      id: "life",
      label: "School life",
      href: "#",
      children: [
        { id: "calendar", label: "Calendar", href: "#/calendar", hint: "Week and year schedule" },
        { id: "events", label: "Events", href: "#/events", hint: "Sign-ups and going" },
        { id: "class", label: "Classroom", href: "#/class", hint: "Class feed" },
        { id: "reports", label: "Report cards", href: "#/reports", hint: "Grades" },
      ],
    },
    {
      id: "transit",
      label: "Coming & going",
      href: "#",
      children: [
        { id: "dismiss", label: "Dismissal", href: "#/dismiss", hint: "Pickup plan" },
        { id: "bus", label: "Bus", href: "#/bus", hint: "Route and walk" },
      ],
    },
    {
      id: "buy",
      label: "Buy",
      href: "#",
      children: [
        { id: "lunch", label: "Cafeteria", href: "#/lunch", hint: "Order hot lunch" },
        { id: "store", label: "Store", href: "#/store", hint: "Spirit wear" },
        { id: "fundraise", label: "Fundraise", href: "#/fundraise", hint: "Loto 500 and campaigns" },
      ],
    },
  ],
  teacher: [
    { id: "home", label: "My class", href: "#/" },
    { id: "messages", label: "Families", href: "#/messages" },
    { id: "attendance", label: "Attendance", href: "#/teach/attendance" },
    {
      id: "publish",
      label: "Publish",
      href: "#",
      children: [
        { id: "scan", label: "Send home", href: "#/scan", hint: "Flyer or write it yourself" },
        { id: "class", label: "Activities", href: "#/class", hint: "Class feed" },
        { id: "events", label: "Events", href: "#/events", hint: "Dances, games, fundraisers" },
        { id: "calendar", label: "Calendar", href: "#/calendar", hint: "Week and year schedule" },
      ],
    },
    {
      id: "duty",
      label: "Duty",
      href: "#",
      children: [
        { id: "dismiss", label: "Dismissal", href: "#/dismiss", hint: "Pickup changes" },
        { id: "lunch", label: "Lunch list", href: "#/lunch", hint: "Who ordered today" },
      ],
    },
    { id: "store", label: "Store", href: "#/store" },
  ],
  admin: [
    { id: "home", label: "School", href: "#/" },
    { id: "attendance", label: "Attendance", href: "#/admin/attendance" },
    { id: "scan", label: "Send home", href: "#/scan" },
    { id: "glance", label: "Coup d’œil", href: "#/glance", hint: "Weekly composer" },
    { id: "setup", label: "Setup", href: "#/setup" },
    {
      id: "ops",
      label: "Operations",
      href: "#",
      children: [
        { id: "bus", label: "Buses", href: "#/bus", hint: "Routes and changes" },
        { id: "dismiss", label: "Dismissal", href: "#/dismiss", hint: "Live pickup board" },
        { id: "lunch", label: "Hot lunch menu", href: "#/lunch", hint: "Post this week" },
        { id: "store", label: "Store", href: "#/admin/store", hint: "Inventory and pickups" },
        { id: "fundraise", label: "Fundraise", href: "#/fundraise", hint: "Campaigns and ticket sales" },
        { id: "banking", label: "Banking", href: "#/fundraise/banking", hint: "School payment accounts" },
        { id: "setup-ops", label: "Roster & invites", href: "#/setup", hint: "CSV upload and claim invites" },
      ],
    },
    {
      id: "cal",
      label: "Calendar & events",
      href: "#",
      children: [
        { id: "calendar", label: "Calendar", href: "#/calendar", hint: "Week and year schedule" },
        { id: "events", label: "Events", href: "#/events", hint: "Dances, games, fundraisers" },
      ],
    },
  ],
};

const mvpNavByRole = {
  parent: [
    ["home", "Today", "#/"],
    ["attendance", "Attendance", "#/attendance"],
    ["bus", "Bus", "#/bus"],
    ["messages", "Inbox", "#/inbox"],
    ["calendar", "Schedule", "#/schedule"],
    ["events", "Events", "#/events"],
    ["lunch", "Cafeteria", "#/lunch"],
    ["store", "Store", "#/store"],
    ["docs", "Documents", "#/docs"],
  ],
  teacher: [
    ["home", "Class board", "#/"],
    ["scan", "Send home", "#/scan"],
    ["attendance", "Attendance", "#/teach/attendance"],
    ["messages", "Updates", "#/inbox"],
    ["calendar", "Schedule", "#/schedule"],
    ["events", "Events", "#/events"],
    ["lunch", "Lunch list", "#/lunch"],
    ["store", "Store", "#/store"],
    ["docs", "Documents", "#/docs"],
  ],
  admin: [
    ["home", "School board", "#/"],
    ["scan", "Send home", "#/scan"],
    ["glance", "Coup d’œil", "#/glance"],
    ["attendance", "Attendance", "#/admin/attendance"],
    ["setup", "Setup", "#/setup"],
    ["messages", "Office inbox", "#/inbox"],
    ["calendar", "Schedule", "#/schedule"],
    ["events", "Events", "#/events"],
    ["lunch", "Hot lunch menu", "#/lunch"],
    ["store", "Store", "#/admin/store"],
    ["docs", "Documents", "#/docs"],
  ],
};

const people = {
  parent: { name: "Jordan Bowser", role: "Parent · 3 children · K–8", initials: "JB" },
  teacher: { name: "Alicia Ellison", role: "Teacher · Room 12 · Grade 4", initials: "AE" },
  admin: { name: "Chris Okonkwo", role: "Office · Cedar Hill K–8", initials: "CO" },
};

const LANGS = {
  fr: { name: "French", native: "Français" },
  en: { name: "English", native: "English" },
  zh: { name: "Mandarin", native: "中文" },
  pa: { name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  es: { name: "Spanish", native: "Español" },
};

const BOOK = {
  "Choir runs late Tuesday": {
    fr: "La chorale finit plus tard mardi",
    zh: "周二合唱会延迟结束",
    pa: "ਮੰਗਲਵਾਰ ਗਾਇਕੀ ਮੰਡਲੀ ਦੇਰ ਨਾਲ ਖ਼ਤਮ ਹੋਵੇਗੀ",
    es: "El coro termina más tarde el martes",
  },
  "We’ll keep Maya until 4:00. Late bus note is already with the office.": {
    fr: "Maya reste jusqu’à 16 h. L’avis d’autobus tardif est déjà au bureau.",
    zh: "Maya会留到下午4点。晚班校车通知已发给办公室。",
    pa: "ਮਾਇਆ 4:00 ਤੱਕ ਰਹੇਗੀ। ਦੇਰ ਵਾਲੀ ਬੱਸ ਦੀ ਨੋਟਿਸ ਪਹਿਲਾਂ ਹੀ ਦਫ਼ਤਰ ਵਿਚ ਹੈ।",
    es: "Maya se queda hasta las 4:00. El aviso del autobús tarde ya está en la oficina.",
  },
  "Curriculum night Thursday": {
    fr: "Soirée pédagogique jeudi",
    zh: "周四课程说明会",
    pa: "ਵੀਰਵਾਰ ਪਾਠਕ੍ਰਮ ਰਾਤ",
    es: "Noche de currículo el jueves",
  },
  "Doors at 6:00 in the cafeteria. Room 12 presents at 6:20.": {
    fr: "Ouverture à 18 h à la cafétéria. La classe 12 présente à 18 h 20.",
    zh: "食堂6点开门。12班6:20上场。",
    pa: "ਕੈਫੇਟੇਰੀਆ ਵਿਚ 6:00 ਵਜੇ ਦਰਵਾਜ਼ੇ। ਕਮਰਾ 12 6:20 ਵਜੇ ਪੇਸ਼ ਕਰੇਗਾ।",
    es: "Las puertas abren a las 6:00 en la cafetería. El salón 12 presenta a las 6:20.",
  },
  "Friday is spirit day": {
    fr: "Vendredi, c’est la journée d’esprit scolaire",
    zh: "周五是校园精神日",
    pa: "ਸ਼ੁੱਕਰਵਾਰ ਸਕੂਲ ਰੂਹ ਵਾਲਾ ਦਿਨ ਹੈ",
    es: "El viernes es día de espíritu escolar",
  },
  "Wear green. No early dismissals after 1:30.": {
    fr: "Portez du vert. Pas de départs anticipés après 13 h 30.",
    zh: "请穿绿色。下午1:30后不再提前离校。",
    pa: "ਹਰਾ ਪਹਿਨੋ। 1:30 ਤੋਂ ਬਾਅਦ ਵਹਿਲੀ ਰੁਖਸਤ ਨਹੀਂ।",
    es: "Vistan de verde. No hay salidas tempranas después de la 1:30.",
  },
  "October newsletter": {
    fr: "Infolettre d’octobre",
    zh: "十月校讯",
    pa: "ਅਕਤੂਬਰ ਖ਼ਬਰਨਾਮਾ",
    es: "Boletín de octubre",
  },
  "Principal Shah on curriculum night, cafeteria week, and the Route 7 delay.": {
    fr: "La direction Shah sur la soirée pédagogique, la semaine de cafétéria et le retard de la ligne 7.",
    zh: "Shah校长谈课程说明会、食堂周和第7路校车延误。",
    pa: "ਪ੍ਰਿੰਸੀਪਲ ਸ਼ਾਹ ਪਾਠਕ੍ਰਮ ਰਾਤ, ਕੈਫੇਟੇਰੀਆ ਹਫ਼ਤੇ ਅਤੇ ਰੂਟ 7 ਦੀ ਦੇਰੀ ਬਾਰੇ।",
    es: "La directora Shah sobre la noche de currículo, la semana de cafetería y el retraso de la ruta 7.",
  },
  "Science walk permission": {
    fr: "Autorisation pour la marche scientifique",
    zh: "科学徒步许可",
    pa: "ਵਿਗਿਆਨ ਯਾਤਰਾ ਦੀ ਇਜਾਜ਼ਤ",
    es: "Permiso para la caminata de ciencias",
  },
  "Walking the creek behind the school Wednesday 10:30–11:30. Sign to confirm Maya can go.": {
    fr: "Marche au ruisseau derrière l’école mercredi de 10 h 30 à 11 h 30. Signez pour confirmer que Maya peut y aller.",
    zh: "周三10:30–11:30在学校后面的小溪徒步。请签字确认Maya可以参加。",
    pa: "ਬੁੱਧਵਾਰ 10:30–11:30 ਸਕੂਲ ਪਿੱਛੇ ਨਾਲੇ ਵਿਚ ਯਾਤਰਾ। ਮਾਇਆ ਲਈ ਦਸਤਖ਼ਤ ਕਰੋ।",
    es: "Caminata por el arroyo detrás de la escuela el miércoles de 10:30 a 11:30. Firme para confirmar que Maya puede ir.",
  },
  "Curriculum night flyer": {
    fr: "Affiche de la soirée pédagogique",
    zh: "课程说明会传单",
    pa: "ਪਾਠਕ੍ਰਮ ਰਾਤ ਦਾ ਪਰਚਾ",
    es: "Folleto de la noche de currículo",
  },
  "Thursday 6:00. Childcare in the library. Room 12 on the cafeteria stage at 6:20.": {
    fr: "Jeudi 18 h. Garderie à la bibliothèque. Classe 12 sur la scène de la cafétéria à 18 h 20.",
    zh: "周四6:00。图书馆有托管。12班6:20在食堂舞台。",
    pa: "ਵੀਰਵਾਰ 6:00। ਲਾਇਬ੍ਰੇਰੀ ਵਿਚ ਬਾਲ-ਸੰਭਾਲ। ਕਮਰਾ 12 6:20 ਵਜੇ ਸਟੇਜ 'ਤੇ।",
    es: "Jueves 6:00. Cuidado infantil en la biblioteca. El salón 12 en el escenario de la cafetería a las 6:20.",
  },
  "Maya had a strong share in science today. She asked if choir runs late on Tuesday.": {
    fr: "Maya a très bien participé en sciences aujourd’hui. Elle a demandé si la chorale finit tard mardi.",
    zh: "Maya今天在科学课上发言很好。她问周二合唱会不会拖堂。",
    pa: "ਮਾਇਆ ਅੱਜ ਵਿਗਿਆਨ ਵਿਚ ਚੰਗਾ ਬੋਲੀ। ਉਸ ਨੇ ਪੁੱਛਿਆ ਕਿ ਮੰਗਲਵਾਰ ਗਾਇਕੀ ਦੇਰ ਤੱਕ ਚੱਲੇਗੀ।",
    es: "Maya participó muy bien en ciencias hoy. Preguntó si el coro termina tarde el martes.",
  },
  "Yes, she can stay. I’ll note the late pickup.": {
    fr: "Oui, elle peut rester. Je noterai le départ tardif.",
    zh: "可以，她留下。我会记下晚接。",
    pa: "ਹਾਂ, ਉਹ ਰਹਿ ਸਕਦੀ ਹੈ। ਮੈਂ ਦੇਰ ਨਾਲ ਲੈਣ ਦੀ ਨੋਟ ਕਰਾਂਗਾ।",
    es: "Sí, puede quedarse. Anotaré la salida tarde.",
  },
  "Maya can stay for choir — I’ll send the late bus note.": {
    fr: "Maya peut rester à la chorale — j’enverrai l’avis d’autobus tardif.",
    zh: "Maya可以留到合唱结束——我会发晚班校车通知。",
    pa: "ਮਾਇਆ ਗਾਇਕੀ ਲਈ ਰਹਿ ਸਕਦੀ ਹੈ — ਮੈਂ ਦੇਰ ਵਾਲੀ ਬੱਸ ਦੀ ਨੋਟਿਸ ਭੇਜਾਂਗੀ।",
    es: "Maya puede quedarse al coro — enviaré el aviso del autobús tarde.",
  },
  "Late arrival Wednesday is on the record.": {
    fr: "L’arrivée tardive de mercredi est au dossier.",
    zh: "周三迟到已登记。",
    pa: "ਬੁੱਧਵਾਰ ਦੀ ਦੇਰੀ ਰਿਕਾਰਡ 'ਤੇ ਹੈ।",
    es: "La llegada tarde del miércoles ya está registrada.",
  },
  "We marked Maya late Wednesday at 8:21. Reply if that should be an excused appointment.": {
    fr: "Maya a été notée en retard mercredi à 8 h 21. Répondez s’il s’agissait d’un rendez-vous justifié.",
    zh: "我们登记Maya周三8:21迟到。如属事假请回复。",
    pa: "ਅਸੀਂ ਮਾਇਆ ਨੂੰ ਬੁੱਧਵਾਰ 8:21 ਵਜੇ ਦੇਰ ਲਈ ਨਿਸ਼ਾਨ ਲਾਇਆ। ਜੇ ਇਹ ਮੁਆਫ਼ ਮੁਲਾਕਾਤ ਹੈ ਤਾਂ ਜਵਾਬ ਦਿਓ।",
    es: "Marcamos a Maya tarde el miércoles a las 8:21. Responda si fue una cita justificada.",
  },
  "Does Maya need boots for the walk?": {
    fr: "Maya a-t-elle besoin de bottes pour la marche ?",
    zh: "这次徒步Maya需要穿靴子吗？",
    pa: "ਕੀ ਮਾਇਆ ਨੂੰ ਯਾਤਰਾ ਲਈ ਬੂਟ ਚਾਹੀਦੇ ਹਨ?",
    es: "¿Maya necesita botas para la caminata?",
  },
  "Maya can go. Are they bringing water?": {
    fr: "Maya peut y aller. Apportent-ils de l’eau ?",
    zh: "Maya可以去。会带水吗？",
    pa: "ਮਾਇਆ ਜਾ ਸਕਦੀ ਹੈ। ਕੀ ਉਹ ਪਾਣੀ ਲੈ ਕੇ ਜਾਣਗੇ?",
    es: "Maya puede ir. ¿Llevan agua?",
  },
  "Picture day Friday": {
    fr: "Journée photos vendredi",
    zh: "周五拍照日",
    pa: "ਸ਼ੁੱਕਰਵਾਰ ਫੋਟੋ ਵਾਲਾ ਦਿਨ",
    es: "Día de fotos el viernes",
  },
  "Portraits in the gym at 9:00 on Friday, Oct 24. Wear spirit-day green. Retakes Nov 12.": {
    fr: "Portraits au gymnase à 9 h le vendredi 24 octobre. Portez le vert de la journée d’esprit. Reprises le 12 novembre.",
    zh: "10月24日周五上午9点在体育馆拍照。请穿精神日绿色。补拍11月12日。",
    pa: "ਸ਼ੁੱਕਰਵਾਰ 24 ਅਕਤੂਬਰ 9:00 ਵਜੇ ਜਿਮ ਵਿਚ ਫੋਟੋਆਂ। ਹਰਾ ਪਹਿਨੋ। ਮੁੜ-ਫੋਟੋ 12 ਨਵੰਬਰ।",
    es: "Retratos en el gimnasio a las 9:00 el viernes 24 de octubre. Usen verde de espíritu escolar. Repeticiones el 12 de noviembre.",
  },
  "Picture day": { fr: "Journée photos", zh: "拍照日", pa: "ਫੋਟੋ ਵਾਲਾ ਦਿਨ", es: "Día de fotos" },
  "Sign and return": { fr: "Signer et renvoyer", zh: "签字交回", pa: "ਦਸਤਖ਼ਤ ਕਰਕੇ ਵਾਪਸ", es: "Firmar y devolver" },
  "Signed": { fr: "Signé", zh: "已签", pa: "ਦਸਤਖ਼ਤ ਹੋ ਗਏ", es: "Firmado" },
  "Reply": { fr: "Répondre", zh: "回复", pa: "ਜਵਾਬ", es: "Responder" },
  "Send": { fr: "Envoyer", zh: "发送", pa: "ਭੇਜੋ", es: "Enviar" },
  "Show original": { fr: "Voir l’original", zh: "查看原文", pa: "ਅਸਲ ਵੇਖੋ", es: "Ver original" },
  "Show translation": { fr: "Voir la traduction", zh: "查看译文", pa: "ਅਨੁਵਾਦ ਵੇਖੋ", es: "Ver traducción" },
  "Fall orchard trip": {
    fr: "Sortie au verger d’automne",
    zh: "秋季果园郊游",
    pa: "ਪਤਝੜ ਬਾਗ਼ ਯਾਤਰਾ",
    es: "Excursión al huerto de otoño",
  },
  "Grade 4 visits Suncrest Orchard. $8 covers picking and cider. Signed permission required.": {
    fr: "La 4e année visite le verger Suncrest. 8 $ pour la cueillette et le cidre. Autorisation signée requise.",
    zh: "四年级参观Suncrest果园。8美元含采摘和苹果酒。需签字许可。",
    pa: "ਗ੍ਰੇਡ 4 ਸਨਕ੍ਰੈਸਟ ਬਾਗ਼ ਜਾਵੇਗੀ। $8 ਵਿਚ ਚੁਣਨਾ ਅਤੇ ਸਾਈਡਰ। ਦਸਤਖ਼ਤ ਲਾਜ਼ਮੀ।",
    es: "4º grado visita el huerto Suncrest. $8 cubre recolección y sidra. Se requiere permiso firmado.",
  },
};

[
  ["Board", "Tableau", "看板", "ਬੋਰਡ", "Tablero"],
  ["Notifications", "Avis", "通知", "ਸੂਚਨਾਵਾਂ", "Avisos"],
  ["Inbox", "Boîte de réception", "收件箱", "ਇਨਬਾਕਸ", "Bandeja"],
  ["Schedule", "Horaire", "日程", "ਸਮਾਂ-ਸਾਰਣੀ", "Horario"],
  ["Documents", "Documents", "文件", "ਦਸਤਾਵੇਜ਼", "Documentos"],
  ["Configure", "Régler", "设置", "ਸੰਰਚਨਾ", "Configurar"],
  ["Menu", "Menu", "菜单", "ਮੀਨੂ", "Menú"],
  ["Close menu", "Fermer le menu", "关闭菜单", "ਮੀਨੂ ਬੰਦ ਕਰੋ", "Cerrar menú"],
  ["Today", "Aujourd’hui", "今天", "ਅੱਜ", "Hoy"],
  ["Attendance", "Présences", "出勤", "ਹਾਜ਼ਰੀ", "Asistencia"],
  ["Attendance trends", "Tendances de présence", "出勤趋势", "ਹਾਜ਼ਰੀ ਰੁਝਾਨ", "Tendencias de asistencia"],
  ["Thursday attendance", "Présences du jeudi", "周四出勤", "ਵੀਰਵਾਰ ਹਾਜ਼ਰੀ", "Asistencia del jueves"],
  ["Mark who is in the room. Parent notes stay on the row.", "Marquez qui est en classe. Les notes des parents restent sur la ligne.", "标记谁在教室。家长备注留在该行。", "ਕਮਰੇ ਵਿਚ ਕੌਣ ਹੈ ਮਾਰਕ ਕਰੋ। ਮਾਪਿਆਂ ਦੇ ਨੋਟ ਕਤਾਰ 'ਤੇ ਰਹਿੰਦੇ ਹਨ।", "Marca quién está en el salón. Las notas de padres quedan en la fila."],
  ["In class today", "En classe aujourd’hui", "今日在班", "ਅੱਜ ਕਲਾਸ ਵਿਚ", "En clase hoy"],
  ["Upcoming absences", "Absences à venir", "即将缺勤", "ਆਉਣ ਵਾਲੀ ਗੈਰਹਾਜ਼ਰੀ", "Ausencias próximas"],
  ["No upcoming absences reported for this class.", "Aucune absence à venir pour cette classe.", "本班暂无即将缺勤。", "ਇਸ ਕਲਾਸ ਲਈ ਕੋਈ ਆਉਣ ਵਾਲੀ ਗੈਰਹਾਜ਼ਰੀ ਨਹੀਂ।", "No hay ausencias próximas en esta clase."],
  ["Present", "Présent", "出勤", "ਹਾਜ਼ਰ", "Presente"],
  ["Absent", "Absent", "缺勤", "ਗੈਰਹਾਜ਼ਰ", "Ausente"],
  ["Late", "En retard", "迟到", "ਦੇਰ", "Tarde"],
  ["Marked {name} {status}.", "{name} marqué {status}.", "已将{name}记为{status}。", "{name} ਨੂੰ {status} ਮਾਰਕ ਕੀਤਾ।", "Se marcó a {name} como {status}."],
  ["present in class", "présent en classe", "在班", "ਕਲਾਸ ਵਿਚ ਹਾਜ਼ਰ", "presente en clase"],
  ["absent from class", "absent de la classe", "未到班", "ਕਲਾਸ ਤੋਂ ਗੈਰਹਾਜ਼ਰ", "ausente de clase"],
  ["late to class", "en retard en classe", "迟到", "ਕਲਾਸ ਲਈ ਦੇਰ", "tarde a clase"],
  ["Flags fire when a pattern repeats — every other Monday, most Tuesdays late, a drop in the last two weeks. Filter the window, then export.", "Une alerte se déclenche quand un motif se répète — un lundi sur deux, souvent en retard le mardi, une baisse sur deux semaines. Filtrez, puis exportez.", "模式重复时会标记 — 隔周周一缺勤、多数周二迟到、近两周下降。筛选日期后导出。", "ਜਦੋਂ ਰੁਝਾਨ ਦੁਹਰਾਉਂਦਾ ਹੈ ਫਲੈਗ ਲੱਗਦਾ ਹੈ — ਹਰ ਦੂਜੇ ਸੋਮਵਾਰ, ਜ਼ਿਆਦਾਤਰ ਮੰਗਲਵਾਰ ਲੇਟ, ਪਿਛਲੇ ਦੋ ਹਫ਼ਤਿਆਂ ਵਿਚ ਗਿਰਾਵਟ। ਫਿਲਟਰ ਕਰੋ, ਫਿਰ ਐਕਸਪੋਰਟ।", "Se marca cuando un patrón se repite — un lunes sí y otro no, tardanzas los martes, una baja en dos semanas. Filtre y exporte."],
  ["Live rate for the school or a class, then the students whose weekdays keep repeating.", "Taux en direct pour l’école ou une classe, puis les élèves dont les jours se répètent.", "全校或班级实时出勤率，以及星期几反复缺勤的学生。", "ਸਕੂਲ ਜਾਂ ਕਲਾਸ ਦੀ ਲਾਈਵ ਦਰ, ਫਿਰ ਵਿਦਿਆਰਥੀ ਜਿਨ੍ਹਾਂ ਦੇ ਹਫ਼ਤੇ ਦੇ ਦਿਨ ਦੁਹਰਾਉਂਦੇ ਹਨ।", "Tasa en vivo de la escuela o el salón, y los estudiantes cuyos días se repiten."],
  ["Filter", "Filtrer", "筛选", "ਫਿਲਟਰ", "Filtrar"],
  ["From", "Du", "从", "ਤੋਂ", "Desde"],
  ["To", "Au", "到", "ਤੱਕ", "Hasta"],
  ["Apply dates", "Appliquer les dates", "应用日期", "ਤਾਰੀਖਾਂ ਲਾਗੂ", "Aplicar fechas"],
  ["Export CSV", "Exporter CSV", "导出CSV", "CSV ਐਕਸਪੋਰਟ", "Exportar CSV"],
  ["Attendance CSV downloaded.", "CSV des présences téléchargé.", "出勤CSV已下载。", "ਹਾਜ਼ਰੀ CSV ਡਾਊਨਲੋਡ ਹੋਈ।", "CSV de asistencia descargado."],
  ["Weekly present rate", "Taux de présence par semaine", "每周出勤率", "ਹਫ਼ਤਾਵਾਰੀ ਹਾਜ਼ਰੀ ਦਰ", "Tasa semanal de presente"],
  ["School days", "Jours d’école", "上课日", "ਸਕੂਲ ਦਿਨ", "Días de clase"],
  ["Absences by weekday", "Absences par jour", "按星期缺勤", "ਹਫ਼ਤੇ ਦੇ ਦਿਨ ਅਨੁਸਾਰ ਗੈਰਹਾਜ਼ਰੀ", "Ausencias por día"],
  ["Where patterns hide", "Où les motifs se cachent", "模式藏在这里", "ਰੁਝਾਨ ਇੱਥੇ ਲੁਕਦੇ ਹਨ", "Donde se esconden los patrones"],
  ["Status mix", "Mélange de statuts", "状态构成", "ਸਥਿਤੀ ਮਿਸ਼ਰਣ", "Mezcla de estados"],
  ["marks", "mentions", "条记录", "ਮਾਰਕ", "marcas"],
  ["Pattern flags", "Alertes de motif", "模式标记", "ਰੁਝਾਨ ਫਲੈਗ", "Alertas de patrón"],
  ["Needs a look", "À regarder", "需要关注", "ਵੇਖਣਾ ਚਾਹੀਦਾ", "Requiere revisión"],
  ["None in this window", "Rien dans cette période", "此区间没有", "ਇਸ ਵਿੰਡੋ ਵਿਚ ਕੁਝ ਨਹੀਂ", "Nada en este período"],
  ["No repeating absence or late pattern in this date range.", "Aucun motif d’absence ou de retard dans cette période.", "该日期范围内没有重复缺勤或迟到。", "ਇਸ ਮਿਤੀ ਰੇਂਜ ਵਿਚ ਦੁਹਰਾਈ ਗੈਰਹਾਜ਼ਰੀ ਜਾਂ ਲੇਟ ਨਹੀਂ।", "No hay un patrón de ausencia o tardanza en este rango."],
  ["No days in this range.", "Aucun jour dans cette période.", "此范围内没有日期。", "ਇਸ ਰੇਂਜ ਵਿਚ ਕੋਈ ਦਿਨ ਨਹੀਂ।", "No hay días en este rango."],
  ["Per student", "Par élève", "按学生", "ਵਿਦਿਆਰਥੀ ਅਨੁਸਾਰ", "Por estudiante"],
  ["{name}’s rate", "Taux de {name}", "{name}的出勤率", "{name} ਦੀ ਦਰ", "Tasa de {name}"],
  ["{name} since September", "{name} depuis septembre", "{name}自九月起", "{name} ਸਤੰਬਰ ਤੋਂ", "{name} desde septiembre"],
  ["Room 12 and filtered classes", "Salle 12 et classes filtrées", "12班及筛选班级", "ਕਮਰਾ 12 ਅਤੇ ਫਿਲਟਰ ਕਲਾਸਾਂ", "Salón 12 y clases filtradas"],
  ["Cedar Hill K–8", "Cedar Hill M–8", "Cedar Hill K–8", "Cedar Hill K–8", "Cedar Hill K–8"],
  ["Today’s list", "Liste du jour", "今日名单", "ਅੱਜ ਦੀ ਸੂਚੀ", "Lista de hoy"],
  ["Trends", "Tendances", "趋势", "ਰੁਝਾਨ", "Tendencias"],
  ["Present since September", "Présents depuis septembre", "九月以来出勤", "ਸਤੰਬਰ ਤੋਂ ਹਾਜ਼ਰ", "Presente desde septiembre"],
  ["All grades", "Tous les niveaux", "全部年级", "ਸਾਰੀਆਂ ਗ੍ਰੇਡਾਂ", "Todos los grados"],
  ["All classrooms", "Toutes les salles", "全部教室", "ਸਾਰੀਆਂ ਕਲਾਸਾਂ", "Todos los salones"],
  ["All students", "Tous les élèves", "全部学生", "ਸਾਰੇ ਵਿਦਿਆਰਥੀ", "Todos los estudiantes"],
  ["present", "présents", "出勤", "ਹਾਜ਼ਰ", "presentes"],
  ["absent", "absents", "缺勤", "ਗੈਰਹਾਜ਼ਰ", "ausentes"],
  ["late", "en retard", "迟到", "ਲੇਟ", "tarde"],
  ["Flag", "Alerte", "标记", "ਫਲੈਗ", "Alerta"],
  ["Flags", "Alertes", "标记", "ਫਲੈਗ", "Alertas"],
  ["Student", "Élève", "学生", "ਵਿਦਿਆਰਥੀ", "Estudiante"],
  ["Grade", "Niveau", "年级", "ਗ੍ਰੇਡ", "Grado"],
  ["Report cards", "Bulletins", "成绩单", "ਰਿਪੋਰਟ ਕਾਰਡ", "Boletines"],
  ["Calendar", "Calendrier", "日历", "ਕੈਲੰਡਰ", "Calendario"],
  ["Cafeteria", "Cafétéria", "食堂", "ਕੈਫੇਟੇਰੀਆ", "Cafetería"],
  ["Bus", "Autobus", "校车", "ਬੱਸ", "Autobús"],
  ["Classroom", "Classe", "课堂", "ਕਲਾਸ", "Salón"],
  ["Messages", "Messages", "消息", "ਸੁਨੇਹੇ", "Mensajes"],
  ["School life", "Vie scolaire", "校园生活", "ਸਕੂਲ ਜੀਵਨ", "Vida escolar"],
  ["Coming & going", "Aller-retour", "往返", "ਆਉਣ-ਜਾਣ", "Ida y vuelta"],
  ["Buy", "Acheter", "购买", "ਖ਼ਰੀਦੋ", "Comprar"],
  ["Publish", "Publier", "发布", "ਪ੍ਰਕਾਸ਼ਿਤ", "Publicar"],
  ["Duty", "Service", "值班", "ਡਿਊਟੀ", "Turno"],
  ["Operations", "Opérations", "运营", "ਓਪਰੇਸ਼ਨ", "Operaciones"],
  ["Calendar & events", "Calendrier et événements", "日历与活动", "ਕੈਲੰਡਰ ਤੇ ਈਵੈਂਟ", "Calendario y eventos"],
  ["Calendar, events, classroom, and report cards.", "Calendrier, événements, classe et bulletins.", "日历、活动、课堂和成绩单。", "ਕੈਲੰਡਰ, ਈਵੈਂਟ, ਕਲਾਸ ਅਤੇ ਰਿਪੋਰਟ ਕਾਰਡ।", "Calendario, eventos, salón y boletines."],
  ["Dismissal plans and bus.", "Plans de sortie et autobus.", "放学安排与校车。", "ਛੁੱਟੀ ਯੋਜਨਾ ਅਤੇ ਬੱਸ।", "Planes de salida y autobús."],
  ["Cafeteria and school store.", "Cafétéria et boutique scolaire.", "食堂与学校商店。", "ਕੈਫੇਟੇਰੀਆ ਅਤੇ ਸਕੂਲ ਸਟੋਰ।", "Cafetería y tienda escolar."],
  ["Send home notes, activities, events, and calendar.", "Notes à envoyer, activités, événements et calendrier.", "家校通知、活动、赛事和日历。", "ਘਰ ਭੇਜਣ ਲਈ ਨੋਟ, ਗਤੀਵਿਧੀਆਂ, ਈਵੈਂਟ ਅਤੇ ਕੈਲੰਡਰ।", "Notas para casa, actividades, eventos y calendario."],
  ["Dismissal board and lunch list.", "Tableau de sortie et liste du dîner.", "放学看板与午餐名单。", "ਛੁੱਟੀ ਬੋਰਡ ਅਤੇ ਲੰਚ ਸੂਚੀ।", "Tablero de salida y lista del almuerzo."],
  ["Buses, dismissal, hot lunch, and store.", "Autobus, sortie, dîner chaud et boutique.", "校车、放学、热午餐与商店。", "ਬੱਸਾਂ, ਛੁੱਟੀ, ਗਰਮ ਲੰਚ ਅਤੇ ਸਟੋਰ।", "Autobuses, salida, almuerzo caliente y tienda."],
  ["School calendar and events.", "Calendrier et événements de l’école.", "学校日历与活动。", "ਸਕੂਲ ਕੈਲੰਡਰ ਤੇ ਈਵੈਂਟ।", "Calendario y eventos escolares."],
  ["Week and year schedule", "Horaire de la semaine et de l’année", "周与年日程", "ਹਫ਼ਤਾ ਤੇ ਸਾਲ ਹੋਰਾਰੀ", "Horario semanal y anual"],
  ["Sign-ups and going", "Inscriptions et participation", "报名与参加", "ਰਜਿਸਟਰ ਤੇ ਜਾਣਾ", "Inscripciones y asistencia"],
  ["Class feed", "Fil de classe", "班级动态", "ਕਲਾਸ ਫੀਡ", "Feed del salón"],
  ["Grades", "Notes", "成绩", "ਗ੍ਰੇਡ", "Notas"],
  ["Pickup plan", "Plan de ramassage", "接送计划", "ਪਿਕਅੱਪ ਯੋਜਨਾ", "Plan de recogida"],
  ["Route and walk", "Parcours et marche", "路线与步行", "ਰੂਟ ਤੇ ਤੁਰਨਾ", "Ruta y caminata"],
  ["Order hot lunch", "Commander le dîner chaud", "预订热午餐", "ਗਰਮ ਲੰਚ ਆਰਡਰ", "Pedir almuerzo caliente"],
  ["Spirit wear", "Vêtements d’esprit", "校园服饰", "ਸਪਿਰਿਟ ਪਹਿਰਾਵਾ", "Ropa de espíritu"],
  ["Flyer or write it yourself", "Affiche ou rédiger soi-même", "传单或自行填写", "ਪਰਚਾ ਜਾਂ ਖੁਦ ਲਿਖੋ", "Volante o escríbelo tú"],
  ["Send home", "Envoyer à la maison", "发给家长", "ਘਰ ਭੇਜੋ", "Enviar a casa"],
  ["Parents", "Parents", "家长", "ਮਾਤਾ-ਪਿਤਾ", "Padres"],
  ["Staff only", "Personnel seulement", "仅教职工", "ਸਿਰਫ਼ ਸਟਾਫ", "Solo personal"],
  ["Scan or upload a flyer", "Scanner ou téléverser une affiche", "扫描或上传传单", "ਪਰਚਾ ਸਕੈਨ ਜਾਂ ਅੱਪਲੋਡ", "Escanear o subir un volante"],
  ["Write it yourself", "Rédiger soi-même", "自行填写", "ਖੁਦ ਲਿਖੋ", "Escríbelo tú"],
  ["Who can see this", "Qui peut voir ceci", "谁可以看到", "ਇਹ ਕੌਣ ਵੇਖ ਸਕਦਾ ਹੈ", "Quién puede ver esto"],
  ["Most common — family board and inbox", "Le plus courant — babillard et boîte de réception", "最常见 — 家庭看板和收件箱", "ਸਭ ਤੋਂ ਆਮ — ਪਰਿਵਾਰ ਬੋਰਡ ਤੇ ਇਨਬੌਕਸ", "Lo más común — tablero e bandeja"],
  ["Teachers and admin — not parents", "Enseignants et admin — pas les parents", "教师和管理员 — 不面向家长", "ਅਧਿਆਪਕ ਤੇ ਐਡਮਿਨ — ਮਾਤਾ-ਪਿਤਾ ਨਹੀਂ", "Maestros y admin — no padres"],
  ["From flyer", "Depuis une affiche", "来自传单", "ਪਰਚੇ ਤੋਂ", "Desde volante"],
  ["Written", "Rédigé", "手写", "ਲਿਖਿਆ", "Escrito"],
  ["Send information home.", "Envoyer l’information à la maison.", "把信息发给家长。", "ਜਾਣਕਾਰੀ ਘਰ ਭੇਜੋ।", "Enviar información a casa."],
  ["Scan a backpack flyer or write the note yourself. Most posts go to parents; keep some for staff only.", "Scannez une affiche ou rédigez la note. La plupart vont aux parents; certaines restent au personnel.", "扫描书包传单或自行填写。多数发给家长；部分仅教职工可见。", "ਪਰਚਾ ਸਕੈਨ ਕਰੋ ਜਾਂ ਖੁਦ ਲਿਖੋ। ਜ਼ਿਆਦਾਤਰ ਮਾਤਾ-ਪਿਤਾ ਲਈ; ਕੁਝ ਸਿਰਫ਼ ਸਟਾਫ।", "Escanea un volante o escríbelo. La mayoría va a padres; algunas solo al personal."],
  ["Add what families need — from a paper flyer or a blank form. Limit visibility to teachers and admin when it should stay internal.", "Ajoutez ce dont les familles ont besoin — affiche ou formulaire. Limitez aux enseignants et à l’admin si c’est interne.", "添加家庭需要的信息 — 纸质传单或空白表单。内部信息仅限教师和管理员。", "ਪਰਿਵਾਰਾਂ ਲਈ ਜੋ ਚਾਹੀਦਾ ਹੈ ਉਹ ਜੋੜੋ — ਪਰਚਾ ਜਾਂ ਖਾਲੀ ਫਾਰਮ। ਅੰਦਰੂਨੀ ਲਈ ਸਿਰਫ਼ ਅਧਿਆਪਕ/ਐਡਮਿਨ।", "Añade lo que las familias necesitan — volante o formulario. Limita a maestros y admin si es interno."],
  ["Photo or file — Harbor reads title, date, cost, and consent.", "Photo ou fichier — Harbor lit titre, date, coût et consentement.", "照片或文件 — Harbor 读取标题、日期、费用和同意。", "ਫੋਟੋ ਜਾਂ ਫਾਈਲ — Harbor ਸਿਰਲੇਖ, ਤਾਰੀਖ, ਲਾਗਤ ਤੇ ਸਹਿਮਤੀ ਪੜ੍ਹਦਾ ਹੈ।", "Foto o archivo — Harbor lee título, fecha, costo y consentimiento."],
  ["No flyer — title, body, dates, and an optional attachment.", "Sans affiche — titre, texte, dates et pièce jointe optionnelle.", "无传单 — 标题、正文、日期和可选附件。", "ਬਿਨਾਂ ਪਰਚੇ — ਸਿਰਲੇਖ, ਲਿਖਤ, ਤਾਰੀਖਾਂ ਤੇ ਵਿਕਲਪਕ ਅਟੈਚਮੈਂਟ।", "Sin volante — título, cuerpo, fechas y adjunto opcional."],
  ["Recently sent", "Envoyés récemment", "最近发送", "ਹਾਲ ਹੀ ਭੇਜੇ", "Enviados recientemente"],
  ["Nothing sent home yet.", "Rien d’envoyé pour l’instant.", "尚未发送任何内容。", "ਹਾਲੇ ਕੁਝ ਘਰ ਨਹੀਂ ਭੇਜਿਆ।", "Nada enviado a casa aún."],
  ["All send-home", "Tout l’envoi", "全部家校通知", "ਸਾਰਾ ਘਰ-ਭੇਜ", "Todo lo enviado"],
  ["Snap the backpack flyer.", "Photographiez l’affiche du cartable.", "拍下书包里的传单。", "ਬੈਕਪੈਕ ਵਾਲਾ ਪਰਚਾ ਫੋਟੋ ਕਰੋ।", "Fotografía el volante de la mochila."],
  ["Harbor OCR pulls title, date, cost, and whether families must consent — then you choose parents or staff only.", "L’OCR Harbor lit titre, date, coût et consentement — puis vous choisissez parents ou personnel seulement.", "Harbor OCR 提取标题、日期、费用和是否需同意 — 然后选择家长或仅教职工。", "Harbor OCR ਸਿਰਲੇਖ, ਤਾਰੀਖ, ਲਾਗਤ ਤੇ ਸਹਿਮਤੀ ਪੜ੍ਹਦਾ ਹੈ — ਫਿਰ ਮਾਤਾ-ਪਿਤਾ ਜਾਂ ਸਿਰਫ਼ ਸਟਾਫ ਚੁਣੋ।", "Harbor OCR lee título, fecha, costo y consentimiento — luego eliges padres o solo personal."],
  ["Snap photo", "Prendre une photo", "拍照", "ਫੋਟੋ ਲਵੋ", "Tomar foto"],
  ["Upload photo", "Téléverser une photo", "上传照片", "ਫੋਟੋ ਅੱਪਲੋਡ", "Subir foto"],
  ["What AI reads", "Ce que lit l’IA", "AI 读取内容", "AI ਕੀ ਪੜ੍ਹਦੀ ਹੈ", "Lo que lee la IA"],
  ["Event title, date and time, cost, and permission requirements. You can edit anything before it goes out.", "Titre, date et heure, coût et permissions. Vous pouvez tout modifier avant l’envoi.", "活动标题、日期时间、费用和许可要求。发出前可编辑任何内容。", "ਸਿਰਲੇਖ, ਤਾਰੀਖ ਤੇ ਸਮਾਂ, ਲਾਗਤ ਤੇ ਇਜਾਜ਼ਤ। ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਸੰਪਾਦਨ ਕਰੋ।", "Título, fecha y hora, costo y permisos. Puedes editar antes de enviar."],
  ["Or try another flyer", "Ou essayez une autre affiche", "或试试另一张传单", "ਜਾਂ ਹੋਰ ਪਰਚਾ ਅਜ਼ਮਾਓ", "O prueba otro volante"],
  ["No flyer? Write it yourself", "Pas d’affiche? Rédigez", "没有传单？自行填写", "ਪਰਚਾ ਨਹੀਂ? ਖੁਦ ਲਿਖੋ", "¿Sin volante? Escríbelo"],
  ["Check the extract.", "Vérifiez l’extrait.", "核对提取结果。", "ਐਕਸਟਰੈਕਟ ਚੈੱਕ ਕਰੋ।", "Revisa el extracto."],
  ["Harbor read the paper in a second. Confirm the fields, choose who sees it, then publish.", "Harbor a lu le papier en une seconde. Confirmez, choisissez qui voit, puis publiez.", "Harbor 一秒读完纸张。确认字段、选择可见对象，然后发布。", "Harbor ਨੇ ਇੱਕ ਸਕਿੰਟ ਵਿਚ ਪੜ੍ਹਿਆ। ਖੇਤ ਪੁਸ਼ਟੀ ਕਰੋ, ਦਰਸ਼ਕ ਚੁਣੋ, ਫਿਰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ।", "Harbor leyó el papel en un segundo. Confirma, elige quién ve, y publica."],
  ["Structured from the page", "Structuré depuis la page", "从页面结构化", "ਪੰਨੇ ਤੋਂ ਢਾਂਚਾਬੱਧ", "Estructurado de la página"],
  ["Event title", "Titre de l’événement", "活动标题", "ਈਵੈਂਟ ਸਿਰਲੇਖ", "Título del evento"],
  ["Day", "Jour", "日", "ਦਿਨ", "Día"],
  ["Time", "Heure", "时间", "ਸਮਾਂ", "Hora"],
  ["Where", "Lieu", "地点", "ਥਾਂ", "Dónde"],
  ["Cost", "Coût", "费用", "ਲਾਗਤ", "Costo"],
  ["Permission / consent required", "Permission / consentement requis", "需要许可/同意", "ਇਜਾਜ਼ਤ / ਸਹਿਮਤੀ ਲੋੜੀਂਦੀ", "Permiso / consentimiento requerido"],
  ["What they see", "Ce qu’ils voient", "他们看到的内容", "ਉਹ ਕੀ ਵੇਖਦੇ ਹਨ", "Lo que ven"],
  ["Publish send-home", "Publier l’envoi", "发布家校通知", "ਘਰ-ਭੇਜ ਪ੍ਰਕਾਸ਼ਿਤ", "Publicar envío a casa"],
  ["Write what goes home.", "Rédigez ce qui part à la maison.", "填写要发给家长的内容。", "ਘਰ ਜਾਣ ਵਾਲੀ ਗੱਲ ਲਿਖੋ।", "Escribe lo que va a casa."],
  ["No flyer needed. Add a title, the note, optional dates, and an attachment when you have one.", "Pas d’affiche nécessaire. Ajoutez un titre, la note, des dates optionnelles et une pièce jointe.", "无需传单。添加标题、说明、可选日期和附件。", "ਪਰਚਾ ਲੋੜੀਂਦਾ ਨਹੀਂ। ਸਿਰਲੇਖ, ਨੋਟ, ਵਿਕਲਪਕ ਤਾਰੀਖਾਂ ਤੇ ਅਟੈਚਮੈਂਟ ਜੋੜੋ।", "No hace falta volante. Añade título, nota, fechas opcionales y un adjunto."],
  ["Have a flyer?", "Vous avez une affiche?", "有传单？", "ਪਰਚਾ ਹੈ?", "¿Tienes un volante?"],
  ["Class note", "Note de classe", "班级通知", "ਕਲਾਸ ਨੋਟ", "Nota de clase"],
  ["School note", "Note de l’école", "学校通知", "ਸਕੂਲ ਨੋਟ", "Nota escolar"],
  ["Body", "Texte", "正文", "ਲਿਖਤ", "Cuerpo"],
  ["What should they know?", "Que doivent-ils savoir?", "他们需要知道什么？", "ਉਹਨਾਂ ਨੂੰ ਕੀ ਪਤਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?", "¿Qué deben saber?"],
  ["Starts", "Début", "开始", "ਸ਼ੁਰੂ", "Empieza"],
  ["Ends", "Fin", "结束", "ਖਤਮ", "Termina"],
  ["Attachment", "Pièce jointe", "附件", "ਅਟੈਚਮੈਂਟ", "Adjunto"],
  ["Optional — PDF, photo, or form", "Facultatif — PDF, photo ou formulaire", "可选 — PDF、照片或表格", "ਵਿਕਲਪਕ — PDF, ਫੋਟੋ ਜਾਂ ਫਾਰਮ", "Opcional — PDF, foto o formulario"],
  ["Cancel", "Annuler", "取消", "ਰੱਦ", "Cancelar"],
  ["Turn a flyer into a post", "Transformer une affiche en billet", "把传单变成帖子", "ਪਰਚੇ ਨੂੰ ਪੋਸਟ ਬਣਾਓ", "Convertir un volante en publicación"],
  ["Dances, games, fundraisers", "Danses, matchs, collectes", "舞会、比赛、募捐", "ਡਾਂਸ, ਖੇਡਾਂ, ਫੰਡਰੇਜ਼ਰ", "Bailes, partidos, recaudaciones"],
  ["Pickup changes", "Changements de ramassage", "接送变更", "ਪਿਕਅੱਪ ਬਦਲਾਅ", "Cambios de recogida"],
  ["Who ordered today", "Qui a commandé aujourd’hui", "今日订餐名单", "ਅੱਜ ਕਿਸ ਨੇ ਆਰਡਰ ਕੀਤਾ", "Quién pidió hoy"],
  ["Routes and changes", "Parcours et changements", "路线与变更", "ਰੂਟ ਤੇ ਬਦਲਾਅ", "Rutas y cambios"],
  ["Live pickup board", "Tableau de ramassage en direct", "实时接送看板", "ਲਾਈਵ ਪਿਕਅੱਪ ਬੋਰਡ", "Tablero de recogida en vivo"],
  ["Post this week", "Publier cette semaine", "发布本周菜单", "ਇਸ ਹਫ਼ਤੇ ਪੋਸਟ", "Publicar esta semana"],
  ["Inventory and pickups", "Inventaire et retraits", "库存与取货", "ਇਨਵੈਂਟਰੀ ਤੇ ਪਿਕਅੱਪ", "Inventario y recogidas"],
  ["Home", "Accueil", "首页", "ਘਰ", "Inicio"],
  ["Read in", "Lire en", "阅读语言", "ਪੜ੍ਹੋ", "Leer en"],
  ["Teacher", "Enseignant", "老师", "ਅਧਿਆਪਕ", "Maestro"],
  ["Office", "Bureau", "办公室", "ਦਫ਼ਤਰ", "Oficina"],
  ["New", "Nouveau", "新", "ਨਵਾਂ", "Nuevo"],
  ["Read", "Lu", "已读", "ਪੜ੍ਹਿਆ", "Leído"],
  ["Reminder", "Rappel", "提醒", "ਯਾਦ", "Recordatorio"],
  ["Notification", "Avis", "通知", "ਸੂਚਨਾ", "Aviso"],
  ["Reminders", "Rappels", "提醒", "ਯਾਦਾਂ", "Recordatorios"],
  ["Mark all read", "Tout marquer lu", "全部标为已读", "ਸਭ ਪੜ੍ਹੀਆਂ", "Marcar todo leído"],
  ["None", "Aucun", "无", "ਕੋਈ ਨਹੀਂ", "Ninguno"],
  ["new", "nouveaux", "新", "ਨਵੇਂ", "nuevos"],
  ["School documents", "Documents de l’école", "学校文件", "ਸਕੂਲ ਦਸਤਾਵੇਜ਼", "Documentos escolares"],
  ["Fundraisers", "Collectes", "募捐", "ਫੰਡਰੇਜ਼ਰ", "Recaudaciones"],
  ["From school", "De l’école", "来自学校", "ਸਕੂਲ ਵੱਲੋਂ", "De la escuela"],
  ["This week", "Cette semaine", "本周", "ਇਸ ਹਫ਼ਤੇ", "Esta semana"],
  ["School year", "Année scolaire", "学年", "ਸਕੂਲ ਸਾਲ", "Año escolar"],
  ["Mon–Fri · Cedar Hill K–8", "Lun–ven · Cedar Hill K–8", "周一至周五 · Cedar Hill K–8", "ਸੋਮ–ਸ਼ੁੱਕ · Cedar Hill K–8", "Lun–vie · Cedar Hill K–8"],
  ["Cedar Hill K–8", "Cedar Hill K–8", "Cedar Hill K–8", "Cedar Hill K–8", "Cedar Hill K–8"],
  ["Previous month", "Mois précédent", "上个月", "ਪਿਛਲਾ ਮਹੀਨਾ", "Mes anterior"],
  ["Next month", "Mois suivant", "下个月", "ਅਗਲਾ ਮਹੀਨਾ", "Mes siguiente"],
  ["Month", "Mois", "月份", "ਮਹੀਨਾ", "Mes"],
  ["Close", "Fermer", "关闭", "ਬੰਦ ਕਰੋ", "Cerrar"],
  ["Sat", "Sam", "周六", "ਸ਼ਨਿ", "Sáb"],
  ["Sun", "Dim", "周日", "ਐਤ", "Dom"],
  ["Weekend. No school.", "Fin de semaine. Pas d’école.", "周末。不上学。", "ਹਫ਼ਤੇ ਅੰਤ। ਸਕੂਲ ਨਹੀਂ।", "Fin de semana. No hay escuela."],
  ["A regular school day. Nothing extra is on the calendar.", "Une journée d’école ordinaire. Rien de plus au calendrier.", "普通上课日。日历上没有额外安排。", "ਆਮ ਸਕੂਲ ਦਿਨ। ਕੈਲੰਡਰ 'ਤੇ ਹੋਰ ਕੁਝ ਨਹੀਂ।", "Un día escolar habitual. Nada extra en el calendario."],
  ["Holidays, PD days, and Friday timetables for students and staff.", "Congés, journées pédagogiques et horaires du vendredi pour les élèves et le personnel.", "学生和教职工的假期、教研日和周五课表。", "ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਸਟਾਫ ਲਈ ਛੁੱਟੀਆਂ, ਪੀ.ਡੀ. ਅਤੇ ਸ਼ੁੱਕਰਵਾਰ ਟਾਈਮਟੇਬਲ।", "Vacaciones, días pedagógicos y horario de viernes para estudiantes y personal."],
  ["Holidays and Friday timetables for the whole school. Primary days matter for {primary}. Secondary days matter for {secondary}.", "Congés et horaires du vendredi pour toute l’école. Les jours du primaire concernent {primary}. Les jours du secondaire concernent {secondary}.", "全校假期和周五课表。小学日适用于{primary}。中学日适用于{secondary}。", "ਸਾਰੇ ਸਕੂਲ ਲਈ ਛੁੱਟੀਆਂ ਅਤੇ ਸ਼ੁੱਕਰਵਾਰ ਟਾਈਮਟੇਬਲ। ਪ੍ਰਾਇਮਰੀ {primary} ਲਈ। ਸੈਕੰਡਰੀ {secondary} ਲਈ।", "Vacaciones y horario de viernes para toda la escuela. Los días de primaria aplican a {primary}. Los de secundaria, a {secondary}."],
  ["First day of class", "Première journée de classe", "开学第一天", "ਪਹਿਲਾ ਸਕੂਲ ਦਿਨ", "Primer día de clase"],
  ["Last day of class", "Dernière journée de classe", "学期最后一天", "ਆਖਰੀ ਸਕੂਲ ਦਿਨ", "Último día de clase"],
  ["No class for students or staff", "Aucune classe pour les élèves et le personnel", "学生和教职工均不上课", "ਵਿਦਿਆਰਥੀ ਅਤੇ ਸਟਾਫ ਲਈ ਕਲਾਸ ਨਹੀਂ", "Sin clase para estudiantes ni personal"],
  ["Holiday for all students", "Congé pour tous les élèves", "全体学生放假", "ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਛੁੱਟੀ", "Vacaciones para todos los estudiantes"],
  ["Holiday for primary only", "Congé pour le primaire seulement", "仅小学放假", "ਸਿਰਫ ਪ੍ਰਾਇਮਰੀ ਲਈ ਛੁੱਟੀ", "Vacaciones solo de primaria"],
  ["Holiday for secondary only", "Congé pour le secondaire seulement", "仅中学放假", "ਸਿਰਫ ਸੈਕੰਡਰੀ ਲਈ ਛੁੱਟੀ", "Vacaciones solo de secundaria"],
  ["No classes", "Pas de classe", "不上课", "ਕਲਾਸ ਨਹੀਂ", "Sin clases"],
  ["Friday timetable", "Horaire du vendredi", "周五课表", "ਸ਼ੁੱਕਰਵਾਰ ਟਾਈਮਟੇਬਲ", "Horario de viernes"],
  ["September", "Septembre", "九月", "ਸਤੰਬਰ", "Septiembre"],
  ["October", "Octobre", "十月", "ਅਕਤੂਬਰ", "Octubre"],
  ["November", "Novembre", "十一月", "ਨਵੰਬਰ", "Noviembre"],
  ["December", "Décembre", "十二月", "ਦਸੰਬਰ", "Diciembre"],
  ["January", "Janvier", "一月", "ਜਨਵਰੀ", "Enero"],
  ["February", "Février", "二月", "ਫਰਵਰੀ", "Febrero"],
  ["March", "Mars", "三月", "ਮਾਰਚ", "Marzo"],
  ["April", "Avril", "四月", "ਅਪ੍ਰੈਲ", "Abril"],
  ["May", "Mai", "五月", "ਮਈ", "Mayo"],
  ["June", "Juin", "六月", "ਜੂਨ", "Junio"],
  ["Class holds and office events that change pickup this week.", "Retenues de classe et événements du bureau qui changent le ramassage cette semaine.", "本周影响接送的班级安排和办公室活动。", "ਇਸ ਹਫ਼ਤੇ ਕਲਾਸ ਹੋਲਡ ਅਤੇ ਦਫ਼ਤਰ ਈਵੈਂਟ ਜੋ ਲੈਣਾ ਬਦਲਦੇ ਹਨ।", "Retenciones de clase y eventos de oficina que cambian la recogida esta semana."],
  ["Week, absences, and a note to the office", "La semaine, les absences, et un mot au bureau", "本周出勤，以及给办公室的说明", "ਹਫ਼ਤਾ, ਗੈਰਹਾਜ਼ਰੀ, ਅਤੇ ਦਫ਼ਤਰ ਲਈ ਨੋਟ", "La semana, ausencias y una nota a la oficina"],
  ["See the week", "Voir la semaine", "查看本周", "ਹਫ਼ਤਾ ਵੇਖੋ", "Ver la semana"],
  ["To read or sign", "À lire ou signer", "待读或签字", "ਪੜ੍ਹਨ ਜਾਂ ਦਸਤਖ਼ਤ", "Para leer o firmar"],
  ["To sign", "À signer", "待签", "ਦਸਤਖ਼ਤ ਲਈ", "Por firmar"],
  ["Caught up", "À jour", "已看完", "ਅੱਪ ਟੂ ਡੇਟ", "Al día"],
  ["Nothing waiting", "Rien en attente", "没有待办", "ਕੁਝ ਉਡੀਕ ਵਿਚ ਨਹੀਂ", "Nada pendiente"],
  ["In class", "En classe", "课堂上", "ਕਲਾਸ ਵਿਚ", "En clase"],
  ["Next", "Ensuite", "接下来", "ਅਗਲਾ", "Siguiente"],
  ["Tiles showing", "Tuiles visibles", "显示的卡片", "ਟਾਈਲਾਂ", "Tarjetas visibles"],
  ["New from teacher or office", "Nouveau du prof ou du bureau", "来自老师或办公室", "ਅਧਿਆਪਕ ਜਾਂ ਦਫ਼ਤਰ ਤੋਂ ਨਵਾਂ", "Nuevo del maestro u oficina"],
  ["Catch it tonight, not at the door.", "Attrapez-le ce soir, pas à la porte.", "今晚处理，别等到校门口。", "ਅੱਜ ਰਾਤ ਸੰਭਾਲੋ, ਦਰਵਾਜ਼ੇ 'ਤੇ ਨਹੀਂ।", "Resuélvelo esta noche, no en la puerta."],
  ["The paper pile, digital.", "La pile de papiers, en numérique.", "纸堆，数字化。", "ਕਾਗਜ਼ਾਂ ਦਾ ਢੇਰ, ਡਿਜੀਟਲ।", "La pila de papeles, digital."],
  ["School documents, classroom papers, and fundraisers — split so the backpack isn’t one stack.", "Documents d’école, papiers de classe et collectes — séparés pour que le sac ne soit plus un tas.", "学校文件、课堂材料和募捐分开，书包不再是一堆。", "ਸਕੂਲ, ਕਲਾਸ ਅਤੇ ਫੰਡਰੇਜ਼ਰ ਵੱਖ, ਤਾਂ ਜੋ ਬੈਗ ਇੱਕ ਢੇਰ ਨਾ ਹੋਵੇ।", "Documentos de la escuela, del salón y recaudaciones, separados para que la mochila no sea un montón."],
  ["The week, merged.", "La semaine, fusionnée.", "一周日程，合并。", "ਹਫ਼ਤਾ, ਇਕੱਠਾ।", "La semana, unida."],
  ["Office events and class holds on one calendar so pickup is not a scavenger hunt. Save it to Apple or Google, or print the week.", "Les événements du bureau et de la classe sur un calendrier pour que le ramassage ne soit pas une chasse. Enregistrez-le dans Apple ou Google, ou imprimez la semaine.", "办公室和班级安排在同一日历上，接孩子不用到处找。可存到苹果或谷歌日历，或打印本周。", "ਦਫ਼ਤਰ ਅਤੇ ਕਲਾਸ ਇੱਕ ਕੈਲੰਡਰ 'ਤੇ, ਤਾਂ ਜੋ ਲੈਣਾ ਖੋਜ ਨਾ ਬਣੇ। ਐਪਲ ਜਾਂ ਗੂਗਲ ਵਿਚ ਸੇਵ ਕਰੋ, ਜਾਂ ਛਾਪੋ।", "Eventos de oficina y clase en un calendario para que la recogida no sea una búsqueda. Guárdalo en Apple o Google, o imprime la semana."],
  ["Teacher and office, one inbox.", "Prof et bureau, une boîte.", "老师和办公室，一个收件箱。", "ਅਧਿਆਪਕ ਅਤੇ ਦਫ਼ਤਰ, ਇੱਕ ਇਨਬਾਕਸ।", "Maestro y oficina, una bandeja."],
  ["Tune the board.", "Réglez le tableau.", "调整看板。", "ਬੋਰਡ ਠੀਕ ਕਰੋ।", "Ajusta el tablero."],
  ["Preferred language", "Langue préférée", "首选语言", "ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ", "Idioma preferido"],
  ["Announcements, messages, and backpack documents arrive in this language. Staff still read English.", "Les annonces, messages et documents arrivent dans cette langue. Le personnel lit toujours l’anglais.", "通知、消息和书包文件以该语言送达。教职工仍读英语。", "ਐਲਾਨ, ਸੁਨੇਹੇ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਇਸ ਭਾਸ਼ਾ ਵਿਚ ਆਉਂਦੇ ਹਨ। ਸਟਾਫ ਅੰਗਰੇਜ਼ੀ ਪੜ੍ਹਦਾ ਹੈ।", "Avisos, mensajes y documentos llegan en este idioma. El personal sigue leyendo inglés."],
  ["The school set the default. Hide a tile you don’t need this week.", "L’école a choisi le défaut. Masquez une tuile inutile cette semaine.", "学校设定了默认。可隐藏本周不需要的卡片。", "ਸਕੂਲ ਨੇ ਡਿਫਾਲਟ ਰੱਖਿਆ। ਇਸ ਹਫ਼ਤੇ ਲੋੜ ਨਾ ਹੋਵੇ ਤਾਂ ਟਾਈਲ ਲੁਕਾਓ।", "La escuela eligió el valor inicial. Oculta una tarjeta que no necesites esta semana."],
  ["Direct to teachers", "Directement aux enseignants", "直达老师", "ਸਿੱਧਾ ਅਧਿਆਪਕਾਂ ਨੂੰ", "Directo a maestros"],
  ["Fall report card", "Bulletin d’automne", "秋季成绩单", "ਪਤਝੜ ਰਿਪੋਰਟ ਕਾਰਡ", "Boletín de otoño"],
  ["Tell the office.", "Prévenez le bureau.", "告诉办公室。", "ਦਫ਼ਤਰ ਨੂੰ ਦੱਸੋ।", "Avísele a la oficina."],
  ["Ask my portal", "Demander à mon portail", "问门户", "ਪੋਰਟਲ ਨੂੰ ਪੁੱਛੋ", "Preguntar al portal"],
  ["Week of Oct 13", "Semaine du 13 oct.", "10月13日那一周", "13 ਅਕਤੂਬਰ ਵਾਲਾ ਹਫ਼ਤਾ", "Semana del 13 oct"],
  ["Tap a meal to order. Packed lunch stays the default until you buy.", "Touchez un repas pour commander. Le lunch maison reste par défaut tant que vous n’achetez pas.", "点餐即可订购。不买则默认带饭。", "ਖਰੀਦਣ ਲਈ ਭੋਜਨ ਟੈਪ ਕਰੋ। ਘਰ ਦਾ ਲੰਚ ਡਿਫਾਲਟ ਰਹਿੰਦਾ ਹੈ।", "Toque una comida para pedir. El lunch de casa sigue hasta que compre."],
  ["Walks.", "À pied.", "步行。", "ਤੁਰਕੇ।", "Camina."],
  ["Stops", "Arrêts", "站点", "ਸਟਾਪ", "Paradas"],
  ["To school", "Vers l’école", "去学校", "ਸਕੂਲ ਵੱਲ", "A la escuela"],
  ["From school", "De l’école", "放学", "ਸਕੂਲ ਤੋਂ", "Desde la escuela"],
  ["AM pickup", "Prise en charge AM", "上午上车", "ਸਵੇਰ ਦੀ ਚੜ੍ਹਾਈ", "Recogida AM"],
  ["AM dropoff", "Dépose AM", "上午下车", "ਸਵੇਰ ਦੀ ਉਤਾਰ", "Dejada AM"],
  ["PM pickup", "Prise en charge PM", "下午上车", "ਸ਼ਾਮ ਦੀ ਚੜ੍ਹਾਈ", "Recogida PM"],
  ["PM dropoff", "Dépose PM", "下午下车", "ਸ਼ਾਮ ਦੀ ਉਤਾਰ", "Dejada PM"],
  ["Time", "Heure", "时间", "ਸਮਾਂ", "Hora"],
  ["Stop", "Arrêt", "站点", "ਸਟਾਪ", "Parada"],
  ["Route", "Circuit", "线路", "ਰੂਟ", "Ruta"],
  ["Operator", "Transporteur", "运营商", "ਆਪਰੇਟਰ", "Operador"],
  ["Live map", "Carte en direct", "实时地图", "ਲਾਈਵ ਨਕਸ਼ਾ", "Mapa en vivo"],
  ["On map", "Sur la carte", "地图上", "ਨਕਸ਼ੇ ਤੇ", "En el mapa"],
  ["Live tracking", "Suivi en direct", "实时追踪", "ਲਾਈਵ ਟਰੈਕਿੰਗ", "Seguimiento en vivo"],
  ["{name} dismisses on foot — no district bus seat today.", "{name} sort à pied — pas de place d’autobus du district aujourd’hui.", "{name}步行放学 — 今天没有校车座位。", "{name} ਪੈਦਲ ਜਾਂਦਾ/ਜਾਂਦੀ ਹੈ — ਅੱਜ ਡਿਸਟ੍ਰਿਕਟ ਬੱਸ ਸੀਟ ਨਹੀਂ।", "{name} sale a pie — sin asiento de autobús del distrito hoy."],
  ["min away", "min", "分钟", "ਮਿੰਟ", "min"],
  ["ETA", "Arrivée", "预计到达", "ਪਹੁੰਚ", "ETA"],
  ["Home stop", "Arrêt maison", "家附近站", "ਘਰ ਵਾਲਾ ਸਟਾਪ", "Parada de casa"],
  ["School", "École", "学校", "ਸਕੂਲ", "Escuela"],
  ["Bussed", "Transporté", "乘校车", "ਬੱਸ ਯੋਗ", "Autobús"],
  ["Met at bus", "Accueilli à l’autobus", "有人接车", "ਬੱਸ ਤੇ ਮਿਲਣਾ", "Encontrado en el bus"],
  ["Not met at bus", "Sans accueil à l’autobus", "无人接车", "ਬੱਸ ਤੇ ਨਹੀਂ ਮਿਲਦਾ", "No encontrado en el bus"],
  ["Direction", "Direction", "方向", "ਦਿਸ਼ਾ", "Dirección"],
  ["Bus route map", "Carte du circuit", "校车路线图", "ਬੱਸ ਰੂਟ ਨਕਸ਼ਾ", "Mapa de la ruta"],
  ["Tracking updates every few seconds. Times follow the district feed.", "Le suivi se met à jour toutes les quelques secondes. Les heures suivent le flux du district.", "追踪每隔几秒更新。时间来自学区数据。", "ਟਰੈਕਿੰਗ ਹਰ ਕੁਝ ਸਕਿੰਟ ਬਾਅਦ ਅੱਪਡੇਟ ਹੁੰਦੀ ਹੈ। ਸਮਾਂ ਡਿਸਟ੍ਰਿਕਟ ਫੀਡ ਤੋਂ ਹੈ।", "El seguimiento se actualiza cada pocos segundos. Los horarios siguen el feed del distrito."],
  ["Map unavailable offline.", "Carte indisponible hors ligne.", "离线无法显示地图。", "ਆਫ਼ਲਾਈਨ ਨਕਸ਼ਾ ਉਪਲਬਧ ਨਹੀਂ।", "Mapa no disponible sin conexión."],
  ["{name} · {school} · {eligibility}", "{name} · {school} · {eligibility}", "{name} · {school} · {eligibility}", "{name} · {school} · {eligibility}", "{name} · {school} · {eligibility}"],
  ["Change pickup plans from Dismissal. Maya and Noah still ride Route 7.", "Changez le plan de sortie dans Sortie. Maya et Noah prennent encore le circuit 7.", "请在放学计划中更改接送。Maya 和 Noah 仍乘坐 7 路。", "ਛੁੱਟੀ ਤੋਂ ਪਲਾਨ ਬਦਲੋ। ਮਾਇਆ ਤੇ ਨੋਆ ਹਾਲੇ ਰੂਟ 7 ਤੇ ਹਨ।", "Cambie el plan en Salida. Maya y Noah siguen en la ruta 7."],
  ["Change pickup plans from Dismissal. Maya and Noah still ride Bus 844 and 848.", "Changez le plan de sortie dans Sortie. Maya et Noah prennent encore les autobus 844 et 848.", "请在放学计划中更改接送。Maya 和 Noah 仍乘坐 844 与 848。", "ਛੁੱਟੀ ਤੋਂ ਪਲਾਨ ਬਦਲੋ। ਮਾਇਆ ਤੇ ਨੋਆ ਹਾਲੇ ਬੱਸ 844 ਤੇ 848 ਤੇ ਹਨ।", "Cambie el plan en Salida. Maya y Noah siguen en los buses 844 y 848."],
  ["Bus 844 running 12 minutes late this morning. Pickup still Oak & 3rd.", "L’autobus 844 a 12 minutes de retard ce matin. Arrêt toujours Oak et 3rd.", "844路今早晚点12分钟。上车点仍是Oak与3rd。", "ਬੱਸ 844 ਅੱਜ ਸਵੇਰੇ 12 ਮਿੰਟ ਲੇਟ। ਸਟਾਪ ਹਾਲੇ Oak & 3rd।", "El bus 844 circula 12 minutos tarde esta mañana. La parada sigue en Oak y 3rd."],
  ["Bus 844 / 848", "Autobus 844 / 848", "校车 844 / 848", "ਬੱਸ 844 / 848", "Bus 844 / 848"],
  ["Oak & 3rd", "Oak et 3e", "Oak与3街", "Oak ਅਤੇ 3rd", "Oak y 3.ª"],
  ["Cedar Hill loop", "Boucle Cedar Hill", "Cedar Hill环线", "Cedar Hill ਲੂਪ", "Circuito Cedar Hill"],
  ["Cedar Hill K–8", "Cedar Hill M–8", "Cedar Hill K–8", "Cedar Hill K–8", "Cedar Hill K–8"],
  ["District Transport", "Transport du district", "学区交通", "ਡਿਸਟ੍ਰਿਕਟ ਟਰਾਂਸਪੋਰਟ", "Transporte del distrito"],
  ["Feed", "Fil", "动态", "ਫੀਡ", "Feed"],
  ["On", "Activé", "开", "ਚਾਲੂ", "Activado"],
  ["Hidden", "Masqué", "隐藏", "ਲੁਕਿਆ", "Oculto"],
  ["Open", "Ouvrir", "打开", "ਖੋਲ੍ਹੋ", "Abrir"],
  ["Present", "Présent", "出勤", "ਹਾਜ਼ਰ", "Presente"],
  ["Late", "En retard", "迟到", "ਦੇਰ", "Tarde"],
  ["Absent", "Absent", "缺勤", "ਗੈਰਹਾਜ਼ਰ", "Ausente"],
  ["Left early", "Parti tôt", "早退", "ਛੇਤੀ ਗਿਆ", "Salió temprano"],
  ["Upcoming", "À venir", "即将", "ਆਉਣ ਵਾਲਾ", "Próximo"],
  ["Exceeding", "Dépasse", "超出", "ਵੱਧ", "Supera"],
  ["Meeting", "Réussit", "达标", "ਪੂਰਾ", "Cumple"],
  ["Purchase", "Acheter", "购买", "ਖਰੀਦੋ", "Comprar"],
  ["Purchased · undo", "Acheté · annuler", "已买 · 撤销", "ਖਰੀਦਿਆ · ਵਾਪਸ", "Comprado · deshacer"],
  ["Nothing in this pile.", "Rien dans cette pile.", "这一叠是空的。", "ਇਸ ਢੇਰ ਵਿਚ ਕੁਝ ਨਹੀਂ।", "Nada en este montón."],
  ["Grade 4", "4e année", "四年级", "ਗ੍ਰੇਡ 4", "4.º grado"],
  ["Kindergarten", "Maternelle", "幼儿园", "ਕਿੰਡਰਗਾਰਟਨ", "Kínder"],
  ["Grade 8", "8e année", "八年级", "ਗ੍ਰੇਡ 8", "8.º grado"],
  ["Elementary", "Primaire", "小学", "ਐਲੀਮੈਂਟਰੀ", "Primaria"],
  ["Primary", "Préscolaire", "低年级", "ਪ੍ਰਾਇਮਰੀ", "Inicial"],
  ["Middle school", "Secondaire", "初中", "ਮਿਡਲ ਸਕੂਲ", "Secundaria"],
  ["Assembly", "Assemblée", "集会", "ਅਸੈਂਬਲੀ", "Asamblea"],
  ["Choir", "Chorale", "合唱", "ਗਾਇਕੀ", "Coro"],
  ["Science walk", "Marche scientifique", "科学徒步", "ਵਿਗਿਆਨ ਯਾਤਰਾ", "Caminata de ciencias"],
  ["Curriculum night", "Soirée pédagogique", "课程说明会", "ਪਾਠਕ੍ਰਮ ਰਾਤ", "Noche de currículo"],
  ["Pumpkin story", "Histoire de citrouille", "南瓜故事", "ਕੱਦੂ ਕਹਾਣੀ", "Cuento de calabaza"],
  ["Volleyball away", "Volleyball à l’extérieur", "排球客场", "ਵਾਲੀਬਾਲ ਦੂਰ", "Vóleibol de visita"],
  ["Algebra clinic", "Clinique d’algèbre", "代数辅导", "ਅਲਜਬਰਾ ਕਲਿਨਿਕ", "Clínica de álgebra"],
  ["Gym", "Gymnase", "体育馆", "ਜਿਮ", "Gimnasio"],
  ["Music room", "Salle de musique", "音乐室", "ਸੰਗੀਤ ਕਮਰਾ", "Sala de música"],
  ["Meet Room 12", "Rendez-vous salle 12", "在12班集合", "ਕਮਰਾ 12 'ਤੇ ਮਿਲੋ", "En el salón 12"],
  ["Library", "Bibliothèque", "图书馆", "ਲਾਇਬ੍ਰੇਰੀ", "Biblioteca"],
  ["Bus loop", "Boucle d’autobus", "校车环", "ਬੱਸ ਲੂਪ", "Circuito de buses"],
  ["Room 28", "Salle 28", "28班", "ਕਮਰਾ 28", "Salón 28"],
  ["Cafeteria", "Cafétéria", "食堂", "ਕੈਫੇਟੇਰੀਆ", "Cafetería"],
  ["PDF · 2 pages", "PDF · 2 pages", "PDF · 2页", "PDF · 2 ਪੰਨੇ", "PDF · 2 páginas"],
  ["PDF", "PDF", "PDF", "PDF", "PDF"],
  ["Form · due Wed", "Formulaire · mercredi", "表格 · 周三截止", "ਫਾਰਮ · ਬੁੱਧਵਾਰ", "Formulario · mié"],
  ["Form · due Tue", "Formulaire · mardi", "表格 · 周二截止", "ਫਾਰਮ · ਮੰਗਲਵਾਰ", "Formulario · mar"],
  ["Form · due Thu", "Formulaire · jeudi", "表格 · 周四截止", "ਫਾਰਮ · ਵੀਰਵਾਰ", "Formulario · jue"],
  ["Order · due Fri", "Commande · vendredi", "订单 · 周五截止", "ਆਰਡਰ · ਸ਼ੁੱਕਰਵਾਰ", "Pedido · vie"],
  ["Pumpkin story day", "Journée histoire de citrouille", "南瓜故事日", "ਕੱਦੂ ਕਹਾਣੀ ਦਿਨ", "Día del cuento de calabaza"],
  ["Kindergarten visits the library pumpkin display Tuesday at 10:00. Extra socks in the cubby.", "La maternelle visite l’exposition de citrouilles à la bibliothèque mardi à 10 h. Chaussettes de rechange dans le casier.", "幼儿园周二10点参观图书馆南瓜展。柜子里有备用袜子。", "ਕਿੰਡਰਗਾਰਟਨ ਮੰਗਲਵਾਰ 10:00 ਲਾਇਬ੍ਰੇਰੀ ਕੱਦੂ ਵਿਖਾਵੇ 'ਤੇ ਜਾਂਦਾ ਹੈ। ਐਕਸਟਰਾ ਜੁਰਾਬਾਂ ਕਬੀਨ ਵਿਚ।", "Kínder visita la calabaza de la biblioteca el martes a las 10:00. Calcetas extra en el cubby."],
  ["Algebra quiz Friday", "Quiz d’algèbre vendredi", "周五代数测验", "ਸ਼ੁੱਕਰਵਾਰ ਅਲਜਬਰਾ ਕੁਇਜ਼", "Examen de álgebra el viernes"],
  ["Grade 8 quiz Friday. Early dismissal Wednesday for the volleyball away game.", "Quiz de 8e vendredi. Sortie anticipée mercredi pour le match de volleyball.", "八年级周五测验。周三排球客场提前放学。", "ਗ੍ਰੇਡ 8 ਕੁਇਜ਼ ਸ਼ੁੱਕਰਵਾਰ। ਬੁੱਧਵਾਰ ਵਾਲੀਬਾਲ ਲਈ ਛੇਤੀ ਛੁੱਟੀ।", "Examen de 8.º el viernes. Salida temprana el miércoles por el partido de vóleibol."],
  ["Doors at 6:00 in the cafeteria. K–8 classrooms present in waves.", "Ouverture à 18 h à la cafétéria. Les classes K–8 présentent par vagues.", "食堂6点开门。K–8各班分批上场。", "ਕੈਫੇਟੇਰੀਆ ਵਿਚ 6:00 ਦਰਵਾਜ਼ੇ। K–8 ਕਲਾਸਾਂ ਲਹਿਰਾਂ ਵਿਚ।", "Puertas a las 6:00 en la cafetería. Las clases K–8 presentan por tandas."],
  ["Principal Shah on curriculum night, cafeteria week, and the Route 7 delay. Cedar Hill is K–8.", "La direction Shah sur la soirée pédagogique, la semaine de cafétéria et le retard de la ligne 7. Cedar Hill est K–8.", "Shah校长谈课程说明会、食堂周和第7路延误。Cedar Hill是K–8。", "ਪ੍ਰਿੰਸੀਪਲ ਸ਼ਾਹ ਪਾਠਕ੍ਰਮ ਰਾਤ, ਕੈਫੇਟੇਰੀਆ ਹਫ਼ਤੇ ਅਤੇ ਰੂਟ 7 ਦੀ ਦੇਰੀ ਬਾਰੇ। Cedar Hill K–8 ਹੈ।", "La directora Shah sobre la noche de currículo, la semana de cafetería y el retraso de la ruta 7. Cedar Hill es K–8."],
  ["Thursday 6:00. Childcare in the library. K–8 classrooms present in the cafeteria.", "Jeudi 18 h. Garderie à la bibliothèque. Les classes K–8 présentent à la cafétéria.", "周四6:00。图书馆有托管。K–8各班在食堂呈现。", "ਵੀਰਵਾਰ 6:00। ਲਾਇਬ੍ਰੇਰੀ ਵਿਚ ਬਾਲ-ਸੰਭਾਲ। K–8 ਕੈਫੇਟੇਰੀਆ ਵਿਚ।", "Jueves 6:00. Cuidado infantil en la biblioteca. Las clases K–8 presentan en la cafetería."],
  ["Pumpkin visit permission", "Autorisation visite citrouille", "南瓜参观许可", "ਕੱਦੂ ਯਾਤਰਾ ਇਜਾਜ਼ਤ", "Permiso de visita a la calabaza"],
  ["Kindergarten walks to the library pumpkin display Tuesday 10:00. Sign if Noah can go.", "La maternelle marche jusqu’à l’exposition de citrouilles mardi à 10 h. Signez si Noah peut y aller.", "幼儿园周二10点步行去图书馆南瓜展。请签字确认Noah可以参加。", "ਕਿੰਡਰਗਾਰਟਨ ਮੰਗਲਵਾਰ 10:00 ਲਾਇਬ੍ਰੇਰੀ ਕੱਦੂ ਵਿਖਾਵੇ ਤੁਰਦਾ ਹੈ। ਨੋਆ ਲਈ ਦਸਤਖ਼ਤ ਕਰੋ।", "Kínder camina a la calabaza de la biblioteca el martes a las 10:00. Firme si Noah puede ir."],
  ["Athletic travel consent", "Consentement de déplacement sportif", "体育出行同意书", "ਖੇਡ ਯਾਤਰਾ ਸਹਿਮਤੀ", "Consentimiento de viaje deportivo"],
  ["Volleyball away game Wednesday. Early dismissal 1:30, return 6:15. Sign for Samira to ride the team bus.", "Match de volleyball à l’extérieur mercredi. Sortie 13 h 30, retour 18 h 15. Signez pour que Samira prenne l’autobus de l’équipe.", "周三排球客场。1:30放学，6:15返回。请签字让Samira坐校队车。", "ਬੁੱਧਵਾਰ ਵਾਲੀਬਾਲ ਦੂਰ। 1:30 ਛੁੱਟੀ, 6:15 ਵਾਪਸੀ। ਸਮੀਰਾ ਲਈ ਟੀਮ ਬੱਸ 'ਤੇ ਦਸਤਖ਼ਤ ਕਰੋ।", "Partido de vóleibol el miércoles. Salida 1:30, regreso 6:15. Firme para que Samira tome el bus del equipo."],
  ["PTO pizza kits", "Trousses pizza du CPE", "家委会披萨套装", "PTO ਪੀਜ਼ਾ ਕਿੱਟ", "Kits de pizza del PTO"],
  ["Optional pizza kits, $12 each. Pickup Friday 3:30 in the cafeteria. Sign to order one kit.", "Trousses pizza facultatives, 12 $ chacune. Ramassage vendredi 15 h 30 à la cafétéria. Signez pour en commander une.", "可选披萨套装，每个12美元。周五3:30食堂领取。签字即订一份。", "ਵਿਕਲਪਿਕ ਪੀਜ਼ਾ ਕਿੱਟ, $12। ਸ਼ੁੱਕਰਵਾਰ 3:30 ਕੈਫੇਟੇਰੀਆ। ਇੱਕ ਲਈ ਦਸਤਖ਼ਤ ਕਰੋ।", "Kits de pizza opcionales, $12. Recogida viernes 3:30 en la cafetería. Firme para pedir uno."],
  ["Fall walkathon pledge", "Promesse du walkathon d’automne", "秋季步行筹款承诺", "ਪਤਝੜ ਵਾਕਾਥਾਨ ਵਾਅਦਾ", "Promesa del walkathon de otoño"],
  ["K–8 walkathon Friday after picture day. Pledge sheets go to the office. Families can skip if they already gave.", "Walkathon K–8 vendredi après la journée photos. Les feuilles de promesse vont au bureau. Les familles peuvent passer si elles ont déjà donné.", "K–8步行筹款在拍照日周五之后。承诺表交办公室。已捐家庭可跳过。", "K–8 ਵਾਕਾਥਾਨ ਸ਼ੁੱਕਰਵਾਰ ਫੋਟੋ ਤੋਂ ਬਾਅਦ। ਵਾਅਦਾ ਪੱਤਰ ਦਫ਼ਤਰ। ਜੇ ਪਹਿਲਾਂ ਦਿੱਤਾ ਤਾਂ ਛੱਡ ਸਕਦੇ ਹੋ।", "Walkathon K–8 el viernes después de fotos. Las hojas van a la oficina. Las familias pueden omitir si ya donaron."],
  ["Library books go back tomorrow", "Les livres de bibliothèque reviennent demain", "图书馆的书明天要还", "ਲਾਇਬ੍ਰੇਰੀ ਕਿਤਾਬਾਂ ਕੱਲ੍ਹ ਵਾਪਸ", "Los libros de la biblioteca se devuelven mañana"],
  ["Maya’s library day is Tuesday. Pack the two books tonight so they are in the backpack before the bus.", "Le jour de bibliothèque de Maya est mardi. Mettez les deux livres ce soir dans le sac avant l’autobus.", "Maya的图书馆日是周二。今晚把两本书放进书包，上车前带好。", "ਮਾਇਆ ਦਾ ਲਾਇਬ੍ਰੇਰੀ ਦਿਨ ਮੰਗਲਵਾਰ ਹੈ। ਅੱਜ ਰਾਤ ਦੋ ਕਿਤਾਬਾਂ ਬੈਗ ਵਿਚ ਪਾਓ।", "El día de biblioteca de Maya es martes. Empaca los dos libros esta noche antes del autobús."],
  ["New classroom document", "Nouveau document de classe", "新的课堂文件", "ਨਵਾਂ ਕਲਾਸ ਦਸਤਾਵੇਜ਼", "Nuevo documento del salón"],
  ["Science walk permission was sent by Ms. Ellison. It still needs a signature.", "L’autorisation de marche scientifique a été envoyée par Mme Ellison. Il manque une signature.", "Ellison老师发了科学徒步许可，还需要签字。", "ਮਿਸ ਐਲੀਸਨ ਨੇ ਵਿਗਿਆਨ ਯਾਤਰਾ ਇਜਾਜ਼ਤ ਭੇਜੀ। ਦਸਤਖ਼ਤ ਬਾਕੀ ਹੈ।", "La Sra. Ellison envió el permiso de la caminata. Todavía falta la firma."],
  ["Ms. Ellison will keep Maya until 4:00. The late bus note is already with the office.", "Mme Ellison gardera Maya jusqu’à 16 h. L’avis d’autobus tardif est déjà au bureau.", "Ellison老师会把Maya留到4点。晚班校车通知已在办公室。", "ਮਿਸ ਐਲੀਸਨ ਮਾਇਆ ਨੂੰ 4:00 ਤੱਕ ਰੱਖੇਗੀ। ਦੇਰ ਵਾਲੀ ਬੱਸ ਦੀ ਨੋਟਿਸ ਦਫ਼ਤਰ ਵਿਚ ਹੈ।", "La Sra. Ellison se queda con Maya hasta las 4:00. El aviso del autobús tarde ya está en la oficina."],
  ["Route 7 is still late", "La ligne 7 est encore en retard", "第7路仍然晚点", "ਰੂਟ 7 ਹਾਲੇ ਲੇਟ ਹੈ", "La ruta 7 sigue tarde"],
  ["Pickup is still Oak & 3rd. Leave a few extra minutes in the morning.", "L’arrêt est toujours Oak et 3rd. Partez quelques minutes plus tôt le matin.", "上车点仍是Oak和3rd。早上请提前几分钟。", "ਸਟਾਪ ਹਾਲੇ Oak & 3rd। ਸਵੇਰੇ ਕੁਝ ਮਿੰਟ ਪਹਿਲਾਂ ਨਿਕਲੋ।", "La parada sigue en Oak y 3rd. Salgan unos minutos antes por la mañana."],
  ["Pumpkin story in the morning", "Histoire de citrouille le matin", "早上南瓜故事", "ਸਵੇਰੇ ਕੱਦੂ ਕਹਾਣੀ", "Cuento de calabaza por la mañana"],
  ["Noah visits the library pumpkin display Tuesday at 10:00. Extra socks in the cubby.", "Noah visite l’exposition de citrouilles mardi à 10 h. Chaussettes de rechange dans le casier.", "Noah周二10点去图书馆看南瓜展。柜子里有备用袜子。", "ਨੋਆ ਮੰਗਲਵਾਰ 10:00 ਲਾਇਬ੍ਰੇਰੀ ਕੱਦੂ ਵਿਖਾਵੇ ਤੇ ਜਾਂਦਾ ਹੈ। ਐਕਸਟਰਾ ਜੁਰਾਬਾਂ ਕਬੀਨ ਵਿਚ।", "Noah visita la calabaza de la biblioteca el martes a las 10:00. Hay calcetas extra en el cubby."],
  ["Pumpkin visit permission was sent by Mr. Patel. Sign if Noah can go.", "L’autorisation de visite citrouille a été envoyée par M. Patel. Signez si Noah peut y aller.", "Patel老师发了南瓜参观许可。请签字确认Noah可以去。", "ਮਿਸਟਰ ਪਟੇਲ ਨੇ ਕੱਦੂ ਯਾਤਰਾ ਇਜਾਜ਼ਤ ਭੇਜੀ। ਨੋਆ ਲਈ ਦਸਤਖ਼ਤ ਕਰੋ।", "El Sr. Patel envió el permiso de la calabaza. Firme si Noah puede ir."],
  ["Early dismissal Wednesday", "Sortie anticipée mercredi", "周三提前放学", "ਬੁੱਧਵਾਰ ਛੇਤੀ ਛੁੱਟੀ", "Salida temprana el miércoles"],
  ["Volleyball away game. Samira leaves at 1:30. Pack a snack and the travel consent.", "Match de volleyball à l’extérieur. Samira part à 13 h 30. Préparez une collation et le consentement de déplacement.", "排球客场。Samira 1:30离开。带上零食和出行同意书。", "ਵਾਲੀਬਾਲ ਦੂਰ। ਸਮੀਰਾ 1:30 ਜਾਂਦੀ ਹੈ। ਸਨੈਕ ਅਤੇ ਯਾਤਰਾ ਸਹਿਮਤੀ ਪਾਓ।", "Partido de vóleibol. Samira sale a la 1:30. Empaca un refrigerio y el consentimiento."],
  ["Athletic travel consent was sent by Coach Rivera. Sign so Samira can ride the team bus.", "Le consentement de déplacement a été envoyé par l’entraîneur Rivera. Signez pour que Samira prenne l’autobus de l’équipe.", "Rivera教练发了出行同意书。签字后Samira才能坐校队车。", "ਕੋਚ ਰਿਵੇਰਾ ਨੇ ਯਾਤਰਾ ਸਹਿਮਤੀ ਭੇਜੀ। ਸਮੀਰਾ ਦੀ ਟੀਮ ਬੱਸ ਲਈ ਦਸਤਖ਼ਤ ਕਰੋ।", "El entrenador Rivera envió el consentimiento. Firme para que Samira tome el bus del equipo."],
  ["New fundraiser", "Nouvelle collecte", "新募捐", "ਨਵਾਂ ਫੰਡਰੇਜ਼ਰ", "Nueva recaudación"],
  ["PTO pizza kits were added to Documents. Optional, $12, pickup Friday.", "Les trousses pizza du CPE sont dans Documents. Facultatif, 12 $, ramassage vendredi.", "家委会披萨套装已加入文件。可选，12美元，周五领取。", "PTO ਪੀਜ਼ਾ ਕਿੱਟਾਂ ਦਸਤਾਵੇਜ਼ ਵਿਚ ਹਨ। ਵਿਕਲਪਿਕ, $12, ਸ਼ੁੱਕਰਵਾਰ ਲੈਣਾ।", "Los kits de pizza del PTO están en Documentos. Opcional, $12, recogida el viernes."],
  ["Portraits in the gym at 9:00. Spirit-day green. Retakes Nov 12.", "Portraits au gymnase à 9 h. Vert de la journée d’esprit. Reprises le 12 novembre.", "上午9点体育馆拍照。穿精神日绿色。补拍11月12日。", "9:00 ਜਿਮ ਵਿਚ ਫੋਟੋਆਂ। ਹਰਾ ਪਹਿਨੋ। ਮੁੜ-ਫੋਟੋ 12 ਨਵੰਬਰ।", "Retratos en el gimnasio a las 9:00. Verde de espíritu escolar. Repeticiones el 12 de noviembre."],
  ["Route 7 running 12 minutes late this morning. Pickup still Oak & 3rd.", "La ligne 7 a 12 minutes de retard ce matin. Arrêt toujours Oak et 3rd.", "第7路今早晚点12分钟。上车点仍是Oak与3rd。", "ਰੂਟ 7 ਅੱਜ ਸਵੇਰੇ 12 ਮਿੰਟ ਲੇਟ। ਸਟਾਪ ਹਾਲੇ Oak & 3rd।", "La ruta 7 circula 12 minutos tarde esta mañana. La parada sigue en Oak y 3rd."],
  ["One board for {name}.", "Un tableau pour {name}.", "{name}的一块看板。", "{name} ਲਈ ਇੱਕ ਬੋਰਡ।", "Un tablero para {name}."],
  ["{name}’s day.", "La journée de {name}.", "{name}的一天。", "{name} ਦਾ ਦਿਨ।", "El día de {name}."],
  ["{grade} · {band} with {teacher} in {room}. Cedar Hill is K–8 — switch siblings in the rail.", "{grade} · {band} avec {teacher} dans {room}. Cedar Hill est K–8 — changez d’enfant dans la barre.", "{grade} · {band}，{teacher}，{room}。Cedar Hill是K–8 — 在侧栏切换孩子。", "{grade} · {band} {teacher} {room} ਵਿਚ। Cedar Hill K–8 ਹੈ — ਰੇਲ ਵਿਚ ਬੱਚਾ ਬਦਲੋ।", "{grade} · {band} con {teacher} en {room}. Cedar Hill es K–8 — cambia de hijo en la barra."],
  ["{grade} · {band}. Posts arrive in {lang}. Switch siblings in the rail — Cedar Hill is K–8.", "{grade} · {band}. Les messages arrivent en {lang}. Changez d’enfant dans la barre — Cedar Hill est K–8.", "{grade} · {band}。内容以{lang}送达。在侧栏切换孩子 — Cedar Hill是K–8。", "{grade} · {band}। ਪੋਸਟ {lang} ਵਿਚ ਆਉਂਦੀਆਂ ਹਨ। ਰੇਲ ਵਿਚ ਬੱਚਾ ਬਦਲੋ — Cedar Hill K–8।", "{grade} · {band}. Los avisos llegan en {lang}. Cambia de hijo en la barra — Cedar Hill es K–8."],
  ["{grade} · {band} with {teacher} in {room}. Reminders, notices, and posts arrive in {lang}.", "{grade} · {band} avec {teacher} dans {room}. Rappels, avis et messages arrivent en {lang}.", "{grade} · {band}，{teacher}，{room}。提醒、通知和内容以{lang}送达。", "{grade} · {band} {teacher} {room} ਵਿਚ। ਯਾਦਾਂ, ਸੂਚਨਾਵਾਂ ਅਤੇ ਪੋਸਟ {lang} ਵਿਚ ਆਉਂਦੀਆਂ ਹਨ।", "{grade} · {band} con {teacher} en {room}. Recordatorios, avisos y publicaciones llegan en {lang}."],
  ["See all", "Tout voir", "查看全部", "ਸਭ ਵੇਖੋ", "Ver todo"],
  ["Reminders and new papers for {name}. Library books, early dismissals, and anything that just landed in Documents.", "Rappels et nouveaux papiers pour {name}. Livres de biblio, sorties anticipées, et tout ce qui vient d’arriver dans Documents.", "{name}的提醒和新文件。还书、提前放学，以及刚进文件的材料。", "{name} ਲਈ ਯਾਦਾਂ ਅਤੇ ਨਵੇਂ ਕਾਗਜ਼। ਲਾਇਬ੍ਰੇਰੀ ਕਿਤਾਬਾਂ, ਛੇਤੀ ਛੁੱਟੀ, ਅਤੇ ਦਸਤਾਵੇਜ਼ ਵਿਚ ਨਵਾਂ।", "Recordatorios y papeles nuevos para {name}. Libros, salidas tempranas y lo que acaba de llegar a Documentos."],
  ["Nothing in this pile for {name}.", "Rien dans cette pile pour {name}.", "{name}这一叠是空的。", "{name} ਲਈ ਇਸ ਢੇਰ ਵਿਚ ਕੁਝ ਨਹੀਂ।", "Nada en este montón para {name}."],
  ["See the week, then tell the office if {name} will be absent, late, or leaving early.", "Voyez la semaine, puis dites au bureau si {name} sera absent, en retard ou partira tôt.", "先看本周，再告诉办公室{name}是否缺勤、迟到或早退。", "ਹਫ਼ਤਾ ਵੇਖੋ, ਫਿਰ ਦਫ਼ਤਰ ਨੂੰ ਦੱਸੋ ਜੇ {name} ਗੈਰਹਾਜ਼ਰ, ਦੇਰ ਜਾਂ ਛੇਤੀ ਜਾਵੇਗਾ।", "Vea la semana y avise a la oficina si {name} faltará, llegará tarde o saldrá temprano."],
  ["This goes to attendance and {teacher}. Bus will be skipped if they’re absent.", "Cela va aux présences et à {teacher}. L’autobus sera sauté s’ils sont absents.", "会发给考勤和{teacher}。如果缺勤会跳过校车。", "ਇਹ ਹਾਜ਼ਰੀ ਅਤੇ {teacher} ਕੋਲ ਜਾਂਦਾ ਹੈ। ਗੈਰਹਾਜ਼ਰ ਹੋਣ 'ਤੇ ਬੱਸ ਛੱਡੀ ਜਾਂਦੀ ਹੈ।", "Esto va a asistencia y a {teacher}. El autobús se omite si faltan."],
  ["This goes to attendance and {teacher}. Office will know they walk, not ride.", "Cela va aux présences et à {teacher}. Le bureau saura qu’ils marchent, pas l’autobus.", "会发给考勤和{teacher}。办公室知道他们步行，不坐校车。", "ਇਹ ਹਾਜ਼ਰੀ ਅਤੇ {teacher} ਕੋਲ ਜਾਂਦਾ ਹੈ। ਦਫ਼ਤਰ ਜਾਣਦਾ ਹੈ ਉਹ ਤੁਰਦੇ ਹਨ, ਬੱਸ ਨਹੀਂ।", "Esto va a asistencia y a {teacher}. La oficina sabrá que caminan, no toman el bus."],
  ["{teacher}’s comments for {name}, {grade}. Spring term opens in March.", "Commentaires de {teacher} pour {name}, {grade}. Le trimestre de printemps ouvre en mars.", "{teacher}对{name}（{grade}）的评语。春季学期三月开始。", "{teacher} ਦੀਆਂ ਟਿੱਪਣੀਆਂ {name}, {grade} ਲਈ। ਬਸੰਤ ਮਾਰਚ ਵਿਚ ਖੁੱਲ੍ਹਦਾ ਹੈ।", "Comentarios de {teacher} para {name}, {grade}. El trimestre de primavera abre en marzo."],
  ["{name}’s week at Cedar Hill K–8. Class holds and office events that change pickup.", "La semaine de {name} à Cedar Hill K–8. Les retenues de classe et les événements du bureau qui changent le ramassage.", "{name}在Cedar Hill K–8的一周。会影响接孩子的班级安排和学校活动。", "{name} ਦਾ ਹਫ਼ਤਾ Cedar Hill K–8। ਕਲਾਸ ਅਤੇ ਦਫ਼ਤਰ ਈਵੈਂਟ ਜੋ ਲੈਣ ਨੂੰ ਬਦਲਦੇ ਹਨ।", "La semana de {name} en Cedar Hill K–8. Clases y eventos de oficina que cambian la recogida."],
  ["{name}’s cafeteria week", "Semaine de cafétéria de {name}", "{name}的食堂周", "{name} ਦਾ ਕੈਫੇਟੇਰੀਆ ਹਫ਼ਤਾ", "Semana de cafetería de {name}"],
  ["You write {lang}. {teacher} reads English.", "Vous écrivez en {lang}. {teacher} lit l’anglais.", "你用{lang}写。{teacher}读英语。", "ਤੁਸੀਂ {lang} ਲਿਖਦੇ ਹੋ। {teacher} ਅੰਗਰੇਜ਼ੀ ਪੜ੍ਹਦਾ ਹੈ।", "Escribes en {lang}. {teacher} lee inglés."],
  ["Announcements arrive in {lang}. Replies go back in English.", "Les annonces arrivent en {lang}. Les réponses partent en anglais.", "通知以{lang}送达。回复会变成英语。", "ਐਲਾਨ {lang} ਵਿਚ ਆਉਂਦੇ ਹਨ। ਜਵਾਬ ਅੰਗਰੇਜ਼ੀ ਵਿਚ ਜਾਂਦੇ ਹਨ।", "Los avisos llegan en {lang}. Las respuestas vuelven en inglés."],
  ["Skip the newsletter. Ask in {lang} — Harbor reads the schedule, meal account, and recent announcements.", "Sautez l’infolettre. Demandez en {lang} — Harbor lit l’horaire, le compte repas et les annonces récentes.", "不用翻校讯。用{lang}提问 — Harbor会读日程、餐费账户和近期通知。", "ਖ਼ਬਰਨਾਮਾ ਛੱਡੋ। {lang} ਵਿਚ ਪੁੱਛੋ — Harbor ਸਮਾਂ-ਸਾਰਣੀ, ਭੋਜਨ ਖਾਤਾ ਅਤੇ ਐਲਾਨ ਪੜ੍ਹਦਾ ਹੈ।", "Sáltese el boletín. Pregunte en {lang} — Harbor lee el horario, la cuenta de comidas y los avisos recientes."],
  ["What {room} is making, reading, and trying this week.", "Ce que {room} fabrique, lit et essaie cette semaine.", "{room}本周在做、读和尝试的内容。", "ਇਸ ਹਫ਼ਤੇ {room} ਕੀ ਬਣਾਉਂਦਾ, ਪੜ੍ਹਦਾ ਅਤੇ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ।", "Lo que {room} hace, lee y prueba esta semana."],
  ["{name} is Grade 8 and dismisses at 3:10. No Route 7 seat — Maya and Noah still ride.", "{name} est en 8e et sort à 15 h 10. Pas de place sur la ligne 7 — Maya et Noah y montent encore.", "{name}是八年级，3:10放学。没有7路座位 — Maya和Noah仍坐校车。", "{name} ਗ੍ਰੇਡ 8 ਹੈ ਅਤੇ 3:10 ਛੁੱਟੀ। ਰੂਟ 7 ਸੀਟ ਨਹੀਂ — ਮਾਇਆ ਅਤੇ ਨੋਆ ਹਾਲੇ ਚੜ੍ਹਦੇ ਹਨ।", "{name} está en 8.º y sale a las 3:10. Sin asiento en la ruta 7 — Maya y Noah todavía la toman."],
  ["Harvest pasta", "Pâtes d’automne", "秋收意面", "ਹਾਰਵੈਸਟ ਪਾਸਤਾ", "Pasta de cosecha"],
  ["Bean taco Tuesday", "Tacos aux haricots mardi", "周二豆肉卷", "ਮੰਗਲਵਾਰ ਬੀਨ ਟਾਕੋ", "Tacos de frijol el martes"],
  ["Tomato soup & bun", "Soupe tomate et pain", "番茄汤和面包", "ਟਮਾਟਰ ਸੂਪ ਅਤੇ ਬਨ", "Sopa de tomate y pan"],
  ["Rice bowl", "Bol de riz", "米饭碗", "ਚਾਵਲ ਬਾਊਲ", "Tazón de arroz"],
  ["Cheese pizza", "Pizza au fromage", "奶酪披萨", "ਚੀਜ਼ ਪੀਜ਼ਾ", "Pizza de queso"],
  ["Erosion station", "Station d’érosion", "侵蚀实验台", "ਕਟਾਵ ਸਟੇਸ਼ਨ", "Estación de erosión"],
  ["Fraction pizza", "Pizza des fractions", "分数披萨", "ਭਿੰਨ ਪੀਜ਼ਾ", "Pizza de fracciones"],
  ["Block city", "Ville de blocs", "积木城", "ਬਲਾਕ ਸ਼ਹਿਰ", "Ciudad de bloques"],
  ["Story rug", "Tapis d’histoire", "故事地毯", "ਕਹਾਣੀ ਗਲੀਚਾ", "Alfombra de cuentos"],
  ["Systems clinic", "Clinique des systèmes", "方程组辅导", "ਸਿਸਟਮ ਕਲਿਨਿਕ", "Clínica de sistemas"],
  ["Away game", "Match à l’extérieur", "客场比赛", "ਦੂਰ ਗੇਮ", "Partido de visita"],
  ["Subject", "Matière", "科目", "ਵਿਸ਼ਾ", "Materia"],
  ["Level", "Niveau", "等级", "ਪੱਧਰ", "Nivel"],
  ["Comment", "Commentaire", "评语", "ਟਿੱਪਣੀ", "Comentario"],
  ["Report a change", "Signaler un changement", "报告变更", "ਤਬਦੀਲੀ ਦੱਸੋ", "Reportar un cambio"],
  ["Report absence", "Signaler une absence", "报告缺勤", "ਗੈਰਹਾਜ਼ਰੀ ਦੱਸੋ", "Reportar ausencia"],
  ["Message teacher", "Écrire à l’enseignant", "给老师发消息", "ਅਧਿਆਪਕ ਨੂੰ ਸੁਨੇਹਾ", "Mensaje al maestro"],
  ["See route", "Voir l’itinéraire", "查看路线", "ਰੂਟ ਵੇਖੋ", "Ver ruta"],
  ["Dismissal", "Sortie", "放学", "ਛੁੱਟੀ", "Salida"],
  ["Live change", "Changement en direct", "实时变更", "ਲਾਈਵ ਤਬਦੀਲੀ", "Cambio en vivo"],
  ["Bus update", "Mise à jour autobus", "校车更新", "ਬੱਸ ਅੱਪਡੇਟ", "Actualización del bus"],
  ["Walks home", "Rentre à pied", "步行回家", "ਘਰ ਤੁਰਕੇ", "Camina a casa"],
  ["On the account", "Sur le compte", "已记账", "ਖਾਤੇ 'ਤੇ", "En la cuenta"],
  ["Days present so far", "Jours présents jusqu’ici", "目前出勤天数", "ਹੁਣ ਤੱਕ ਹਾਜ਼ਰ ਦਿਨ", "Días presente hasta ahora"],
  ["Ready to read", "Prêt à lire", "可阅读", "ਪੜ੍ਹਨ ਲਈ ਤਿਆਰ", "Listo para leer"],
  ["Report card", "Bulletin", "成绩单", "ਰਿਪੋਰਟ ਕਾਰਡ", "Boletín"],
  ["Lunch", "Dîner", "午餐", "ਲੰਚ", "Almuerzo"],
  ["still open", "encore ouvert", "仍可点", "ਹਾਲੇ ਖੁੱਲ੍ਹਾ", "aún abierto"],
  ["No holds", "Aucune retenue", "无安排", "ਕੋਈ ਹੋਲਡ ਨਹੀਂ", "Sin retenciones"],
  ["Mon", "Lun", "周一", "ਸੋਮ", "Lun"],
  ["Tue", "Mar", "周二", "ਮੰਗ", "Mar"],
  ["Wed", "Mer", "周三", "ਬੁੱਧ", "Mié"],
  ["Thu", "Jeu", "周四", "ਵੀਰ", "Jue"],
  ["Fri", "Ven", "周五", "ਸ਼ੁੱਕ", "Vie"],
  ["Sat", "Sam", "周六", "ਸ਼ਨਿ", "Sáb"],
  ["Sun", "Dim", "周日", "ਐਤ", "Dom"],
  ["This morning", "Ce matin", "今早", "ਅੱਜ ਸਵੇਰੇ", "Esta mañana"],
  ["Yesterday", "Hier", "昨天", "ਕੱਲ੍ਹ", "Ayer"],
  ["Just now", "À l’instant", "刚刚", "ਹੁਣੇ", "Justo ahora"],
  ["No note", "Aucune note", "无备注", "ਕੋਈ ਨੋਟ ਨਹੀਂ", "Sin nota"],
  ["Ask", "Demander", "提问", "ਪੁੱਛੋ", "Preguntar"],
  ["Export calendar", "Exporter le calendrier", "导出日历", "ਕੈਲੰਡਰ ਐਕਸਪੋਰਟ", "Exportar calendario"],
  ["Apple Calendar", "Calendrier Apple", "苹果日历", "ਐਪਲ ਕੈਲੰਡਰ", "Calendario de Apple"],
  ["Google Calendar", "Calendrier Google", "谷歌日历", "ਗੂਗਲ ਕੈਲੰਡਰ", "Calendario de Google"],
  ["Download .ics", "Télécharger .ics", "下载 .ics", ".ics ਡਾਊਨਲੋਡ", "Descargar .ics"],
  ["Choose Apple Calendar or Google Calendar.", "Choisissez Calendrier Apple ou Google Agenda.", "选择苹果日历或谷歌日历。", "ਐਪਲ ਕੈਲੰਡਰ ਜਾਂ ਗੂਗਲ ਕੈਲੰਡਰ ਚੁਣੋ।", "Elige Calendario de Apple o Google Calendar."],
  ["Print", "Imprimer", "打印", "ਛਾਪੋ", "Imprimir"],
  ["Events", "Événements", "活动", "ਈਵੈਂਟ", "Eventos"],
  ["Dances", "Danses", "舞会", "ਡਾਂਸ", "Bailes"],
  ["Dance", "Danse", "舞会", "ਡਾਂਸ", "Baile"],
  ["Sports", "Sports", "体育", "ਖੇਡਾਂ", "Deportes"],
  ["Sport", "Sport", "体育", "ਖੇਡ", "Deporte"],
  ["Fundraisers", "Collectes", "募捐", "ਫੰਡਰੇਜ਼ਰ", "Recaudaciones"],
  ["Fundraiser", "Collecte", "募捐", "ਫੰਡਰੇਜ਼ਰ", "Recaudación"],
  ["All events", "Tous les événements", "全部活动", "ਸਾਰੇ ਈਵੈਂਟ", "Todos los eventos"],
  ["Coming up", "À venir", "即将到来", "ਆਉਣ ਵਾਲਾ", "Próximos"],
  ["Going", "J’y vais", "参加", "ਜਾ ਰਹੇ ਹਾਂ", "Asistimos"],
  ["Can’t go", "Je ne peux pas", "不去", "ਨਹੀਂ ਜਾ ਸਕਦੇ", "No podemos"],
  ["You’re going", "Vous y allez", "你们会去", "ਤੁਸੀਂ ਜਾ ਰਹੇ ਹੋ", "Van a ir"],
  ["Marked as can’t go", "Marqué comme impossible", "已标为不去", "ਨਹੀਂ ਜਾ ਸਕਦੇ ਲਿਖਿਆ", "Marcado como no van"],
  ["Open the form", "Ouvrir le formulaire", "打开表格", "ਫਾਰਮ ਖੋਲ੍ਹੋ", "Abrir el formulario"],
  ["Add an event", "Ajouter un événement", "添加活动", "ਈਵੈਂਟ ਜੋੜੋ", "Agregar un evento"],
  ["Put on the board", "Mettre au tableau", "放到看板上", "ਬੋਰਡ 'ਤੇ ਪਾਓ", "Poner en el tablero"],
  ["Dances, sports, and fundraisers — one list instead of three flyers.", "Danses, sports et collectes — une liste au lieu de trois affiches.", "舞会、体育和募捐 — 一张清单，不用三张传单。", "ਡਾਂਸ, ਖੇਡਾਂ ਅਤੇ ਫੰਡਰੇਜ਼ਰ — ਤਿੰਨ ਪਰਚਿਆਂ ਦੀ ਥਾਂ ਇੱਕ ਸੂਚੀ।", "Bailes, deportes y recaudaciones — una lista en vez de tres volantes."],
  ["What Cedar Hill is hosting next. RSVP dances and games; fundraisers still live in Documents.", "Ce que Cedar Hill organise ensuite. Confirmez danses et matchs; les collectes restent dans Documents.", "Cedar Hill接下来举办的活动。舞会和比赛可回复；募捐仍在文件里。", "Cedar Hill ਅਗਲੀ ਵਾਰ ਕੀ ਕਰਦਾ ਹੈ। ਡਾਂਸ ਤੇ ਖੇਡਾਂ RSVP; ਫੰਡਰੇਜ਼ਰ ਹਾਲੇ ਦਸਤਾਵੇਜ਼ ਵਿਚ।", "Lo que Cedar Hill organiza después. Confirme bailes y partidos; las recaudaciones siguen en Documentos."],
  ["Nothing in this pile for {name}.", "Rien dans cette pile pour {name}.", "{name}这一叠是空的。", "{name} ਲਈ ਇਸ ਢੇਰ ਵਿਚ ਕੁਝ ਨਹੀਂ।", "Nada en este montón para {name}."],
  ["No events in this pile.", "Aucun événement dans cette pile.", "这一叠没有活动。", "ਇਸ ਢੇਰ ਵਿਚ ਕੋਈ ਈਵੈਂਟ ਨਹੀਂ।", "No hay eventos en este montón."],
  ["Grade 8 fall dance", "Danse d’automne de 8e", "八年级秋季舞会", "ਗ੍ਰੇਡ 8 ਪਤਝੜ ਡਾਂਸ", "Baile de otoño de 8.º"],
  ["Doors at 6:30. No re-entry after 7:15. Pick up at the gym lobby by 8:45. Phones stay in pockets on the floor.", "Ouverture à 18 h 30. Pas de réentrée après 19 h 15. Ramassage au hall du gymnase avant 20 h 45. Les téléphones restent en poche.", "6:30开门。7:15后不得再入。8:45前到体育馆大厅接人。手机放在口袋里。", "6:30 ਦਰਵਾਜ਼ੇ। 7:15 ਤੋਂ ਬਾਅਦ ਵਾਪਸੀ ਨਹੀਂ। 8:45 ਤੱਕ ਜਿਮ ਲਾਬੀ। ਫੋਨ ਜੇਬ ਵਿਚ।", "Puertas a las 6:30. Sin reingreso después de las 7:15. Recogida en el vestíbulo del gimnasio a las 8:45. Los teléfonos se quedan en el bolsillo."],
  ["Halloween dance", "Danse d’Halloween", "万圣节舞会", "ਹੈਲੋਵੀਨ ਡਾਂਸ", "Baile de Halloween"],
  ["Costume-friendly, no masks that cover the face. Concession in the cafeteria. Younger siblings stay with a parent.", "Costumes bienvenus, pas de masques qui couvrent le visage. Cantine à la cafétéria. Les plus jeunes restent avec un parent.", "欢迎服装，勿戴遮脸面具。食堂有小卖部。年幼弟妹须由家长陪同。", "ਪੋਸ਼ਾਕ ਠੀਕ, ਚਿਹਰਾ ਢੱਕਣ ਵਾਲੇ ਮਾਸਕ ਨਹੀਂ। ਕੈਫੇਟੇਰੀਆ ਵਿਚ ਕੈਂਟੀਨ। ਛੋਟੇ ਭੈਣ-ਭਰਾ ਮਾਪਿਆਂ ਨਾਲ।", "Disfraces sí, sin máscaras que cubran la cara. Cantina en la cafetería. Los hermanos menores se quedan con un padre."],
  ["Grade 4 soccer clinic", "Clinique de soccer de 4e", "四年级足球训练", "ਗ੍ਰੇਡ 4 ਸਾਕਰ ਕਲਿਨਿਕ", "Clínica de fútbol de 4.º"],
  ["Optional clinic after school. Cleats or running shoes. Pickup at the field gate at 4:20 — not the bus loop.", "Clinique facultative après l’école. Crampons ou souliers de course. Ramassage à la grille du terrain à 16 h 20 — pas la boucle d’autobus.", "课后可选训练。钉鞋或跑鞋。4:20在球场门口接，不是校车环。", "ਸਕੂਲ ਤੋਂ ਬਾਅਦ ਵਿਕਲਪਿਕ। ਕਲੀਟ ਜਾਂ ਦੌੜ ਜੁੱਤੀ। 4:20 ਮੈਦਾਨ ਗੇਟ — ਬੱਸ ਲੂਪ ਨਹੀਂ।", "Clínica opcional después de clases. Tacos o tenis. Recogida en la portería a las 4:20 — no el circuito de buses."],
  ["Kindergarten fun run", "Course amusante de maternelle", "幼儿园趣味跑", "ਕਿੰਡਰਗਾਰਟਨ ਫਨ ਰਨ", "Carrera divertida de kínder"],
  ["Three loops of the playground path. Wear runners. Families can watch from the fence — no need to sign.", "Trois tours du sentier de la cour. Souliers de course. Les familles peuvent regarder de la clôture — pas besoin de signer.", "绕操场小路三圈。穿跑鞋。家长可在围栏外观看，无需签字。", "ਖੇਡ ਮੈਦਾਨ ਦੇ ਰਾਹ ਦੇ ਤਿੰਨ ਚੱਕਰ। ਦੌੜ ਜੁੱਤੀ। ਪਰਿਵਾਰ ਵਾੜ ਤੋਂ ਵੇਖ ਸਕਦੇ ਹਨ — ਦਸਤਖ਼ਤ ਨਹੀਂ।", "Tres vueltas del sendero del patio. Tenis. Las familias pueden ver desde la reja — no hay que firmar."],
  ["Cedar Hill vs. Oakridge", "Cedar Hill contre Oakridge", "Cedar Hill对Oakridge", "Cedar Hill ਬਨਾਮ Oakridge", "Cedar Hill vs. Oakridge"],
  ["Home basketball opener. Student section in the east bleachers. Doors at 3:40. Walkers stay until a parent arrives.", "Premier match de basketball à domicile. Section élèves dans les gradins est. Ouverture à 15 h 40. Les marcheurs restent jusqu’à l’arrivée d’un parent.", "主场篮球揭幕战。学生坐东看台。3:40开门。步行学生须等家长来接。", "ਘਰੇਲੂ ਬਾਸਕਟਬਾਲ ਪਹਿਲਾ ਮੈਚ। ਵਿਦਿਆਰਥੀ ਪੂਰਬੀ ਬਲੀਚਰ। 3:40 ਦਰਵਾਜ਼ੇ। ਤੁਰਨ ਵਾਲੇ ਮਾਪੇ ਆਉਣ ਤੱਕ ਰਹਿਣ।", "Apertura de básquetbol en casa. Sección estudiantil en las gradas este. Puertas a las 3:40. Quienes caminan esperan a un padre."],
  ["Fri Oct 24 · 6:30–8:30 PM", "Ven 24 oct. · 18 h 30–20 h 30", "10月24日周五 · 下午6:30–8:30", "ਸ਼ੁੱਕ 24 ਅਕਤੂਬਰ · 6:30–8:30 ਵਾਜੇ", "Vie 24 oct · 6:30–8:30 p. m."],
  ["Fri Oct 31 · 6:00–8:00 PM", "Ven 31 oct. · 18 h–20 h", "10月31日周五 · 下午6:00–8:00", "ਸ਼ੁੱਕ 31 ਅਕਤੂਬਰ · 6:00–8:00 ਵਾਜੇ", "Vie 31 oct · 6:00–8:00 p. m."],
  ["Wed Oct 15 · 1:30 PM", "Mer 15 oct. · 13 h 30", "10月15日周三 · 下午1:30", "ਬੁੱਧ 15 ਅਕਤੂਬਰ · 1:30 ਵਾਜੇ", "Mié 15 oct · 1:30 p. m."],
  ["Thu Oct 16 · 3:20 PM", "Jeu 16 oct. · 15 h 20", "10月16日周四 · 下午3:20", "ਵੀਰ 16 ਅਕਤੂਬਰ · 3:20 ਵਾਜੇ", "Jue 16 oct · 3:20 p. m."],
  ["Fri Oct 17 · 10:15 AM", "Ven 17 oct. · 10 h 15", "10月17日周五 · 上午10:15", "ਸ਼ੁੱਕ 17 ਅਕਤੂਬਰ · 10:15 ਵਾਜੇ", "Vie 17 oct · 10:15 a. m."],
  ["Tue Oct 21 · 4:00 PM", "Mar 21 oct. · 16 h", "10月21日周二 · 下午4:00", "ਮੰਗ 21 ਅਕਤੂਬਰ · 4:00 ਵਾਜੇ", "Mar 21 oct · 4:00 p. m."],
  ["Order due Fri · pickup 3:30", "Commande ven. · ramassage 15 h 30", "周五截止 · 3:30领取", "ਸ਼ੁੱਕਰਵਾਰ ਆਰਡਰ · 3:30 ਲੈਣਾ", "Pedido vie · recogida 3:30"],
  ["Fri Oct 24 · after pictures", "Ven 24 oct. · après les photos", "10月24日周五 · 拍照之后", "ਸ਼ੁੱਕ 24 ਅਕਤੂਬਰ · ਫੋਟੋਆਂ ਤੋਂ ਬਾਅਦ", "Vie 24 oct · después de las fotos"],
  ["Field", "Terrain", "球场", "ਮੈਦਾਨ", "Cancha"],
  ["Playground", "Cour", "操场", "ਖੇਡ ਮੈਦਾਨ", "Patio"],
  ["Track", "Piste", "跑道", "ਟਰੈਕ", "Pista"],
  ["Grade 8", "8e année", "八年级", "ਗ੍ਰੇਡ 8", "8.º grado"],
  ["K–8 families", "Familles K–8", "K–8家庭", "K–8 ਪਰਿਵਾਰ", "Familias K–8"],
  ["Grade 8 volleyball", "Volleyball de 8e", "八年级排球", "ਗ੍ਰੇਡ 8 ਵਾਲੀਬਾਲ", "Vóleibol de 8.º"],
  ["Room 12", "Salle 12", "12班", "ਕਮਰਾ 12", "Salón 12"],
  ["Room K2", "Salle K2", "K2班", "ਕਮਰਾ K2", "Salón K2"],
  ["Grade 4–8", "4e à 8e", "四至八年级", "ਗ੍ਰੇਡ 4–8", "4.º a 8.º"],
  ["K–8", "K–8", "K–8", "K–8", "K–8"],
  ["Friday Oct 31, 6:00 in the gym. Costumes without face masks. Younger siblings stay with a parent.", "Vendredi 31 oct. à 18 h au gymnase. Costumes sans masque intégral. Les plus jeunes restent avec un parent.", "10月31日周五晚上6点体育馆。服装勿戴遮脸面具。年幼弟妹须由家长陪同。", "ਸ਼ੁੱਕਰਵਾਰ 31 ਅਕਤੂਬਰ 6:00 ਜਿਮ। ਚਿਹਰਾ ਢੱਕਣ ਵਾਲੇ ਮਾਸਕ ਨਹੀਂ। ਛੋਟੇ ਭੈਣ-ਭਰਾ ਮਾਪਿਆਂ ਨਾਲ।", "Viernes 31 oct, 6:00 en el gimnasio. Disfraces sin máscara que cubra la cara. Los menores se quedan con un padre."],
  ["Room 12 clinic Thursday 3:20 on the field. Pickup at the field gate at 4:20, not the bus loop.", "Clinique de la salle 12 jeudi 15 h 20 sur le terrain. Ramassage à la grille à 16 h 20, pas la boucle d’autobus.", "12班周四3:20球场训练。4:20在球场门口接，不是校车环。", "ਕਮਰਾ 12 ਕਲਿਨਿਕ ਵੀਰਵਾਰ 3:20 ਮੈਦਾਨ। 4:20 ਗੇਟ, ਬੱਸ ਲੂਪ ਨਹੀਂ।", "Clínica del salón 12 el jueves a las 3:20 en la cancha. Recogida en la portería a las 4:20, no el circuito."],
  ["Soccer clinic after school", "Clinique de soccer après l’école", "课后足球训练", "ਸਕੂਲ ਤੋਂ ਬਾਅਦ ਸਾਕਰ ਕਲਿਨਿਕ", "Clínica de fútbol después de clases"],
  ["Halloween dance is live", "La danse d’Halloween est en ligne", "万圣节舞会已发布", "ਹੈਲੋਵੀਨ ਡਾਂਸ ਲਾਈਵ ਹੈ", "El baile de Halloween ya está publicado"],
  ["Families can RSVP from Events. Concession staff still needs two volunteers.", "Les familles confirment dans Événements. Il manque encore deux bénévoles à la cantine.", "家庭可在活动里回复。小卖部还缺两名志愿者。", "ਪਰਿਵਾਰ ਈਵੈਂਟ ਤੋਂ RSVP ਕਰ ਸਕਦੇ ਹਨ। ਕੈਂਟੀਨ ਨੂੰ ਹਾਲੇ ਦੋ ਸੇਵਾਦਾਰ ਚਾਹੀਦੇ ਹਨ।", "Las familias confirman en Eventos. La cantina todavía necesita dos voluntarios."],
  ["Dances, games, and fundraisers in one place", "Danses, matchs et collectes au même endroit", "舞会、比赛和募捐集中一处", "ਡਾਂਸ, ਖੇਡਾਂ ਅਤੇ ਫੰਡਰੇਜ਼ਰ ਇੱਕ ਥਾਂ", "Bailes, partidos y recaudaciones en un solo lugar"],
  ["None upcoming", "Rien à venir", "暂无即将举行", "ਕੋਈ ਆਉਣ ਵਾਲਾ ਨਹੀਂ", "Nada próximo"],
  ["New event", "Nouvel événement", "新活动", "ਨਵਾਂ ਈਵੈਂਟ", "Evento nuevo"],
  ["Category", "Catégorie", "类别", "ਸ਼੍ਰੇਣੀ", "Categoría"],
  ["Title", "Titre", "标题", "ਸਿਰਲੇਖ", "Título"],
  ["When", "Quand", "时间", "ਕਦੋਂ", "Cuándo"],
  ["Where", "Où", "地点", "ਕਿੱਥੇ", "Dónde"],
  ["What families need to know", "Ce que les familles doivent savoir", "家长需要知道的", "ਪਰਿਵਾਰਾਂ ਨੂੰ ਕੀ ਜਾਣਨਾ ਚਾਹੀਦਾ ਹੈ", "Lo que las familias necesitan saber"],
  ["Volleyball away game", "Match de volleyball à l’extérieur", "排球客场", "ਵਾਲੀਬਾਲ ਦੂਰ ਗੇਮ", "Partido de vóleibol de visita"],
  ["Early dismissal 1:30. Team bus back by 6:15. Pack a snack and the athletic travel consent.", "Sortie 13 h 30. Retour de l’autobus à 18 h 15. Préparez une collation et le consentement sportif.", "1:30提前放学。校队车6:15返回。带上零食和出行同意书。", "1:30 ਛੁੱਟੀ। ਟੀਮ ਬੱਸ 6:15 ਵਾਪਸ। ਸਨੈਕ ਅਤੇ ਯਾਤਰਾ ਸਹਿਮਤੀ ਪਾਓ।", "Salida 1:30. El bus del equipo vuelve a las 6:15. Empaca un refrigerio y el consentimiento."],
  ["Optional pizza kits, $12 each. Sign the form in Documents to order. Pickup Friday 3:30 in the cafeteria.", "Trousses pizza facultatives, 12 $ chacune. Signez le formulaire dans Documents. Ramassage vendredi 15 h 30 à la cafétéria.", "可选披萨套装，每个12美元。在文件里签字订购。周五3:30食堂领取。", "ਵਿਕਲਪਿਕ ਪੀਜ਼ਾ ਕਿੱਟ, $12। ਦਸਤਾਵੇਜ਼ ਵਿਚ ਦਸਤਖ਼ਤ ਕਰੋ। ਸ਼ੁੱਕਰਵਾਰ 3:30 ਕੈਫੇਟੇਰੀਆ।", "Kits de pizza opcionales, $12. Firme el formulario en Documentos. Recogida viernes 3:30 en la cafetería."],
  ["Calendar", "Calendrier", "日历", "ਕੈਲੰਡਰ", "Calendario"],
  ["{name}’s hot lunch", "Dîner chaud de {name}", "{name}的热午餐", "{name} ਦਾ ਗਰਮ ਲੰਚ", "Almuerzo caliente de {name}"],
  ["Today is at the top. Order ahead any school day through Friday, Nov 6 — packed lunch stays the default until you check out.", "Aujourd’hui est en haut. Commandez à l’avance jusqu’au vendredi 6 nov. — le lunch maison reste par défaut tant que vous ne payez pas.", "今天排在最前。可预订到11月6日周五的上课日 — 结账前默认带饭。", "ਅੱਜ ਸਿਖਰ 'ਤੇ ਹੈ। 6 ਨਵੰਬਰ ਸ਼ੁੱਕਰਵਾਰ ਤੱਕ ਪਹਿਲਾਂ ਆਰਡਰ — ਭੁਗਤਾਨ ਤੱਕ ਘਰ ਦਾ ਲੰਚ ਡਿਫਾਲਟ।", "Hoy va primero. Pida con anticipación hasta el viernes 6 nov. — el lunch de casa sigue hasta que pague."],
  ["Pick a tray. Packed lunch stays the default. Order another school day through Nov 6 under the menu.", "Choisissez un plateau. Le lunch maison reste le défaut. Commandez un autre jour d’école jusqu’au 6 nov. sous le menu.", "选一份托盘餐。默认仍是带饭。可在菜单下方预订到11月6日的其他上课日。", "ਟਰੇ ਚੁਣੋ। ਘਰ ਦਾ ਲੰਚ ਡਿਫਾਲਟ ਰਹਿੰਦਾ ਹੈ। ਮੀਨੂ ਹੇਠਾਂ 6 ਨਵੰਬਰ ਤੱਕ ਹੋਰ ਸਕੂਲ ਦਿਨ ਆਰਡਰ ਕਰੋ।", "Elige una bandeja. El lunch de casa sigue por defecto. Pida otro día escolar hasta el 6 nov. bajo el menú."],
  ["Add as many as you need. Days through Nov 6 sit beside the menu — packed lunch stays the default.", "Ajoutez autant que vous voulez. Les jours jusqu’au 6 nov. sont à côté du menu — le lunch maison reste le défaut.", "需要几份加几份。11月6日前的日期在菜单旁 — 默认仍是带饭。", "ਜਿੰਨੀਆਂ ਚਾਹੋ ਜੋੜੋ। 6 ਨਵੰਬਰ ਤੱਕ ਦੇ ਦਿਨ ਮੀਨੂ ਕੋਲ ਹਨ — ਘਰ ਦਾ ਲੰਚ ਡਿਫਾਲਟ।", "Agrega las que necesites. Los días hasta el 6 nov. están junto al menú — el lunch de casa sigue por defecto."],
  ["Add as many as you need. Change week under the menu. Packed lunch stays the default.", "Ajoutez autant que vous voulez. Changez de semaine sous le menu. Le lunch maison reste le défaut.", "需要几份加几份。在菜单下切换周次。默认仍是带饭。", "ਜਿੰਨੀਆਂ ਚਾਹੋ ਜੋੜੋ। ਮੀਨੂ ਹੇਠਾਂ ਹਫ਼ਤਾ ਬਦਲੋ। ਘਰ ਦਾ ਲੰਚ ਡਿਫਾਲਟ।", "Agrega las que necesites. Cambia de semana bajo el menú. El lunch de casa sigue por defecto."],
  ["In bag", "Au panier", "已加入", "ਬੈਗ ਵਿਚ", "En la bolsa"],
  ["in bag", "au panier", "已加入", "ਬੈਗ ਵਿਚ", "en la bolsa"],
  ["items", "articles", "项", "ਆਈਟਮ", "artículos"],
  ["Add-on", "Extra", "加项", "ਵਾਧੂ", "Extra"],
  ["Ordered", "Commandé", "已点", "ਆਰਡਰ", "Pedido"],
  ["Through Nov 6", "Jusqu’au 6 nov.", "至11月6日", "6 ਨਵੰਬਰ ਤੱਕ", "Hasta el 6 nov."],
  ["Packed", "Maison", "带饭", "ਘਰ", "Casa"],
  ["Today’s main", "Plat du jour", "今日主餐", "ਅੱਜ ਦਾ ਮੁੱਖ", "Plato de hoy"],
  ["Pick one", "Choisissez-en un", "选一份", "ਇੱਕ ਚੁਣੋ", "Elige uno"],
  ["Add-ons", "Extras", "加餐", "ਵਾਧੂ", "Complementos"],
  ["Beverage", "Boisson", "饮料", "ਪੀਣ ਵਾਲਾ", "Bebida"],
  ["Pick a main first. Then add a salad, beverage, or dessert.", "Choisissez d’abord un plat. Ensuite, ajoutez une salade, une boisson ou un dessert.", "请先选主餐，再加沙拉、饮料或甜点。", "ਪਹਿਲਾਂ ਮੁੱਖ ਚੁਣੋ। ਫਿਰ ਸਲਾਦ, ਪੀਣ ਵਾਲਾ ਜਾਂ ਮਿਠਾਈ ਜੋੜੋ।", "Elige primero un plato. Luego añade ensalada, bebida o postre."],
  ["Order another day", "Commander un autre jour", "预订其他日期", "ਹੋਰ ਦਿਨ ਆਰਡਰ", "Pedir otro día"],
  ["Packed lunch", "Lunch maison", "带饭", "ਘਰ ਦਾ ਲੰਚ", "Lunch de casa"],
  ["Nothing charged for this day", "Rien n’est facturé pour ce jour", "这一天不收费", "ਇਸ ਦਿਨ ਕੁਝ ਚਾਰਜ ਨਹੀਂ", "Nada cobrado este día"],
  ["Includes milk", "Comprend le lait", "含牛奶", "ਦੁੱਧ ਸ਼ਾਮਲ", "Incluye leche"],
  ["Previous week", "Semaine précédente", "上周", "ਪਿਛਲਾ ਹਫ਼ਤਾ", "Semana anterior"],
  ["Next week", "Semaine suivante", "下周", "ਅਗਲਾ ਹਫ਼ਤਾ", "Semana siguiente"],
  ["Hot lunch", "Dîner chaud", "热午餐", "ਗਰਮ ਲੰਚ", "Almuerzo caliente"],
  ["Order ahead", "Commander à l’avance", "提前点餐", "ਪਹਿਲਾਂ ਆਰਡਰ", "Pedir con anticipación"],
  ["Main", "Plat principal", "主餐", "ਮੁੱਖ", "Plato principal"],
  ["Sandwich", "Sandwich", "三明治", "ਸੈਂਡਵਿਚ", "Sándwich"],
  ["Sandwiches", "Sandwichs", "三明治", "ਸੈਂਡਵਿਚ", "Sándwiches"],
  ["Salad", "Salade", "沙拉", "ਸਲਾਦ", "Ensalada"],
  ["Drink", "Boisson", "饮料", "ਪੀਣ ਵਾਲਾ", "Bebida"],
  ["Dessert", "Dessert", "甜点", "ਮਿਠਾਈ", "Postre"],
  ["View cart", "Voir le panier", "查看购物车", "ਕਾਰਟ ਵੇਖੋ", "Ver carrito"],
  ["Cart", "Panier", "购物车", "ਕਾਰਟ", "Carrito"],
  ["Cart is empty", "Le panier est vide", "购物车是空的", "ਕਾਰਟ ਖਾਲੀ ਹੈ", "El carrito está vacío"],
  ["Add mains, sandwiches, drinks, or dessert for today or any day still open.", "Ajoutez plats, sandwichs, boissons ou dessert pour aujourd’hui ou un jour encore ouvert.", "为今天或仍开放的日期添加主餐、三明治、饮料或甜点。", "ਅੱਜ ਜਾਂ ਖੁੱਲ੍ਹੇ ਦਿਨ ਲਈ ਮੁੱਖ, ਸੈਂਡਵਿਚ, ਪੀਣ ਵਾਲਾ ਜਾਂ ਮਿਠਾਈ ਜੋੜੋ।", "Agregue platos, sándwiches, bebidas o postre para hoy o un día aún abierto."],
  ["Back to menu", "Retour au menu", "返回菜单", "ਮੀਨੂ 'ਤੇ ਵਾਪਸ", "Volver al menú"],
  ["Hot lunch for {name}. Packed days stay packed until you pay.", "Dîner chaud pour {name}. Les jours en lunch maison le restent tant que vous ne payez pas.", "{name}的热午餐。付款前带饭日仍带饭。", "{name} ਲਈ ਗਰਮ ਲੰਚ। ਭੁਗਤਾਨ ਤੱਕ ਘਰ ਦਾ ਲੰਚ ਰਹਿੰਦਾ ਹੈ।", "Almuerzo caliente para {name}. Los días de lunch de casa siguen hasta que pague."],
  ["Due today", "À payer", "应付", "ਅੱਜ ਬਕਾਇਆ", "A pagar"],
  ["each", "l’unité", "每份", "ਹਰੇਕ", "c/u"],
  ["Keep shopping", "Continuer", "继续选购", "ਖਰੀਦਦਾਰੀ ਜਾਰੀ", "Seguir comprando"],
  ["Check out", "Payer", "结账", "ਚੈਕ ਆਊਟ", "Pagar"],
  ["Pay", "Payer", "支付", "ਭੁਗਤਾਨ", "Pagar"],
  ["Demo checkout — Harbor does not charge a real card. Apple Pay and Google Pay succeed in this prototype.", "Paiement démo — Harbor ne débite pas une vraie carte. Apple Pay et Google Pay réussissent dans ce prototype.", "演示结账 — Harbor不会从真实卡扣款。此原型中Apple Pay和Google Pay会成功。", "ਡੈਮੋ ਚੈਕਆਊਟ — Harbor ਅਸਲ ਕਾਰਡ ਨਹੀਂ ਕੱਟਦਾ। ਇਸ ਪ੍ਰੋਟੋਟਾਈਪ ਵਿਚ Apple Pay ਅਤੇ Google Pay ਠੀਕ ਹਨ।", "Pago de prueba — Harbor no cobra una tarjeta real. Apple Pay y Google Pay se confirman en este prototipo."],
  ["Payment method", "Mode de paiement", "支付方式", "ਭੁਗਤਾਨ ਢੰਗ", "Método de pago"],
  ["Apple Pay", "Apple Pay", "Apple Pay", "Apple Pay", "Apple Pay"],
  ["Google Pay", "Google Pay", "Google Pay", "Google Pay", "Google Pay"],
  ["Credit card", "Carte de crédit", "信用卡", "ਕ੍ਰੈਡਿਟ ਕਾਰਡ", "Tarjeta de crédito"],
  ["Family account", "Compte famille", "家庭账户", "ਪਰਿਵਾਰ ਖਾਤਾ", "Cuenta familiar"],
  ["Name on card", "Nom sur la carte", "持卡人姓名", "ਕਾਰਡ 'ਤੇ ਨਾਮ", "Nombre en la tarjeta"],
  ["Card number", "Numéro de carte", "卡号", "ਕਾਰਡ ਨੰਬਰ", "Número de tarjeta"],
  ["Expiry", "Expiration", "有效期", "ਮਿਆਦ", "Vencimiento"],
  ["CVC", "CVC", "CVC", "CVC", "CVC"],
  ["Charge {amount} to the family meal account. Balance after this order: {balance}.", "Facturer {amount} au compte repas. Solde après : {balance}.", "从家庭餐费账户扣除{amount}。此单后余额：{balance}。", "ਪਰਿਵਾਰ ਭੋਜਨ ਖਾਤੇ ਤੋਂ {amount}। ਆਰਡਰ ਬਾਅਦ ਬਕਾਇਆ: {balance}.", "Cargar {amount} a la cuenta de comidas. Saldo después: {balance}."],
  ["Charge account", "Facturer le compte", "从账户扣款", "ਖਾਤੇ ਤੋਂ ਕੱਟੋ", "Cargar a la cuenta"],
  ["Opens the wallet on a phone. In this demo it confirms without leaving Harbor.", "Ouvre le portefeuille sur le téléphone. Ici, ça confirme sans quitter Harbor.", "在手机上打开钱包。此演示中无需离开Harbor即可确认。", "ਫੋਨ 'ਤੇ ਵਾਲਿਟ ਖੋਲ੍ਹਦਾ ਹੈ। ਇਸ ਡੈਮੋ ਵਿਚ Harbor ਛੱਡੇ ਬਿਨਾਂ ਪੁਸ਼ਟੀ।", "Abre la billetera en el teléfono. En esta demo confirma sin salir de Harbor."],
  ["Pay with Apple Pay", "Payer avec Apple Pay", "用 Apple Pay 支付", "Apple Pay ਨਾਲ ਭੁਗਤਾਨ", "Pagar con Apple Pay"],
  ["Pay with Google Pay", "Payer avec Google Pay", "用 Google Pay 支付", "Google Pay ਨਾਲ ਭੁਗਤਾਨ", "Pagar con Google Pay"],
  ["Check the card number, expiry, and CVC. Demo cards like 4242 4242 4242 4242 work.", "Vérifiez le numéro, l’expiration et le CVC. Les cartes démo comme 4242 4242 4242 4242 fonctionnent.", "请核对卡号、有效期和CVC。演示卡4242 4242 4242 4242可用。", "ਕਾਰਡ ਨੰਬਰ, ਮਿਆਦ ਅਤੇ CVC ਵੇਖੋ। ਡੈਮੋ 4242 4242 4242 4242 ਚੱਲਦਾ ਹੈ।", "Revise el número, el vencimiento y el CVC. Tarjetas de prueba como 4242 4242 4242 4242 sirven."],
  ["Not enough on the family account. Use a card or Apple Pay.", "Solde insuffisant. Utilisez une carte ou Apple Pay.", "家庭账户余额不足。请用卡或Apple Pay。", "ਪਰਿਵਾਰ ਖਾਤੇ ਘੱਟ ਰਕਮ। ਕਾਰਡ ਜਾਂ Apple Pay ਵਰਤੋ।", "No alcanza en la cuenta familiar. Use tarjeta o Apple Pay."],
  ["Paid.", "Payé.", "已支付。", "ਭੁਗਤਾਨ ਹੋ ਗਿਆ।", "Pagado."],
  ["{name} is on the cafeteria list. Packed lunch is skipped on those days.", "{name} est sur la liste de la cafétéria. Pas de lunch maison ces jours-là.", "{name}已在食堂名单上。那些天不用带饭。", "{name} ਕੈਫੇਟੇਰੀਆ ਸੂਚੀ 'ਤੇ ਹੈ। ਉਨ੍ਹਾਂ ਦਿਨਾਂ ਘਰ ਦਾ ਲੰਚ ਨਹੀਂ।", "{name} está en la lista de cafetería. Esos días no lleva lunch de casa."],
  ["Card · {last4}", "Carte · {last4}", "卡 · {last4}", "ਕਾਰਡ · {last4}", "Tarjeta · {last4}"],
  ["Order more", "Commander encore", "再点一份", "ਹੋਰ ਆਰਡਰ", "Pedir más"],
  ["Receipt", "Reçu", "收据", "ਰਸੀਦ", "Recibo"],
  ["item", "article", "件", "ਆਈਟਮ", "artículo"],
  ["items", "articles", "件", "ਆਈਟਮਾਂ", "artículos"],
  ["Add", "Ajouter", "添加", "ਜੋੜੋ", "Agregar"],
  ["Remove", "Retirer", "减少", "ਘਟਾਓ", "Quitar"],
  ["Week of {date}", "Semaine du {date}", "{date}那一周", "{date} ਵਾਲਾ ਹਫ਼ਤਾ", "Semana del {date}"],
  ["Grilled cheese", "Grillé au fromage", "烤奶酪三明治", "ਗਰਿੱਲਡ ਚੀਜ਼", "Queso a la plancha"],
  ["Ham sandwich", "Sandwich au jambon", "火腿三明治", "ਹੈਮ ਸੈਂਡਵਿਚ", "Sándwich de jamón"],
  ["Ham & cheese, grilled", "Jambon-fromage grillé", "火腿奶酪烤三明治", "ਹੈਮ ਤੇ ਚੀਜ਼ ਗਰਿੱਲ", "Jamón y queso a la plancha"],
  ["Ham & cheese", "Jambon-fromage", "火腿奶酪三明治", "ਹੈਮ ਤੇ ਚੀਜ਼", "Jamón y queso"],
  ["Caesar salad", "Salade César", "凯撒沙拉", "ਸੀਜ਼ਰ ਸਲਾਦ", "Ensalada César"],
  ["Extra protein", "Surplus de protéines", "加份蛋白", "ਵਾਧੂ ਪ੍ਰੋਟੀਨ", "Proteína extra"],
  ["White milk", "Lait blanc", "白牛奶", "ਚਿੱਟਾ ਦੁੱਧ", "Leche blanca"],
  ["Water 500 ml", "Eau 500 ml", "水 500 毫升", "ਪਾਣੀ 500 ਮਿਲੀ", "Agua 500 ml"],
  ["Dessert of the day", "Dessert du jour", "当日甜点", "ਦਿਨ ਦੀ ਮਿਠਾਈ", "Postre del día"],
  ["Cookie", "Biscuit", "饼干", "ਕੁਕੀ", "Galleta"],
  ["Muffin", "Muffin", "马芬", "ਮਫਿਨ", "Muffin"],
  ["Chicken burger with potatoes & vegetables (with milk)", "Burger au poulet avec patates, légumes (avec lait)", "鸡肉汉堡配土豆和蔬菜（含奶）", "ਚਿਕਨ ਬਰਗਰ ਆਲੂ ਤੇ ਸਬਜ਼ੀ (ਦੁੱਧ ਨਾਲ)", "Hamburguesa de pollo con papas y verduras (con leche)"],
  ["Veggie burger with potatoes & vegetables (with milk)", "Burger aux légumes, patates, légumes (avec lait)", "蔬菜汉堡配土豆和蔬菜（含奶）", "ਵੈਜੀ ਬਰਗਰ ਆਲੂ ਤੇ ਸਬਜ਼ੀ (ਦੁੱਧ ਨਾਲ)", "Hamburguesa de verduras con papas (con leche)"],
  ["Spaghetti with meat sauce and bun (with milk)", "Spaghetti avec sauce viande et petit pain (avec lait)", "肉酱意面配小面包（含奶）", "ਸਪੈਗੇਟੀ ਮੀਟ ਸਾਸ ਤੇ ਬਨ (ਦੁੱਧ ਨਾਲ)", "Espagueti con salsa de carne y pan (con leche)"],
  ["Spaghetti with tomato sauce and bun (with milk)", "Spaghetti avec sauce tomate et petit pain (avec lait)", "番茄意面配小面包（含奶）", "ਸਪੈਗੇਟੀ ਟਮਾਟਰ ਸਾਸ ਤੇ ਬਨ (ਦੁੱਧ ਨਾਲ)", "Espagueti con salsa de tomate y pan (con leche)"],
  ["Bean taco", "Taco aux haricots", "豆肉卷", "ਬੀਨ ਟਾਕੋ", "Taco de frijol"],
  ["Lunch list", "Liste du dîner", "午餐名单", "ਲੰਚ ਸੂਚੀ", "Lista del almuerzo"],
  ["Hot lunch menu", "Menu du dîner chaud", "热午餐菜单", "ਗਰਮ ਲੰਚ ਮੀਨੂ", "Menú de almuerzo caliente"],
  ["Post the week’s hot lunch", "Publier le dîner chaud de la semaine", "发布本周热午餐", "ਇਸ ਹਫ਼ਤੇ ਦਾ ਗਰਮ ਲੰਚ ਪੋਸਟ ਕਰੋ", "Publicar el almuerzo caliente de la semana"],
  ["Upload the cafeteria sheet the vendor sends — PDF, spreadsheet, or a photo. Harbor puts it on the family Cafeteria. You can still edit a day by hand.", "Téléversez la feuille du traiteur — PDF, tableur ou photo. Harbor la met dans la cafétéria des familles. Vous pouvez encore corriger un jour à la main.", "上传供应商的食堂周表 — PDF、表格或照片。Harbor会放到家长食堂。仍可手工改某一天。", "ਵਿਕਰੇਤਾ ਦੀ ਕੈਫੇਟੇਰੀਆ ਸ਼ੀਟ ਅੱਪਲੋਡ ਕਰੋ — PDF, ਸਪ੍ਰੈਡਸ਼ੀਟ ਜਾਂ ਫੋਟੋ। Harbor ਪਰਿਵਾਰ ਕੈਫੇਟੇਰੀਆ 'ਤੇ ਪਾਉਂਦਾ ਹੈ। ਇੱਕ ਦਿਨ ਹੱਥੀਂ ਸੋਧ ਸਕਦੇ ਹੋ।", "Suba la hoja del proveedor — PDF, hoja de cálculo o foto. Harbor la pone en Cafetería. Aún puede editar un día a mano."],
  ["Weekly menu file", "Fichier du menu de la semaine", "周菜单文件", "ਹਫ਼ਤਾਵਾਰੀ ਮੀਨੂ ਫਾਈਲ", "Archivo del menú semanal"],
  ["This is the office side. Parents order from Cafeteria. Nothing here charges a card.", "C’est le côté bureau. Les parents commandent dans Cafétéria. Rien ici ne débite une carte.", "这是办公室端。家长在食堂点餐。这里不会扣卡。", "ਇਹ ਦਫ਼ਤਰ ਵਾਲਾ ਪਾਸਾ ਹੈ। ਮਾਪੇ ਕੈਫੇਟੇਰੀਆ ਤੋਂ ਆਰਡਰ ਕਰਦੇ ਹਨ। ਇੱਥੇ ਕਾਰਡ ਨਹੀਂ ਕੱਟਦਾ।", "Esto es el lado de la oficina. Los padres piden en Cafetería. Aquí no se cobra una tarjeta."],
  ["Upload weekly menu", "Téléverser le menu", "上传周菜单", "ਹਫ਼ਤਾਵਾਰੀ ਮੀਨੂ ਅੱਪਲੋਡ", "Subir menú semanal"],
  ["Post typical week", "Publier une semaine type", "发布典型周", "ਆਮ ਹਫ਼ਤਾ ਪੋਸਟ", "Publicar semana típica"],
  ["Posted for families", "Publié pour les familles", "已向家庭发布", "ਪਰਿਵਾਰਾਂ ਲਈ ਪੋਸਟ", "Publicado para las familias"],
  ["Posted", "Publié", "已发布", "ਪੋਸਟ", "Publicado"],
  ["Typical", "Type", "典型", "ਆਮ", "Típico"],
  ["Typical menu until you post", "Menu type tant que vous ne publiez pas", "发布前为典型菜单", "ਪੋਸਟ ਤੱਕ ਆਮ ਮੀਨੂ", "Menú típico hasta que publique"],
  ["No hot lunch this day. Families will pack.", "Pas de dîner chaud ce jour. Les familles préparent un lunch.", "当天无热午餐。家庭会带饭。", "ਇਸ ਦਿਨ ਗਰਮ ਲੰਚ ਨਹੀਂ। ਪਰਿਵਾਰ ਪੈਕ ਕਰਨਗੇ।", "No hay almuerzo caliente este día. Las familias llevan lunch."],
  ["Item", "Article", "菜品", "ਆਈਟਮ", "Artículo"],
  ["Who has hot lunch", "Qui a le dîner chaud", "谁点了热午餐", "ਕਿਸੇ ਗਰਮ ਲੰਚ ਹੈ", "Quién tiene almuerzo caliente"],
  ["Younger rooms — Kindergarten especially — often walk students to the cafeteria. Harbor lists who already bought a meal. Packed lunches stay off the list. Cedar Hill’s paper process isn’t modeled yet.", "Les classes plus jeunes — surtout la maternelle — accompagnent souvent les élèves à la cafétéria. Harbor liste qui a déjà acheté un repas. Les lunchs maison n’y sont pas. Le processus papier de Cedar Hill n’est pas encore modélisé.", "低年级尤其是幼儿园常由老师带到食堂。Harbor列出已买餐的学生。带饭的不在名单上。Cedar Hill的纸质流程尚未写入。", "ਛੋਟੀਆਂ ਕਲਾਸਾਂ — ਖ਼ਾਸ ਕਰ ਕਿੰਡਰਗਾਰਟਨ — ਅਕਸਰ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਕੈਫੇਟੇਰੀਆ ਲੈ ਜਾਂਦੀਆਂ ਹਨ। Harbor ਦੱਸਦਾ ਹੈ ਕਿਸੇ ਖਰੀਦਿਆ। ਘਰ ਦਾ ਲੰਚ ਸੂਚੀ ਤੋਂ ਬਾਹਰ। Cedar Hill ਦਾ ਕਾਗਜ਼ੀ ਤਰੀਕਾ ਹਾਲੇ ਮਾਡਲ ਨਹੀਂ।", "Las aulas más chicas — sobre todo kínder — suelen llevar a los alumnos a la cafetería. Harbor lista quién ya compró. El lunch de casa no aparece. El proceso en papel de Cedar Hill aún no está modelado."],
  ["Cafeteria today", "Cafétéria aujourd’hui", "今日食堂", "ਅੱਜ ਕੈਫੇਟੇਰੀਆ", "Cafetería hoy"],
  ["Kindergarten · Room K2", "Maternelle · Salle K2", "幼儿园 · K2班", "ਕਿੰਡਰਗਾਰਟਨ · ਕਮਰਾ K2", "Kínder · Salón K2"],
  ["Grade 2 · Room 8", "2e année · Salle 8", "二年级 · 8班", "ਗ੍ਰੇਡ 2 · ਕਮਰਾ 8", "2.º · Salón 8"],
  ["My class · Room 12", "Ma classe · Salle 12", "我的班 · 12班", "ਮੇਰੀ ਕਲਾਸ · ਕਮਰਾ 12", "Mi clase · Salón 12"],
  ["hot lunch", "dîner chaud", "热午餐", "ਗਰਮ ਲੰਚ", "almuerzo caliente"],
  ["Packed lunch", "Lunch maison", "带饭", "ਘਰ ਦਾ ਲੰਚ", "Lunch de casa"],
  ["Packed", "Maison", "带饭", "ਪੈਕ", "De casa"],
  ["Hot lunch", "Dîner chaud", "热午餐", "ਗਰਮ ਲੰਚ", "Almuerzo caliente"],
  ["Kindergarten cafeteria today", "Cafétéria maternelle aujourd’hui", "今日幼儿园食堂", "ਅੱਜ ਕਿੰਡਰਗਾਰਟਨ ਕੈਫੇਟੇਰੀਆ", "Cafetería de kínder hoy"],
  ["Family orders today · post this week", "Commandes familles aujourd’hui · publier la semaine", "今日家庭订单 · 发布本周", "ਅੱਜ ਪਰਿਵਾਰ ਆਰਡਰ · ਇਸ ਹਫ਼ਤੇ ਪੋਸਟ", "Pedidos de familias hoy · publicar la semana"],
  ["Dismissal", "Sortie", "放学", "ਛੁੱਟੀ", "Salida"],
  ["{name}’s dismissal today", "Sortie de {name} aujourd’hui", "{name}今天放学", "{name} ਦੀ ਅੱਜ ਛੁੱਟੀ", "Salida de {name} hoy"],
  ["Usual plan stays unless you change it. Room and duty staff see the same board — bus loop, carpool, Kids Club, or the office.", "Le plan habituel reste tant que vous ne le changez pas. La classe et le personnel dehors voient le même tableau — autobus, covoiturage, Kids Club ou le bureau.", "不改则维持常规。教室和外面值班看同一块板 — 校车环、拼车、托管或办公室。", "ਆਮ ਯੋਜਨਾ ਰਹਿੰਦੀ ਹੈ ਜਦ ਤੱਕ ਨਾ ਬਦਲੋ। ਕਲਾਸ ਅਤੇ ਡਿਊਟੀ ਇੱਕ ਬੋਰਡ ਵੇਖਦੇ ਹਨ — ਬੱਸ, ਕਾਰਪੂਲ, Kids Club ਜਾਂ ਦਫ਼ਤਰ।", "El plan habitual sigue hasta que lo cambie. El salón y el personal afuera ven el mismo tablero — buses, carpool, Kids Club o la oficina."],
  ["Change for today", "Changement pour aujourd’hui", "今日变更", "ਅੱਜ ਲਈ ਤਬਦੀਲੀ", "Cambio para hoy"],
  ["Example: taking Bus 4 today instead of carpool. The classroom and the staff outside update live.", "Exemple : Bus 4 aujourd’hui au lieu du covoiturage. La classe et le personnel dehors voient ça en direct.", "例如：今天改坐4路而不是拼车。教室和外面值班实时更新。", "ਉਦਾਹਰਨ: ਅੱਜ ਬੱਸ 4, ਕਾਰਪੂਲ ਨਹੀਂ। ਕਲਾਸ ਅਤੇ ਬਾਹਰਲਾ ਸਟਾਫ ਲਾਈਵ ਵੇਖਦਾ ਹੈ।", "Ejemplo: Bus 4 hoy en vez de carpool. El salón y el personal afuera se actualizan en vivo."],
  ["How they leave", "Comment ils partent", "怎么离校", "ਕਿਵੇਂ ਜਾਂਦੇ ਹਨ", "Cómo salen"],
  ["Note for school", "Note pour l’école", "给学校的说明", "ਸਕੂਲ ਲਈ ਨੋਟ", "Nota para la escuela"],
  ["Taking Bus 4 today instead of carpool.", "Bus 4 aujourd’hui au lieu du covoiturage.", "今天改坐4路，不拼车。", "ਅੱਜ ਬੱਸ 4, ਕਾਰਪੂਲ ਨਹੀਂ।", "Hoy Bus 4 en vez de carpool."],
  ["Put on the live board", "Mettre au tableau en direct", "放到实时板上", "ਲਾਈਵ ਬੋਰਡ 'ਤੇ ਪਾਓ", "Poner en el tablero en vivo"],
  ["Back to usual", "Revenir à l’habituel", "恢复常规", "ਆਮ 'ਤੇ ਵਾਪਸ", "Volver a lo habitual"],
  ["Classroom and duty staff can see it.", "La classe et le personnel de service le voient.", "教室和值班都能看到。", "ਕਲਾਸ ਅਤੇ ਡਿਊਟੀ ਸਟਾਫ ਵੇਖ ਸਕਦੇ ਹਨ।", "El salón y el personal de turno lo ven."],
  ["{name} is back on the usual plan.", "{name} est de retour au plan habituel.", "{name}已恢复常规。", "{name} ਆਮ ਯੋਜਨਾ 'ਤੇ ਵਾਪਸ ਹੈ।", "{name} volvió al plan habitual."],
  ["Usual is {mode} · {detail}.", "L’habituel est {mode} · {detail}.", "常规是{mode} · {detail}。", "ਆਮ {mode} · {detail} ਹੈ।", "Lo habitual es {mode} · {detail}."],
  ["Morning route", "Itinéraire du matin", "早班路线", "ਸਵੇਰ ਦਾ ਰੂਟ", "Ruta de la mañana"],
  ["Classroom dismissal", "Sortie de classe", "教室放学", "ਕਲਾਸ ਛੁੱਟੀ", "Salida del salón"],
  ["Parent notes land here before the bell. Send them to the right door so duty staff aren’t guessing in the carpool line.", "Les notes des parents arrivent ici avant la cloche. Envoyez-les à la bonne porte pour que le personnel ne devine pas dans la file.", "铃响前家长说明会出现在这里。送到正确门口，外面值班不用在拼车队里猜。", "ਘੰਟੀ ਤੋਂ ਪਹਿਲਾਂ ਮਾਪਿਆਂ ਦੀਆਂ ਨੋਟਾਂ ਇੱਥੇ ਆਉਂਦੀਆਂ ਹਨ। ਸਹੀ ਦਰਵਾਜ਼ੇ ਭੇਜੋ ਤਾਂ ਡਿਊਟੀ ਅੰਦਾਜ਼ਾ ਨਾ ਲਾਵੇ।", "Las notas de padres llegan aquí antes del timbre. Envíenlos a la puerta correcta para que el personal no adivine en la fila."],
  ["Changes today", "Changements aujourd’hui", "今日变更", "ਅੱਜ ਤਬਦੀਲੀਆਂ", "Cambios hoy"],
  ["Duty board", "Tableau de service", "值班板", "ਡਿਊਟੀ ਬੋਰਡ", "Tablero de turno"],
  ["Live with parent notes. Bus loop, carpool line, walkers, Kids Club, and the office share one list so a child doesn’t get put on the wrong ride.", "En direct avec les notes des parents. Boucle d’autobus, covoiturage, marcheurs, Kids Club et le bureau partagent une liste pour qu’un enfant ne prenne pas le mauvais départ.", "与家长说明同步。校车环、拼车队、步行、托管和办公室共用一份名单，避免上错车。", "ਮਾਪਿਆਂ ਦੀਆਂ ਨੋਟਾਂ ਨਾਲ ਲਾਈਵ। ਬੱਸ, ਕਾਰਪੂਲ, ਤੁਰਨ ਵਾਲੇ, Kids Club ਅਤੇ ਦਫ਼ਤਰ ਇੱਕ ਸੂਚੀ ਸਾਂਝੀ ਕਰਦੇ ਹਨ।", "En vivo con notas de padres. Circuito de buses, carpool, peatones, Kids Club y la oficina comparten una lista para que nadie tome el viaje equivocado."],
  ["Still on campus", "Encore sur le campus", "仍在校园", "ਹਾਲੇ ਕੈਂਪਸ 'ਤੇ", "Aún en el campus"],
  ["Changes", "Changements", "变更", "ਤਬਦੀਲੀਆਂ", "Cambios"],
  ["All lanes", "Toutes les files", "全部通道", "ਸਾਰੀਆਂ ਲਾਈਨਾਂ", "Todos los carriles"],
  ["Find a student", "Trouver un élève", "查找学生", "ਵਿਦਿਆਰਥੀ ਲੱਭੋ", "Buscar un estudiante"],
  ["Name, room, bus, or note", "Nom, salle, autobus ou note", "姓名、教室、校车或说明", "ਨਾਮ, ਕਮਰਾ, ਬੱਸ ਜਾਂ ਨੋਟ", "Nombre, salón, bus o nota"],
  ["No one in this lane.", "Personne dans cette file.", "这条通道没人。", "ਇਸ ਲਾਈਨ ਵਿਚ ਕੋਈ ਨਹੀਂ।", "Nadie en este carril."],
  ["Bus", "Autobus", "校车", "ਬੱਸ", "Autobús"],
  ["Carpool", "Covoiturage", "拼车", "ਕਾਰਪੂਲ", "Carpool"],
  ["Walker", "Marcheur", "步行", "ਤੁਰਨ ਵਾਲਾ", "Peatón"],
  ["After-school", "Après l’école", "课后托管", "ਸਕੂਲ ਤੋਂ ਬਾਅਦ", "Después de clases"],
  ["Early pickup", "Ramassage anticipé", "提前接走", "ਛੇਤੀ ਲੈਣਾ", "Recogida temprana"],
  ["Bus loop", "Boucle d’autobus", "校车环", "ਬੱਸ ਲੂਪ", "Circuito de buses"],
  ["Carpool line", "File de covoiturage", "拼车队", "ਕਾਰਪੂਲ ਲਾਈਨ", "Fila de carpool"],
  ["Walker door", "Porte des marcheurs", "步行门", "ਤੁਰਨ ਵਾਲਿਆਂ ਦਾ ਦਰਵਾਜ਼ਾ", "Puerta de peatones"],
  ["Kids Club", "Kids Club", "课后俱乐部", "Kids Club", "Kids Club"],
  ["Office", "Bureau", "办公室", "ਦਫ਼ਤਰ", "Oficina"],
  ["Changed", "Changé", "已改", "ਬਦਲਿਆ", "Cambiado"],
  ["Waiting", "En attente", "等待", "ਉਡੀਕ", "Esperando"],
  ["At the door", "À la porte", "在门口", "ਦਰਵਾਜ਼ੇ 'ਤੇ", "En la puerta"],
  ["Sent from class", "Envoyé de la classe", "已从教室送出", "ਕਲਾਸ ਤੋਂ ਭੇਜਿਆ", "Enviado del salón"],
  ["Released", "Libéré", "已放行", "ਛੱਡਿਆ", "Entregado"],
  ["Send", "Envoyer", "送出", "ਭੇਜੋ", "Enviar"],
  ["was", "était", "原为", "ਪਹਿਲਾਂ", "era"],
  ["Usual", "Habituel", "常规", "ਆਮ", "Habitual"],
  ["Live", "En direct", "实时", "ਲਾਈਵ", "En vivo"],
  ["Live board", "Tableau en direct", "实时板", "ਲਾਈਵ ਬੋਰਡ", "Tablero en vivo"],
  ["Dismissal today", "Sortie aujourd’hui", "今日放学", "ਅੱਜ ਛੁੱਟੀ", "Salida de hoy"],
  ["Dismissal change", "Changement de sortie", "放学变更", "ਛੁੱਟੀ ਤਬਦੀਲੀ", "Cambio de salida"],
  ["Pickup changes in class", "Changements de ramassage en classe", "本班接送变更", "ਕਲਾਸ ਵਿਚ ਲੈਣ ਦੀਆਂ ਤਬਦੀਲੀਆਂ", "Cambios de recogida en clase"],
  ["Live pickup changes", "Changements de ramassage en direct", "实时接送变更", "ਲਾਈਵ ਲੈਣ ਤਬਦੀਲੀਆਂ", "Cambios de recogida en vivo"],
  ["Route 7", "Ligne 7", "7路", "ਰੂਟ 7", "Ruta 7"],
  ["Bus 4", "Bus 4", "4路", "ਬੱਸ 4", "Bus 4"],
  ["Route 12", "Ligne 12", "12路", "ਰੂਟ 12", "Ruta 12"],
  ["Loop A", "Boucle A", "A环", "ਲੂਪ A", "Loop A"],
  ["Loop B", "Boucle B", "B环", "ਲੂਪ B", "Loop B"],
  ["Loop A · Jordan in the grey CR-V", "Boucle A · Jordan dans le CR-V gris", "A环 · Jordan开灰色CR-V", "ਲੂਪ A · ਜੌਰਡਨ ਸਲੇਟੀ CR-V", "Loop A · Jordan en el CR-V gris"],
  ["Kids Club until 5:00", "Kids Club jusqu’à 17 h", "托管至5:00", "Kids Club 5:00 ਤੱਕ", "Kids Club hasta las 5:00"],
  ["Kids Club until 5:15", "Kids Club jusqu’à 17 h 15", "托管至5:15", "Kids Club 5:15 ਤੱਕ", "Kids Club hasta las 5:15"],
  ["Kids Club until 4:30", "Kids Club jusqu’à 16 h 30", "托管至4:30", "Kids Club 4:30 ਤੱਕ", "Kids Club hasta las 4:30"],
  ["Walker door · 3:10", "Porte des marcheurs · 15 h 10", "步行门 · 3:10", "ਤੁਰਨ ਵਾਲਾ ਦਰਵਾਜ਼ਾ · 3:10", "Puerta de peatones · 3:10"],
  ["Office · 2:30 · Uncle Rafael", "Bureau · 14 h 30 · Oncle Rafael", "办公室 · 2:30 · Rafael叔叔", "ਦਫ਼ਤਰ · 2:30 · ਅੰਕਲ ਰਾਫਾਏਲ", "Oficina · 2:30 · Tío Rafael"],
  ["Maya taking carpool today instead of Route 7.", "Maya est en covoiturage aujourd’hui, pas la ligne 7.", "Maya今天拼车，不上7路。", "ਮਾਇਆ ਅੱਜ ਕਾਰਪੂਲ, ਰੂਟ 7 ਨਹੀਂ।", "Maya va en carpool hoy, no la ruta 7."],
  ["Grandma is running late. After-school instead of the bus.", "Mamie est en retard. Après l’école au lieu de l’autobus.", "奶奶会晚到。改课后托管，不坐校车。", "ਦਾਦੀ ਦੇਰ ਹੈ। ਸਕੂਲ ਤੋਂ ਬਾਅਦ, ਬੱਸ ਨਹੀਂ।", "La abuela llega tarde. After-school en vez del bus."],
  ["Hana taking Bus 4 today instead of carpool.", "Hana prend le Bus 4 aujourd’hui au lieu du covoiturage.", "Hana今天坐4路，不拼车。", "ਹਾਨਾ ਅੱਜ ਬੱਸ 4, ਕਾਰਪੂਲ ਨਹੀਂ।", "Hana toma el Bus 4 hoy en vez de carpool."],
  ["Early pickup for a dentist appointment.", "Ramassage anticipé pour le dentiste.", "看牙医提前接走。", "ਦੰਦਾਂ ਲਈ ਛੇਤੀ ਲੈਣਾ।", "Recogida temprana por el dentista."],
  ["Maya is carpool, not Route 7", "Maya est en covoiturage, pas la ligne 7", "Maya拼车，不是7路", "ਮਾਇਆ ਕਾਰਪੂਲ, ਰੂਟ 7 ਨਹੀਂ", "Maya es carpool, no la ruta 7"],
  ["Jordan changed dismissal. Loop A, grey CR-V. Don’t walk her to the bus loop.", "Jordan a changé la sortie. Boucle A, CR-V gris. Ne l’amenez pas à la boucle d’autobus.", "Jordan改了放学。A环，灰色CR-V。不要送到校车环。", "ਜੌਰਡਨ ਨੇ ਛੁੱਟੀ ਬਦਲੀ। ਲੂਪ A, ਸਲੇਟੀ CR-V। ਬੱਸ ਲੂਪ ਨਾ ਲੈ ਜਾਓ।", "Jordan cambió la salida. Loop A, CR-V gris. No la lleven al circuito de buses."],
  ["Four live pickup changes", "Quatre changements de ramassage en direct", "四项实时接送变更", "ਚਾਰ ਲਾਈਵ ਲੈਣ ਤਬਦੀਲੀਆਂ", "Cuatro cambios de recogida en vivo"],
  ["Carpool, Kids Club, Bus 4, and an early dentist pickup. Duty board is the source of truth.", "Covoiturage, Kids Club, Bus 4, et un ramassage dentiste. Le tableau de service fait foi.", "拼车、托管、4路，以及牙医提前接。值班板为准。", "ਕਾਰਪੂਲ, Kids Club, ਬੱਸ 4, ਅਤੇ ਦੰਦਾਂ ਦੀ ਛੇਤੀ ਲੈਣ। ਡਿਊਟੀ ਬੋਰਡ ਸਹੀ ਹੈ।", "Carpool, Kids Club, Bus 4 y una recogida del dentista. El tablero de turno es la fuente."],
  ["Carpool today is on the board", "Le covoiturage d’aujourd’hui est au tableau", "今天的拼车已上板", "ਅੱਜ ਦਾ ਕਾਰਪੂਲ ਬੋਰਡ 'ਤੇ ਹੈ", "El carpool de hoy está en el tablero"],
  ["Room 12 and the carpool line can see Maya is Loop A, not Route 7.", "La salle 12 et la file de covoiturage voient que Maya est boucle A, pas la ligne 7.", "12班和拼车队能看到Maya是A环，不是7路。", "ਕਮਰਾ 12 ਅਤੇ ਕਾਰਪੂਲ ਲਾਈਨ ਵੇਖਦੀ ਹੈ ਮਾਇਆ ਲੂਪ A ਹੈ, ਰੂਟ 7 ਨਹੀਂ।", "El salón 12 y la fila de carpool ven que Maya es Loop A, no la ruta 7."],
  ["Grade 6 · Room 21", "6e année · Salle 21", "六年级 · 21班", "ਗ੍ਰੇਡ 6 · ਕਮਰਾ 21", "6.º · Salón 21"],
  ["Grade 8 · Room 28", "8e année · Salle 28", "八年级 · 28班", "ਗ੍ਰੇਡ 8 · ਕਮਰਾ 28", "8.º · Salón 28"],
  ["taking", "prend", "改乘", "ਲੈ ਰਿਹਾ", "toma"],
  ["today", "aujourd’hui", "今天", "ਅੱਜ", "hoy"],
  ["Maya taking carpool today instead of Route 7.", "Maya est en covoiturage aujourd’hui, pas la ligne 7.", "Maya今天拼车，不上7路。", "ਮਾਇਆ ਅੱਜ ਕਾਰਪੂਲ, ਰੂਟ 7 ਨਹੀਂ।", "Maya va en carpool hoy, no la ruta 7."],
  ["October", "Octobre", "十月", "ਅਕਤੂਬਰ", "Octubre"],
  ["November", "Novembre", "十一月", "ਨਵੰਬਰ", "Noviembre"],
].forEach(([en, fr, zh, pa, es]) => {
  if (!BOOK[en]) BOOK[en] = { fr, zh, pa, es };
});

BOOK.Fall = { fr: "Automne", zh: "秋季", pa: "ਪਤਝੜ", es: "Otoño" };

const TO_EN = {};
Object.entries(BOOK).forEach(([en, map]) => {
  TO_EN[en] = en;
  Object.values(map).forEach((v) => {
    TO_EN[v] = en;
  });
});

function readLang() {
  return state.role === "parent" ? state.parentLang : "en";
}

function toEnglish(text) {
  return TO_EN[text] || text;
}

function tx(text, lang = readLang()) {
  if (!text) return "";
  const en = toEnglish(text);
  if (lang === "en") return en;
  if (BOOK[en] && BOOK[en][lang]) return BOOK[en][lang];
  return en;
}

function txf(template, vars = {}, lang = readLang()) {
  let out = tx(template, lang);
  Object.entries(vars).forEach(([key, value]) => {
    out = out.replaceAll(`{${key}}`, value ?? "");
  });
  return out;
}

function remember(en, lang, translated) {
  if (!BOOK[en]) BOOK[en] = {};
  BOOK[en][lang] = translated;
  TO_EN[en] = en;
  TO_EN[translated] = en;
}

[
  ["Reading", "Lecture", "阅读", "ਪੜ੍ਹਾਈ", "Lectura"],
  ["Writing", "Écriture", "写作", "ਲਿਖਾਈ", "Escritura"],
  ["Math", "Maths", "数学", "ਗਣਿਤ", "Mate"],
  ["Science", "Sciences", "科学", "ਵਿਗਿਆਨ", "Ciencias"],
  ["Art", "Arts", "艺术", "ਕਲਾ", "Arte"],
  ["PE", "Éducation physique", "体育", "ਪੀਈ", "Educación física"],
  ["Literacy", "Littératie", "读写", "ਸਾਖਰਤਾ", "Alfabetización"],
  ["Play", "Jeu", "游戏", "ਖੇਡ", "Juego"],
  ["English", "Anglais", "英语", "ਅੰਗਰੇਜ਼ੀ", "Inglés"],
  ["Algebra", "Algèbre", "代数", "ਅਲਜਬਰਾ", "Álgebra"],
  ["French", "Français", "法语", "ਫਰਾਂਸੀਸੀ", "Francés"],
  ["PE / Athletics", "Éd. physique / Athlétisme", "体育 / 运动", "ਪੀਈ / ਐਥਲੈਟਿਕਸ", "EF / Atletismo"],
  ["Today · Science", "Aujourd’hui · Sciences", "今天 · 科学", "ਅੱਜ · ਵਿਗਿਆਨ", "Hoy · Ciencias"],
  ["Yesterday · Math", "Hier · Maths", "昨天 · 数学", "ਕੱਲ੍ਹ · ਗਣਿਤ", "Ayer · Mate"],
  ["Today · Choice time", "Aujourd’hui · Choix", "今天 · 自选", "ਅੱਜ · ਚੋਣ ਸਮਾਂ", "Hoy · Tiempo de elección"],
  ["Yesterday · Literacy", "Hier · Littératie", "昨天 · 读写", "ਕੱਲ੍ਹ · ਸਾਖਰਤਾ", "Ayer · Alfabetización"],
  ["Today · Math", "Aujourd’hui · Maths", "今天 · 数学", "ਅੱਜ · ਗਣਿਤ", "Hoy · Mate"],
  ["Wednesday · Athletics", "Mercredi · Athlétisme", "周三 · 运动", "ਬੁੱਧਵਾਰ · ਐਥਲੈਟਿਕਸ", "Miércoles · Atletismo"],
  ["Unified inbox from teachers and the office", "Boîte unique des enseignants et du bureau", "老师和办公室的统一收件箱", "ਅਧਿਆਪਕਾਂ ਅਤੇ ਦਫ਼ਤਰ ਦਾ ਇਕੱਠਾ ਇਨਬਾਕਸ", "Bandeja unida de maestros y oficina"],
  ["Class holds next to school events", "Retenues de classe à côté des événements d’école", "班级安排挨着学校活动", "ਕਲਾਸ ਹੋਲਡ ਸਕੂਲ ਈਵੈਂਟਾਂ ਨਾਲ", "Retenciones de clase junto a eventos"],
  ["School documents, classroom, and fundraisers", "Documents d’école, classe et collectes", "学校文件、课堂和募捐", "ਸਕੂਲ ਦਸਤਾਵੇਜ਼, ਕਲਾਸ ਅਤੇ ਫੰਡਰੇਜ਼ਰ", "Documentos escolares, salón y recaudaciones"],
  ["Homeroom · Grade 4", "Classe · 4e année", "班主任 · 四年级", "ਹੋਮਰੂਮ · ਗ੍ਰੇਡ 4", "Salón · 4.º"],
  ["Kindergarten · Room K2", "Maternelle · Salle K2", "幼儿园 · K2", "ਕਿੰਡਰਗਾਰਟਨ · ਕਮਰਾ K2", "Kínder · Salón K2"],
  ["Homeroom · Grade 8", "Classe · 8e année", "班主任 · 八年级", "ਹੋਮਰੂਮ · ਗ੍ਰੇਡ 8", "Salón · 8.º"],
  ["K–8 office", "Bureau K–8", "K–8办公室", "K–8 ਦਫ਼ਤਰ", "Oficina K–8"],
  ["Store", "Boutique", "商店", "ਸਟੋਰ", "Tienda"],
  ["School store", "Boutique de l’école", "学校商店", "ਸਕੂਲ ਸਟੋਰ", "Tienda escolar"],
  ["All", "Tout", "全部", "ਸਭ", "Todo"],
  ["T-shirts", "T-shirts", "T恤", "ਟੀ-ਸ਼ਰਟਾਂ", "Camisetas"],
  ["Sweaters", "Pulls", "毛衣", "ਸਵੈਟਰ", "Suéteres"],
  ["Hoodies", "Capuches", "连帽衫", "ਹੁਡੀਆਂ", "Sudaderas"],
  ["iPads", "iPads", "iPad", "iPad", "iPads"],
  ["T-shirt", "T-shirt", "T恤", "ਟੀ-ਸ਼ਰਟ", "Camiseta"],
  ["Sweater", "Pull", "毛衣", "ਸਵੈਟਰ", "Suéter"],
  ["Hoodie", "Capuche", "连帽衫", "ਹੁਡੀ", "Sudadera"],
  ["iPad", "iPad", "iPad", "iPad", "iPad"],
  ["Spirit tee", "T-shirt d’esprit", "校园T恤", "ਸਪਿਰਿਟ ਟੀ", "Camiseta de espíritu"],
  ["Crewneck", "Col rond", "圆领衫", "ਕ੍ਰੂਨੈਕ", "Cuello redondo"],
  ["Harbor hoodie", "Capuche Harbor", "Harbor连帽衫", "Harbor ਹੁਡੀ", "Sudadera Harbor"],
  ["iPad (8th gen)", "iPad (8e gén.)", "iPad（第8代）", "iPad (8ਵੀਂ ਪੀੜ੍ਹੀ)", "iPad (8.ª gen.)"],
  ["iPad (7th gen)", "iPad (7e gén.)", "iPad（第7代）", "iPad (7ਵੀਂ ਪੀੜ੍ਹੀ)", "iPad (7.ª gen.)"],
  ["iPad Air (3rd gen)", "iPad Air (3e gén.)", "iPad Air（第3代）", "iPad Air (3ਰੀ ਪੀੜ੍ਹੀ)", "iPad Air (3.ª gen.)"],
  ["Navy", "Marine", "深蓝", "ਨੇਵੀ", "Azul marino"],
  ["White", "Blanc", "白色", "ਚਿੱਟਾ", "Blanco"],
  ["Heather gray", "Gris chiné", "麻灰", "ਹੀਦਰ ਸਲੇਟੀ", "Gris jaspeado"],
  ["Forest", "Forêt", "墨绿", "ਜੰਗਲੀ", "Bosque"],
  ["Space gray", "Gris sidéral", "深空灰", "ਸਪੇਸ ਗ੍ਰੇ", "Gris espacial"],
  ["Silver", "Argent", "银色", "ਚਾਂਦੀ", "Plata"],
  ["Youth S", "Jeune P", "童装S", "ਯੂਥ S", "Niño S"],
  ["Youth M", "Jeune M", "童装M", "ਯੂਥ M", "Niño M"],
  ["Youth L", "Jeune G", "童装L", "ਯੂਥ L", "Niño L"],
  ["Adult S", "Adulte P", "成人S", "ਐਡਲਟ S", "Adulto S"],
  ["Adult M", "Adulte M", "成人M", "ਐਡਲਟ M", "Adulto M"],
  ["Adult L", "Adulte G", "成人L", "ਐਡਲਟ L", "Adulto L"],
  ["Adult XL", "Adulte TG", "成人XL", "ਐਡਲਟ XL", "Adulto XL"],
  ["Good", "Bon", "良好", "ਚੰਗਾ", "Bueno"],
  ["Fair", "Correct", "一般", "ਠੀਕ", "Regular"],
  ["Sold out", "Épuisé", "售罄", "ਖ਼ਤਮ", "Agotado"],
  ["Low stock", "Stock bas", "库存少", "ਘੱਟ ਸਟਾਕ", "Poco stock"],
  ["On hand", "En stock", "现货", "ਮੌਜੂਦ", "En mano"],
  ["Add to bag", "Ajouter au sac", "加入购物袋", "ਬੈਗ ਵਿਚ ਪਾਓ", "Añadir a la bolsa"],
  ["Your bag", "Votre sac", "购物袋", "ਤੁਹਾਡਾ ਬੈਗ", "Tu bolsa"],
  ["Bag is empty", "Le sac est vide", "购物袋是空的", "ਬੈਗ ਖਾਲੀ ਹੈ", "La bolsa está vacía"],
  ["Keep shopping", "Continuer", "继续逛", "ਖ਼ਰੀਦਦਾਰੀ ਜਾਰੀ", "Seguir comprando"],
  ["Pay at pickup", "Payer au retrait", "取货时付款", "ਪਿਕਅੱਪ ਤੇ ਭੁਗਤਾਨ", "Pagar al recoger"],
  ["Pickup at the office", "Retrait au bureau", "办公室取货", "ਦਫ਼ਤਰ ਵਿਚ ਲੈਣਾ", "Recoger en la oficina"],
  ["Waiting for pickup", "En attente de retrait", "待取货", "ਪਿਕਅੱਪ ਦੀ ਉਡੀਕ", "Esperando recoger"],
  ["Picked up", "Retiré", "已取", "ਲੈ ਲਿਆ", "Recogido"],
  ["Mark picked up", "Marquer retiré", "标记已取", "ਲਿਆ ਗਿਆ ਚਿੰਨ੍ਹਿਤ", "Marcar recogido"],
  ["Inventory", "Inventaire", "库存", "ਇਨਵੈਂਟਰੀ", "Inventario"],
  ["Listed", "En vitrine", "上架", "ਸੂਚੀਬੱਧ", "En lista"],
  ["Hidden", "Masqué", "已隐藏", "ਲੁਕਿਆ", "Oculto"],
  ["Hide from shop", "Retirer de la boutique", "从商店下架", "ਸਟੋਰ ਤੋਂ ਹਟਾਓ", "Quitar de la tienda"],
  ["Show in shop", "Montrer en boutique", "在商店上架", "ਸਟੋਰ ਵਿਚ ਦਿਖਾਓ", "Mostrar en la tienda"],
  ["View shop", "Voir la boutique", "查看商店", "ਸਟੋਰ ਵੇਖੋ", "Ver tienda"],
  ["Orders", "Commandes", "订单", "ਆਰਡਰ", "Pedidos"],
  ["Pick a size first.", "Choisissez une taille d’abord.", "请先选择尺码。", "ਪਹਿਲਾਂ ਸਾਈਜ਼ ਚੁਣੋ।", "Elige una talla primero."],
  ["That size is sold out.", "Cette taille est épuisée.", "该尺码已售罄。", "ਉਹ ਸਾਈਜ਼ ਖ਼ਤਮ ਹੈ।", "Esa talla está agotada."],
  ["Nothing in this aisle yet.", "Rien dans cette allée pour l’instant.", "这一类暂时没有商品。", "ਇਸ ਲੇਨ ਵਿਚ ਹਾਲੇ ਕੁਝ ਨਹੀਂ।", "Nada en este pasillo todavía."],
  ["Coup d’œil", "Coup d’œil", "本周速览", "ਝਾਤ", "Vistazo"],
  ["Composer Coup d’œil", "Composer Coup d’œil", "本周速览编辑", "ਝਾਤ ਕੰਪੋਜ਼ਰ", "Composer de vistazo"],
  ["Full Coup d’œil", "Coup d’œil complet", "完整速览", "ਪੂਰੀ ਝਾਤ", "Vistazo completo"],
  ["This week’s events", "Événements de la semaine", "本周活动", "ਇਸ ਹਫ਼ਤੇ ਦੀਆਂ ਘਟਨਾਵਾਂ", "Eventos de esta semana"],
  ["Theme days", "Journées thématiques", "主题日", "ਥੀਮ ਦਿਨ", "Días temáticos"],
  ["Theme label", "Thème", "主题标签", "ਥੀਮ ਲੇਬਲ", "Etiqueta del tema"],
  ["Optional note", "Note optionnelle", "可选备注", "ਵਿਕਲਪਕ ਨੋਟ", "Nota opcional"],
  ["Use posted cafeteria week", "Utiliser la semaine cafétéria publiée", "使用已发布食堂周", "ਪੋਸਟ ਕੀਤਾ ਕੈਫੇਟੇਰੀਆ ਹਫ਼ਤਾ", "Usar semana de cafetería publicada"],
  ["No hot lunch this week", "Pas de dîner chaud cette semaine", "本周无热午餐", "ਇਸ ਹਫ਼ਤੇ ਗਰਮ ਲੰਚ ਨਹੀਂ", "Sin almuerzo caliente esta semana"],
  ["Open hot lunch menu", "Ouvrir le menu du dîner chaud", "打开热午餐菜单", "ਗਰਮ ਲੰਚ ਮੀਨੂ ਖੋਲ੍ਹੋ", "Abrir menú de almuerzo"],
  ["Commandez votre repas ici", "Commandez votre repas ici", "在此点餐", "ਇੱਥੇ ਖਾਣਾ ਆਰਡਰ ਕਰੋ", "Pida su comida aquí"],
  ["Order lunch", "Commander le repas", "点午餐", "ਲੰਚ ਆਰਡਰ", "Pedir almuerzo"],
  ["Add event", "Ajouter un événement", "添加活动", "ਘਟਨਾ ਜੋੜੋ", "Añadir evento"],
  ["Add note", "Ajouter une note", "添加备注", "ਨੋਟ ਜੋੜੋ", "Añadir nota"],
  ["Remove event", "Retirer l’événement", "移除活动", "ਘਟਨਾ ਹਟਾਓ", "Quitar evento"],
  ["Remove note", "Retirer la note", "移除备注", "ਨੋਟ ਹਟਾਓ", "Quitar nota"],
  ["Pin to glance", "Épingler au coup d’œil", "固定到速览", "ਝਾਤ ਤੇ ਪਿੰਨ", "Fijar en el vistazo"],
  ["RSVP needed", "RSVP requis", "需要回复", "RSVP ਲੋੜੀਂਦਾ", "Se necesita RSVP"],
  ["Pickup rules", "Règles de récupération", "接送规则", "ਪਿਕਅੱਪ ਨਿਯਮ", "Reglas de recogida"],
  ["Early dismissal notice", "Avis de départ hâtif", "提前放学通知", "ਜਲਦੀ ਛੁੱਟੀ ਨੋਟਿਸ", "Aviso de salida temprana"],
  ["Livestream URL", "URL de diffusion", "直播链接", "ਲਾਈਵਸਟ੍ਰੀਮ URL", "URL de transmisión"],
  ["Donations", "Dons", "捐赠", "ਦਾਨ", "Donaciones"],
  ["Entry", "Entrée", "入口", "ਐਂਟਰੀ", "Entrada"],
  ["Starts", "Début", "开始", "ਸ਼ੁਰੂ", "Empieza"],
  ["Ends", "Fin", "结束", "ਅੰਤ", "Termina"],
  ["Audience", "Public", "对象", "ਦਰਸ਼ਕ", "Público"],
  ["Email overrides", "Courriel — surcharges", "邮件覆盖", "ਈਮੇਲ ਓਵਰਰਾਈਡ", "Anulaciones de correo"],
  ["Email subject", "Objet du courriel", "邮件主题", "ਈਮੇਲ ਵਿਸ਼ਾ", "Asunto del correo"],
  ["Email intro", "Intro du courriel", "邮件引言", "ਈਮੇਲ ਜਾਣ-ਪਛਾਣ", "Intro del correo"],
  ["Published", "Publié", "已发布", "ਪ੍ਰਕਾਸ਼ਿਤ", "Publicado"],
  ["Draft", "Brouillon", "草稿", "ਡਰਾਫਟ", "Borrador"],
  ["Ready", "Prêt", "就绪", "ਤਿਆਰ", "Listo"],
  ["Save draft", "Enregistrer le brouillon", "保存草稿", "ਡਰਾਫਟ ਸੰਭਾਲੋ", "Guardar borrador"],
  ["Publish to Today", "Publier sur Aujourd’hui", "发布到今日", "ਅੱਜ ਤੇ ਪ੍ਰਕਾਸ਼ਿਤ", "Publicar en Hoy"],
  ["Emergency override reason", "Raison de la dérogation d’urgence", "紧急覆盖原因", "ਐਮਰਜੈਂਸੀ ਓਵਰਰਾਈਡ ਕਾਰਨ", "Motivo de anulación de emergencia"],
  ["Short reason required to publish with incomplete fields", "Raison courte requise pour publier avec des champs incomplets", "字段不完整时发布需简短理由", "ਅਧੂਰੇ ਖੇਤਾਂ ਨਾਲ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਨ ਲਈ ਛੋਟਾ ਕਾਰਨ", "Motivo breve para publicar con campos incompletos"],
  ["Publish blocked", "Publication bloquée", "发布已阻止", "ਪ੍ਰਕਾਸ਼ਨ ਬਲਾਕ", "Publicación bloqueada"],
  ["Ready to publish", "Prêt à publier", "可以发布", "ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਨ ਲਈ ਤਿਆਰ", "Listo para publicar"],
  ["Theme days, cafeteria, and pinned logistics look complete.", "Thèmes, cafétéria et logistique épinglée semblent complets.", "主题日、食堂与置顶后勤信息完整。", "ਥੀਮ ਦਿਨ, ਕੈਫੇਟੇਰੀਆ ਅਤੇ ਪਿੰਨ ਲਾਜਿਸਟਿਕਸ ਪੂਰੇ ਲੱਗਦੇ ਹਨ।", "Temas, cafetería y logística fijada parecen completos."],
  ["Save draft anytime. Publish needs a green checklist — or a short emergency override.", "Enregistrez le brouillon en tout temps. Publier exige une liste verte — ou une courte dérogation d’urgence.", "随时可存草稿。发布需完整清单——或简短紧急覆盖。", "ਕਦੇ ਵੀ ਡਰਾਫਟ ਸੰਭਾਲੋ। ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਹਰੀ ਸੂਚੀ — ਜਾਂ ਛੋਟੀ ਐਮਰਜੈਂਸੀ ਓਵਰਰਾਈਡ।", "Guarde el borrador cuando quiera. Publicar exige lista verde — o una anulación breve."],
  ["Draft saved.", "Brouillon enregistré.", "草稿已保存。", "ਡਰਾਫਟ ਸੰਭਾਲਿਆ।", "Borrador guardado."],
  ["Publish blocked — fix the checklist or enter an override reason.", "Publication bloquée — corrigez la liste ou indiquez une dérogation.", "发布已阻止——请修复清单或填写覆盖理由。", "ਪ੍ਰਕਾਸ਼ਨ ਬਲਾਕ — ਸੂਚੀ ਠੀਕ ਕਰੋ ਜਾਂ ਓਵਰਰਾਈਡ ਕਾਰਨ ਲਿਖੋ।", "Publicación bloqueada — corrija la lista o indique un motivo."],
  ["Published with emergency override. Families see it on Today.", "Publié avec dérogation d’urgence. Les familles le voient sur Aujourd’hui.", "已用紧急覆盖发布。家庭可在今日看到。", "ਐਮਰਜੈਂਸੀ ਓਵਰਰਾਈਡ ਨਾਲ ਪ੍ਰਕਾਸ਼ਿਤ। ਪਰਿਵਾਰ ਅੱਜ ਤੇ ਵੇਖਣਗੇ।", "Publicado con anulación de emergencia. Las familias lo ven en Hoy."],
  ["Published. Families see Coup d’œil on Today; cafeteria and events were updated.", "Publié. Les familles voient le Coup d’œil sur Aujourd’hui; cafétéria et événements mis à jour.", "已发布。家庭可在今日看到速览；食堂与活动已更新。", "ਪ੍ਰਕਾਸ਼ਿਤ। ਪਰਿਵਾਰ ਅੱਜ ਤੇ ਝਾਤ ਵੇਖਣਗੇ; ਕੈਫੇਟੇਰੀਆ ਤੇ ਘਟਨਾਵਾਂ ਅੱਪਡੇਟ।", "Publicado. Las familias ven el vistazo en Hoy; cafetería y eventos actualizados."],
  ["Compose", "Composer", "编辑", "ਲਿਖੋ", "Redactar"],
  ["Parent preview", "Aperçu parent", "家长预览", "ਮਾਪੇ ਪੂਰਵਝਲਕ", "Vista previa para padres"],
  ["Where it lands", "Où ça aboutit", "落地位置", "ਕਿੱਥੇ ਲੱਗਦਾ ਹੈ", "Dónde aterriza"],
  ["No new parent module — publish fans into surfaces families already use.", "Pas de nouveau module parent — la publication alimente les surfaces déjà utilisées.", "无新家长模块——发布写入现有界面。", "ਕੋਈ ਨਵਾਂ ਮਾਪੇ ਮੋਡੀਊਲ ਨਹੀਂ — ਪ੍ਰਕਾਸ਼ਨ ਮੌਜੂਦਾ ਸਤਹਾਂ ਵਿਚ ਜਾਂਦਾ ਹੈ।", "Sin módulo nuevo para padres — la publicación alimenta superficies existentes."],
  ["Published. Fan-out updated Cafeteria, Events, Inbox, and Today reminders.", "Publié. Diffusion vers Cafétéria, Événements, Boîte de réception et rappels Aujourd’hui.", "已发布。已同步到食堂、活动、收件箱和今日提醒。", "ਪ੍ਰਕਾਸ਼ਿਤ। ਕੈਫੇਟੇਰੀਆ, ਘਟਨਾਵਾਂ, ਇਨਬਾਕਸ ਤੇ ਅੱਜ ਯਾਦ-ਦਿਹਾਨੀਆਂ ਅੱਪਡੇਟ।", "Publicado. Difusión a Cafetería, Eventos, Bandeja y recordatorios de Hoy."],
  ["Published with emergency override. Fan-out updated existing parent surfaces.", "Publié avec dérogation d’urgence. Surfaces parentales existantes mises à jour.", "已用紧急覆盖发布。已更新现有家长界面。", "ਐਮਰਜੈਂਸੀ ਓਵਰਰਾਈਡ ਨਾਲ ਪ੍ਰਕਾਸ਼ਿਤ। ਮੌਜੂਦਾ ਮਾਪੇ ਸਤਹਾਂ ਅੱਪਡੇਟ।", "Publicado con anulación de emergencia. Superficies de padres actualizadas."],
  ["Open Cafeteria, Events, or Today — Coup d’œil lands there.", "Ouvrez Cafétéria, Événements ou Aujourd’hui — le Coup d’œil y aboutit.", "打开食堂、活动或今日——速览落在那里。", "ਕੈਫੇਟੇਰੀਆ, ਘਟਨਾਵਾਂ ਜਾਂ ਅੱਜ ਖੋਲ੍ਹੋ — ਝਾਤ ਉੱਥੇ ਲੱਗਦੀ ਹੈ।", "Abra Cafetería, Eventos o Hoy — el vistazo aterriza ahí."],
  ["Email preview", "Aperçu courriel", "邮件预览", "ਈਮੇਲ ਪੂਰਵਝਲਕ", "Vista previa del correo"],
  ["Email digest preview", "Aperçu du digest courriel", "邮件摘要预览", "ਈਮੇਲ ਡਾਈਜੈਸਟ ਝਲਕ", "Vista previa del resumen"],
  ["School week", "Semaine scolaire", "教学周", "ਸਕੂਲ ਹਫ਼ਤਾ", "Semana escolar"],
  ["New empty week", "Nouvelle semaine vide", "新建空周", "ਨਵਾਂ ਖਾਲੀ ਹਫ਼ਤਾ", "Nueva semana vacía"],
  ["Monday date (YYYY-MM-DD)", "Date du lundi (AAAA-MM-JJ)", "周一日期 (YYYY-MM-DD)", "ਸੋਮਵਾਰ ਮਿਤੀ (YYYY-MM-DD)", "Fecha del lunes (AAAA-MM-DD)"],
  ["Build one structured week — themes, cafeteria, events with logistics, and notes — then publish to parent Today.", "Composez une semaine structurée — thèmes, cafétéria, événements avec logistique et notes — puis publiez sur Aujourd’hui.", "编排结构化一周——主题、食堂、带后勤的活动与备注——然后发布到家长今日。", "ਇੱਕ ਢਾਂਚਾਬੱਧ ਹਫ਼ਤਾ ਬਣਾਓ — ਥੀਮ, ਕੈਫੇਟੇਰੀਆ, ਲਾਜਿਸਟਿਕਸ ਵਾਲੀਆਂ ਘਟਨਾਵਾਂ ਤੇ ਨੋਟ — ਫਿਰ ਮਾਪਿਆਂ ਦੇ ਅੱਜ ਤੇ ਪ੍ਰਕਾਸ਼ਿਤ।", "Arme una semana estructurada — temas, cafetería, eventos con logística y notas — y publíquela en Hoy."],
  ["Short dress-up labels for Mon–Fri. Empty days block publish.", "Courtes étiquettes de déguisement lun–ven. Les jours vides bloquent la publication.", "周一至周五简短装扮标签。空日会阻止发布。", "ਸੋਮ–ਸ਼ੁੱਕਰ ਲਈ ਛੋਟੇ ਪਹਿਰਾਵੇ ਲੇਬਲ। ਖਾਲੀ ਦਿਨ ਪ੍ਰਕਾਸ਼ਨ ਰੋਕਦੇ ਹਨ।", "Etiquetas cortas de disfraz lun–vie. Los días vacíos bloquean la publicación."],
  ["Bind or edit five mains. Order CTA always opens Harbor cafeteria.", "Liez ou modifiez cinq plats. Le CTA ouvre toujours la cafétéria Harbor.", "绑定或编辑五个主菜。点餐按钮始终打开 Harbor 食堂。", "ਪੰਜ ਮੁੱਖ ਭੋਜਨ ਬਾਈਂਡ/ਸੋਧੋ। ਆਰਡਰ CTA ਹਮੇਸ਼ਾ Harbor ਕੈਫੇਟੇਰੀਆ ਖੋਲ੍ਹਦਾ ਹੈ।", "Vincule o edite cinco platos. El CTA siempre abre la cafetería Harbor."],
  ["Logistics fields (entry, pickup, livestream, donations) stay structured — not buried in prose.", "Les champs logistiques (entrée, récupération, diffusion, dons) restent structurés — pas noyés dans le texte.", "后勤字段（入口、接送、直播、捐赠）保持结构化——不埋在段落里。", "ਲਾਜਿਸਟਿਕਸ ਖੇਤ (ਐਂਟਰੀ, ਪਿਕਅੱਪ, ਲਾਈਵ, ਦਾਨ) ਢਾਂਚੇ ਵਿਚ ਰਹਿੰਦੇ ਹਨ — ਲਿਖਤ ਵਿਚ ਦੱਬੇ ਨਹੀਂ।", "Los campos de logística (entrada, recogida, transmisión, donaciones) quedan estructurados — no enterrados en prosa."],
  ["No events yet.", "Aucun événement pour l’instant.", "暂无活动。", "ਹਾਲੇ ਕੋਈ ਘਟਨਾ ਨਹੀਂ।", "Aún no hay eventos."],
  ["No notes yet.", "Aucune note pour l’instant.", "暂无备注。", "ਹਾਲੇ ਕੋਈ ਨੋਟ ਨਹੀਂ।", "Aún no hay notas."],
  ["No events", "Aucun événement", "无活动", "ਕੋਈ ਘਟਨਾ ਨਹੀਂ", "Sin eventos"],
  ["No notes", "Aucune note", "无备注", "ਕੋਈ ਨੋਟ ਨਹੀਂ", "Sin notas"],
  ["Open in Harbor", "Ouvrir dans Harbor", "在 Harbor 中打开", "Harbor ਵਿਚ ਖੋਲ੍ਹੋ", "Abrir en Harbor"],
  ["See the full week in Harbor", "Voir toute la semaine dans Harbor", "在 Harbor 查看整周", "Harbor ਵਿਚ ਪੂਰਾ ਹਫ਼ਤਾ ਵੇਖੋ", "Ver toda la semana en Harbor"],
  ["No email is sent in this prototype — preview only.", "Aucun courriel n’est envoyé dans ce prototype — aperçu seulement.", "本原型不发送邮件——仅预览。", "ਇਸ ਪ੍ਰੋਟੋਟਾਈਪ ਵਿਚ ਈਮੇਲ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ — ਸਿਰਫ਼ ਝਲਕ।", "En este prototipo no se envía correo — solo vista previa."],
  ["Week of {range}", "Semaine du {range}", "{range} 这一周", "{range} ਦਾ ਹਫ਼ਤਾ", "Semana del {range}"],
  ["Week of {range} · Abbey-Landry", "Semaine du {range} · Abbey-Landry", "{range} · Abbey-Landry", "{range} · Abbey-Landry", "Semana del {range} · Abbey-Landry"],
  ["Back to Today", "Retour à Aujourd’hui", "返回今日", "ਅੱਜ ਤੇ ਵਾਪਸ", "Volver a Hoy"],
  ["No published week yet.", "Aucune semaine publiée pour l’instant.", "尚无已发布的周。", "ਹਾਲੇ ਕੋਈ ਪ੍ਰਕਾਸ਼ਿਤ ਹਫ਼ਤਾ ਨਹੀਂ।", "Aún no hay una semana publicada."],
  ["Coup d’œil composer is an office tool.", "Le compositeur Coup d’œil est un outil de bureau.", "速览编辑器是办公室工具。", "ਝਾਤ ਕੰਪੋਜ਼ਰ ਦਫ਼ਤਰੀ ਟੂਲ ਹੈ।", "El compositor de vistazo es una herramienta de oficina."],
  ["Special", "Spécial", "特色", "ਖਾਸ", "Especial"],
  ["Sides", "Accompagnements", "配菜", "ਸਾਈਡ", "Acompañamientos"],
  ["Pinned", "Épinglé", "已固定", "ਪਿੰਨ", "Fijado"],
  ["Event {n}", "Événement {n}", "活动 {n}", "ਘਟਨਾ {n}", "Evento {n}"],
  ["Early pickup", "Départ hâtif", "提前接走", "ਜਲਦੀ ਪਿਕਅੱਪ", "Salida temprana"],
  ["Livestream", "Diffusion", "直播", "ਲਾਈਵਸਟ੍ਰੀਮ", "Transmisión"],
].forEach(([en, fr, zh, pa, es]) => {
  BOOK[en] = { fr, zh, pa, es };
  TO_EN[en] = en;
  [fr, zh, pa, es].forEach((v) => {
    TO_EN[v] = en;
  });
});

function aiBar(id, sourceLang, sourceText) {
  const viewLang = readLang();
  if (viewLang === sourceLang) return "";
  const open = state.showOriginal[id];
  const fromName = LANGS[sourceLang].native;
  const toName = LANGS[viewLang].native;
  return `
    <div class="ai-bar">
      <span>Harbor AI · ${open ? `Original (${fromName})` : `Live ${toName} · from ${fromName}`}</span>
      <button type="button" class="ai-toggle" data-orig="${id}">${tx(open ? "Show translation" : "Show original")}</button>
    </div>
    ${open ? `<p class="orig-line">${sourceText}</p>` : ""}
  `;
}

function bindOriginalToggles() {
  view.querySelectorAll("[data-orig]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.orig;
      state.showOriginal[id] = !state.showOriginal[id];
      render();
    });
  });
}

function langPicker() {
  if (state.role !== "parent") return "";
  return `
    <label class="lang-picker">
      <span>${tx("Read in")}</span>
      <select id="parent-lang">
        ${Object.entries(LANGS)
          .map(([code, meta]) => `<option value="${code}" ${state.parentLang === code ? "selected" : ""}>${meta.native}</option>`)
          .join("")}
      </select>
    </label>`;
}

function bindLangPicker() {
  const sel = document.getElementById("parent-lang");
  if (!sel) return;
  sel.addEventListener("change", () => {
    state.parentLang = sel.value;
    localStorage.setItem("harborLang", state.parentLang);
    render();
  });
}

const ASK_HINTS = {
  fr: ["Quand est la journée photos ?", "Quel est le solde cafétéria ?", "Le bus est-il en retard ?", "Menu de mardi ?"],
  en: ["When is picture day?", "What is Maya's cafeteria balance?", "Is the bus late?", "What's for lunch Tuesday?"],
  zh: ["哪天拍照？", "餐费余额是多少？", "校车晚点了吗？", "周二午餐是什么？"],
  pa: ["ਫੋਟੋ ਵਾਲਾ ਦਿਨ ਕਦੋਂ ਹੈ?", "ਕੈਫੇਟੇਰੀਆ ਬਕਾਇਆ ਕਿੰਨਾ ਹੈ?", "ਕੀ ਬੱਸ ਲੇਟ ਹੈ?", "ਮੰਗਲਵਾਰ ਲੰਚ ਵਿੱਚ ਕੀ ਹੈ?"],
  es: ["¿Cuándo es el día de fotos?", "¿Cuál es el saldo de cafetería?", "¿El autobús viene tarde?", "¿Qué hay de almuerzo el martes?"],
};

const ASK_MISS = {
  fr: "Je n’ai pas encore ça. Essayez journée photos, solde cafétéria, autobus ou menu.",
  en: "I don’t have that yet. Try picture day, cafeteria balance, the bus, or lunch.",
  zh: "暂时没有这条。试试拍照日、餐费余额、校车或午餐。",
  pa: "ਇਹ ਹਾਲੇ ਨਹੀਂ ਮਿਲਿਆ। ਫੋਟੋ ਦਿਨ, ਕੈਫੇਟੇਰੀਆ ਬਕਾਇਆ, ਬੱਸ ਜਾਂ ਲੰਚ ਅਜ਼ਮਾਓ।",
  es: "No encontré eso todavía. Prueba con día de fotos, saldo de cafetería, autobús o almuerzo.",
};

function tokens(s) {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function askIndex() {
  const kid = child();
  const paid = kid.meals.filter((m) => m.bought);
  const nextMeal = kid.meals.find((m) => !m.bought) || kid.meals[0];
  let items = [
    {
      id: "picture",
      keys: ["picture", "photo", "photos", "fotos", "foto", "portrait", "journee", "拍照", "照相", "照片", "ਫੋਟੋ"],
      href: "#/schedule",
      source: "Schedule · Front office",
      fr: "La journée photos est le vendredi 24 octobre à 9 h au gymnase. Portez le vert d’esprit scolaire. Reprises le 12 novembre.",
      en: "Picture day is Friday, Oct 24 at 9:00 in the gym. Wear spirit-day green. Retakes are Nov 12.",
      zh: "拍照日是10月24日周五上午9点，在体育馆。请穿校园精神日绿色。补拍11月12日。",
      pa: "ਫੋਟੋ ਵਾਲਾ ਦਿਨ ਸ਼ੁੱਕਰਵਾਰ 24 ਅਕਤੂਬਰ ਸਵੇਰੇ 9:00 ਜਿਮ ਵਿਚ ਹੈ। ਹਰਾ ਪਹਿਨੋ। ਮੁੜ-ਫੋਟੋ 12 ਨਵੰਬਰ।",
      es: "El día de fotos es el viernes 24 de octubre a las 9:00 en el gimnasio. Usen verde de espíritu escolar. Las repeticiones son el 12 de noviembre.",
    },
    {
      id: "balance",
      keys: ["balance", "solde", "saldo", "cafeteria", "cantine", "account", "cuenta", "money", "dinero", "余额", "餐费", "ਬਕਾਇਆ"],
      href: "#/lunch",
      source: "Meal account",
      fr: `Le solde cafétéria de ${kid.short} est ${"$"}${kid.mealBalance.toFixed(2)}. Déjà facturé cette semaine : ${paid.map((m) => m.name).join(" et ") || "rien"}.`,
      en: `${kid.short}’s cafeteria balance is $${kid.mealBalance.toFixed(2)}. ${paid.map((m) => m.name).join(" and ") || "No meals"} already charged this week.`,
      zh: `${kid.short}的餐费余额是 $${kid.mealBalance.toFixed(2)}。本周已扣：${paid.map((m) => m.name).join("、") || "无"}。`,
      pa: `${kid.short} ਦਾ ਕੈਫੇਟੇਰੀਆ ਬਕਾਇਆ $${kid.mealBalance.toFixed(2)} ਹੈ। ਇਸ ਹਫ਼ਤੇ ਵੱਢਿਆ: ${paid.map((m) => m.name).join(" ਅਤੇ ") || "ਕੁਝ ਨਹੀਂ"}.`,
      es: `El saldo de cafetería de ${kid.short} es $${kid.mealBalance.toFixed(2)}. Ya está cobrado: ${paid.map((m) => m.name).join(" y ") || "nada"} esta semana.`,
    },
    {
      id: "store",
      keys: ["store", "shop", "hoodie", "sweater", "shirt", "tee", "ipad", "boutique", "tienda", "商店", "ਸਟੋਰ"],
      href: "#/store",
      source: "School store",
      fr: "La boutique vend des t-shirts, pulls, capuches, et d’anciens iPads de classe. Retrait au bureau, mardi et jeudi de 15 h 15 à 15 h 45.",
      en: "The school store sells tees, crewnecks, hoodies, and retired classroom iPads. Pickup at the office, Tuesday and Thursday 3:15–3:45.",
      zh: "学校商店出售T恤、圆领衫、连帽衫，以及退役的课堂iPad。办公室取货，周二和周四 15:15–15:45。",
      pa: "ਸਕੂਲ ਸਟੋਰ ਟੀ-ਸ਼ਰਟ, ਕ੍ਰੂਨੈਕ, ਹੁਡੀ ਅਤੇ ਪੁਰਾਣੇ ਕਲਾਸ iPad ਵੇਚਦਾ ਹੈ। ਦਫ਼ਤਰ ਤੋਂ ਲੈਣਾ, ਮੰਗਲਵਾਰ ਤੇ ਵੀਰਵਾਰ 3:15–3:45।",
      es: "La tienda vende camisetas, suéteres, sudaderas e iPads de aula retirados. Recogida en la oficina, martes y jueves 3:15–3:45.",
    },
    {
      id: "lunch-menu",
      keys: ["menu", "lunch", "dejeuner", "almuerzo", "taco", "tuesday", "mardi", "martes", "pasta", "pizza", "soup", "soupe", "午餐", "ਲੰਚ"],
      href: "#/lunch",
      source: "Cafeteria week",
      fr: `Le dîner chaud d’aujourd’hui est ${tx(lunchMenu(LUNCH_TODAY).find((item) => item.cat === "main")?.name || nextMeal.name, "fr")}. Commandez le jour même ou à l’avance jusqu’au vendredi 6 nov. dans Cafétéria.`,
      en: `Today’s hot lunch is ${lunchMenu(LUNCH_TODAY).find((item) => item.cat === "main")?.name || nextMeal.name}. Order that day or ahead through Friday, Nov 6 from Cafeteria.`,
      zh: `今天的热午餐是${tx(lunchMenu(LUNCH_TODAY).find((item) => item.cat === "main")?.name || nextMeal.name, "zh")}。可当天或提前点到11月6日周五，入口在食堂。`,
      pa: `ਅੱਜ ਦਾ ਗਰਮ ਲੰਚ ${tx(lunchMenu(LUNCH_TODAY).find((item) => item.cat === "main")?.name || nextMeal.name, "pa")} ਹੈ। ਉਸ ਦਿਨ ਜਾਂ 6 ਨਵੰਬਰ ਸ਼ੁੱਕਰਵਾਰ ਤੱਕ ਕੈਫੇਟੇਰੀਆ ਤੋਂ ਆਰਡਰ।`,
      es: `El almuerzo caliente de hoy es ${tx(lunchMenu(LUNCH_TODAY).find((item) => item.cat === "main")?.name || nextMeal.name, "es")}. Pida ese día o con anticipación hasta el viernes 6 nov. en Cafetería.`,
    },
    {
      id: "bus",
      keys: ["bus", "autobus", "route", "ruta", "late", "retard", "tarde", "delay", "校车", "晚点", "ਬੱਸ"],
      href: "#/bus",
      source: "Bus · Route 7",
      fr: "La ligne 7 a 12 minutes de retard ce matin. Arrêt toujours Oak et 3rd. Descente à 15 h 38.",
      en: state.busChange + " Afternoon drop is 3:38 at Oak & 3rd.",
      zh: "第7路校车今早晚点12分钟。站点仍是Oak与3rd。下午3:38下车。",
      pa: "ਰੂਟ 7 ਅੱਜ ਸਵੇਰੇ 12 ਮਿੰਟ ਲੇਟ ਹੈ। ਸਟਾਪ ਹਾਲੇ Oak & 3rd। ਦੁਪਹਿਰ 3:38 ਉਤਰਨਾ।",
      es: "La ruta 7 circula 12 minutos tarde esta mañana. La parada sigue en Oak y 3rd. La bajada de la tarde es a las 3:38.",
    },
    {
      id: "dismiss",
      keys: ["dismiss", "pickup", "carpool", "bus 4", "after school", "kids club", "early", "sortie", "ramassage", "放学", "ਛੁੱਟੀ"],
      href: "#/dismiss",
      source: "Dismissal · live board",
      fr: "Aujourd’hui Maya est en file de covoiturage, boucle A, pas la ligne 7. Noah va au Kids Club. Hana prend le Bus 4 au lieu du covoiturage.",
      en: "Today Maya is carpool Loop A, not Route 7. Noah is Kids Club instead of the bus. Hana is taking Bus 4 instead of carpool.",
      zh: "今天Maya走拼车A环，不上7路。Noah去课后托管。Hana改坐4路而不是拼车。",
      pa: "ਅੱਜ ਮਾਇਆ ਕਾਰਪੂਲ ਲੂਪ A, ਰੂਟ 7 ਨਹੀਂ। ਨੋਆ Kids Club। ਹਾਨਾ ਬੱਸ 4, ਕਾਰਪੂਲ ਨਹੀਂ।",
      es: "Hoy Maya va en carpool Loop A, no la ruta 7. Noah va a Kids Club. Hana toma el Bus 4 en vez de carpool.",
    },
    {
      id: "choir",
      keys: ["choir", "chorale", "coro", "合唱", "ਗਾਇਕੀ"],
      href: "#/inbox/c1",
      source: "Ms. Ellison · announcement",
      fr: "La chorale finit plus tard mardi. Maya reste jusqu’à 16 h. L’avis d’autobus tardif est déjà au bureau.",
      en: "Choir runs late Tuesday. Maya stays until 4:00. The late bus note is already with the office.",
      zh: "周二合唱会延迟结束。Maya留到下午4点。晚班校车通知已在办公室。",
      pa: "ਮੰਗਲਵਾਰ ਗਾਇਕੀ ਦੇਰ ਨਾਲ ਖ਼ਤਮ। ਮਾਇਆ 4:00 ਤੱਕ ਰਹੇਗੀ। ਦੇਰ ਵਾਲੀ ਬੱਸ ਦੀ ਨੋਟਿਸ ਦਫ਼ਤਰ ਵਿਚ ਹੈ।",
      es: "El coro termina más tarde el martes. Maya se queda hasta las 4:00. El aviso del autobús tarde ya está en la oficina.",
    },
    {
      id: "curriculum",
      keys: ["curriculum", "pedagogique", "curriculo", "thursday", "jeudi", "jueves", "night", "soiree", "noche", "说明会", "ਪਾਠਕ੍ਰਮ"],
      href: "#/inbox/c2",
      source: "Front office · announcement",
      fr: "La soirée pédagogique est jeudi à 18 h à la cafétéria. La classe 12 présente à 18 h 20.",
      en: "Curriculum night is Thursday at 6:00 in the cafeteria. Room 12 presents at 6:20.",
      zh: "课程说明会周四晚上6点在食堂。12班6:20上场。",
      pa: "ਪਾਠਕ੍ਰਮ ਰਾਤ ਵੀਰਵਾਰ 6:00 ਕੈਫੇਟੇਰੀਆ ਵਿਚ। ਕਮਰਾ 12 6:20 ਵਜੇ ਪੇਸ਼ ਕਰੇਗਾ।",
      es: "La noche de currículo es el jueves a las 6:00 en la cafetería. El salón 12 presenta a las 6:20.",
    },
    {
      id: "walk",
      keys: ["science", "walk", "marche", "caminata", "creek", "permission", "autorisation", "permiso", "orchard", "verger", "huerto", "果园", "徒步", "ਯਾਤਰਾ"],
      href: "#/docs/d2",
      source: "Backpack · Ms. Ellison",
      fr: "La marche scientifique est mercredi de 10 h 30 à 11 h 30 au ruisseau. L’autorisation n’est pas encore signée.",
      en: "Science walk is Wednesday 10:30–11:30 at the creek. The permission slip is still waiting for a signature.",
      zh: "科学徒步周三10:30–11:30在小溪。许可单尚未签字。",
      pa: "ਵਿਗਿਆਨ ਯਾਤਰਾ ਬੁੱਧਵਾਰ 10:30–11:30 ਨਾਲੇ ਵਿਚ। ਇਜਾਜ਼ਤ ਪੱਤਰ ਹਾਲੇ ਅਣ-ਦਸਤਖ਼ਤ ਹੈ।",
      es: "La caminata de ciencias es el miércoles de 10:30 a 11:30 en el arroyo. Falta firmar el permiso.",
    },
    {
      id: "dance",
      keys: ["dance", "danse", "baile", "halloween", "costume", "舞会", "ਡਾਂਸ"],
      href: "#/events/e2",
      source: "Events · Front office",
      fr: "La danse d’Halloween est le vendredi 31 octobre de 18 h à 20 h au gymnase. Costumes sans masque intégral. Confirmez dans Événements.",
      en: "Halloween dance is Friday Oct 31, 6:00–8:00 in the gym. Costumes without face masks. RSVP from Events.",
      zh: "万圣节舞会是10月31日周五晚上6:00–8:00，在体育馆。服装勿戴遮脸面具。请在活动里回复。",
      pa: "ਹੈਲੋਵੀਨ ਡਾਂਸ ਸ਼ੁੱਕਰਵਾਰ 31 ਅਕਤੂਬਰ 6:00–8:00 ਜਿਮ ਵਿਚ। ਚਿਹਰਾ ਢੱਕਣ ਵਾਲੇ ਮਾਸਕ ਨਹੀਂ। ਈਵੈਂਟ ਤੋਂ RSVP।",
      es: "El baile de Halloween es el viernes 31 de octubre de 6:00 a 8:00 en el gimnasio. Disfraces sin máscara. Confirme en Eventos.",
    },
    {
      id: "pizza",
      keys: ["pizza", "kit", "fundraiser", "collecte", "pto", "walkathon", "募捐", "ਫੰਡਰੇਜ਼ਰ"],
      href: "#/events/e7",
      source: "Events · PTO",
      fr: "Les trousses pizza du CPE sont 12 $ chacune. Commande dans Documents, ramassage vendredi 15 h 30 à la cafétéria. Aussi au tableau Événements.",
      en: "PTO pizza kits are $12. Order from Documents, pickup Friday 3:30 in the cafeteria. Also listed under Events.",
      zh: "家委会披萨套装12美元。在文件里订购，周五3:30食堂领取。活动列表里也有。",
      pa: "PTO ਪੀਜ਼ਾ ਕਿੱਟਾਂ $12। ਦਸਤਾਵੇਜ਼ ਤੋਂ ਆਰਡਰ, ਸ਼ੁੱਕਰਵਾਰ 3:30 ਕੈਫੇਟੇਰੀਆ। ਈਵੈਂਟ ਵਿਚ ਵੀ।",
      es: "Los kits de pizza del PTO cuestan $12. Pídalos en Documentos, recogida viernes 3:30 en la cafetería. También están en Eventos.",
    },
    {
      id: "loto",
      keys: ["loto", "loto 500", "lottery", "ticket", "fundraise", "parents committee", "abbey", "playground", "500"],
      href: "#/fundraise/loto500",
      source: "Fundraise · Parents' Committee",
      fr: "Loto 500 — billets 20 $, plafond de 500, tirages du 3 nov. au 1er déc. Achetez en Collecte ou déposez à l’école.",
      en: "Loto 500 — $20 tickets, 500-ticket cap. Enter the order form in Fundraise, then pay online or drop off cash or cheques.",
      zh: "Loto 500 — 每张20美元，限售500张，11月3日至12月1日开奖。在募捐里购买或到校提交。",
      pa: "Loto 500 — $20 ਟਿਕਟ, 500 ਸੀਮਾ, 3 ਨਵੰਬਰ–1 ਦਸੰਬਰ ਡਰਾ। ਫੰਡਰੇਜ਼ ਵਿਚ ਖਰੀਦੋ ਜਾਂ ਸਕੂਲ ਛੱਡੋ।",
      es: "Loto 500 — boletos $20, tope 500, sorteos del 3 nov al 1 dic. Compre en Recaudación o deje en la escuela.",
    },
  ];
  if (state.edition === "mvp") {
    // Cafeteria is in MVP now — keep lunch/balance asks. Dismissal stays Dream-only.
    items = items.filter((item) => item.id !== "dismiss");
  }
  if (kid.id !== "maya") {
    const hide = new Set(["choir", "walk"]);
    return items.filter((item) => !hide.has(item.id)).concat(
      kid.id === "noah"
        ? [
            {
              id: "pumpkin",
              keys: ["pumpkin", "citrouille", "calabaza", "story", "kindergarten", "jardin", "kindergarten", "南瓜", "ਕੱਦੂ"],
              href: "#/inbox/c5",
              source: "Mr. Patel · announcement",
              fr: "Noah va à la bibliothèque mardi à 10 h pour l’histoire de citrouille. Chaussettes de rechange dans le casier.",
              en: "Noah visits the library pumpkin display Tuesday at 10:00. Extra socks are in the cubby.",
              zh: "Noah周二10点去图书馆看南瓜展示。柜子里有备用袜子。",
              pa: "ਨੋਆ ਮੰਗਲਵਾਰ 10:00 ਲਾਇਬ੍ਰੇਰੀ ਕੱਦੂ ਵਿਖਾਵੇ ਤੇ ਜਾਂਦਾ ਹੈ। ਐਕਸਟਰਾ ਜੁਰਾਬਾਂ ਕਬੀਨ ਵਿਚ ਹਨ।",
              es: "Noah visita la calabaza de la biblioteca el martes a las 10:00. Hay calcetines extra en el cubby.",
            },
          ]
        : [
            {
              id: "vball",
              keys: ["volleyball", "volley", "algebra", "quiz", "game", "partido", "quiz", "排球", "ਵਾਲੀਬਾਲ"],
              href: "#/inbox/c6",
              source: "Coach Rivera · announcement",
              fr: "Quiz d’algèbre vendredi. Sortie anticipée mercredi pour le match de volleyball.",
              en: "Algebra quiz Friday. Early dismissal Wednesday for the volleyball away game.",
              zh: "周五代数测验。周三排球客场提前放学。",
              pa: "ਸ਼ੁੱਕਰਵਾਰ ਅਲਜਬਰਾ ਕੁਇਜ਼। ਬੁੱਧਵਾਰ ਵਾਲੀਬਾਲ ਲਈ ਛੇਤੀ ਛੁੱਟੀ।",
              es: "Examen de álgebra el viernes. Salida temprana el miércoles por el partido de voleibol.",
            },
          ]
    );
  }
  return items;
}

function answerAsk(raw) {
  const q = (raw || "").trim();
  if (!q) return null;
  const words = tokens(q);
  const scored = askIndex()
    .map((item) => {
      const overlap = item.keys.filter((k) => words.includes(k) || q.toLowerCase().includes(k)).length;
      return { item, overlap };
    })
    .filter((row) => row.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap);
  const lang = readLang();
  if (!scored.length) {
    return {
      question: q,
      miss: true,
      answer: ASK_MISS[lang] || ASK_MISS.en,
      sources: [],
    };
  }
  const top = scored[0].item;
  return {
    question: q,
    miss: false,
    answer: top[lang] || top.en,
    sources: scored.slice(0, 2).map((row) => ({ href: row.item.href, label: row.item.source })),
  };
}

function askBar(current = "") {
  const lang = readLang();
  const hints = ASK_HINTS[lang] || ASK_HINTS.en;
  const ph = hints[0];
  return `
    <form class="ask-bar" id="ask-form">
      <div class="widget-head">
        <h2>${tx("Ask my portal")}</h2>
      </div>
      <div class="ask-row">
        <input id="ask-q" name="q" value="${current.replace(/"/g, "&quot;")}" placeholder="${ph}" autocomplete="off" />
        <button class="btn" type="submit">${tx("Ask")}</button>
      </div>
      <div class="ask-hints">
        ${hints.map((h) => `<button type="button" class="chip" data-ask="${h.replace(/"/g, "&quot;")}">${h}</button>`).join("")}
      </div>
    </form>`;
}

function bindAsk() {
  const form = document.getElementById("ask-form");
  if (!form) return;
  const go = (q) => {
    const query = (q || "").trim();
    if (!query) return;
    location.hash = "#/ask/" + encodeURIComponent(query);
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    go(document.getElementById("ask-q").value);
  });
  view.querySelectorAll("[data-ask]").forEach((btn) => {
    btn.addEventListener("click", () => go(btn.dataset.ask));
  });
}

function askView(rawQuery) {
  paintChrome("ask");
  const query = rawQuery || "";
  const result = query ? answerAsk(query) : null;
  setCrumbs([
    boardCrumb(),
    { label: "Ask my portal", href: "#/ask" },
  ]);
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${tx("Ask my portal")}</h1>
        <p class="lede">${txf("Skip the newsletter. Ask in {lang} — Harbor reads the schedule, meal account, and recent announcements.", { lang: LANGS[readLang()].native })}</p>
      </div>
    </div>
    ${askBar(query)}
    ${
      result
        ? `<article class="card ask-answer ${result.miss ? "is-miss" : ""}">
            <div class="kicker">Harbor AI</div>
            <p class="ask-q">${result.question}</p>
            <p class="ask-a">${result.answer}</p>
            ${
              result.sources.length
                ? `<div class="ask-sources">${result.sources.map((s) => `<a class="btn ghost" href="${s.href}">${s.label}</a>`).join("")}</div>`
                : ""
            }
          </article>`
        : ""
    }
  `;
  bindAsk();
}

const view = document.getElementById("view");
const crumbs = document.getElementById("crumbs");
const railNav = document.getElementById("rail-nav");

/** Compact filled glyphs for chrome (rail, a few CTAs). Keep the set small. */
const ICONS = {
  home: "M12 3.2 3.5 10.2V21h6.2v-6.1h4.6V21h6.2V10.2L12 3.2Z",
  attendance: "M7 3h10a2 2 0 0 1 2 2v14l-7-3.2L5 19V5a2 2 0 0 1 2-2Zm2 4v2h6V7H9Zm0 4v2h6v-2H9Z",
  messages: "M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-5 4v-4.2A2.5 2.5 0 0 1 4 13.5v-8Z",
  calendar: "M8 3.2h1.8V5h4.4V3.2H16V5h2.2A1.8 1.8 0 0 1 20 6.8V19a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19V6.8A1.8 1.8 0 0 1 5.8 5H8V3.2ZM5.8 9.5V19h12.4V9.5H5.8Zm2.2 2.2h3V14H8v-2.3Zm4.4 0h3V14h-3v-2.3Z",
  events: "M12 3.5a1.2 1.2 0 0 1 1.05.6l1.7 3.05 3.4.55a1.2 1.2 0 0 1 .65 2l-2.45 2.55.55 3.45a1.2 1.2 0 0 1-1.7 1.25L12 15.7l-3.2 1.6a1.2 1.2 0 0 1-1.7-1.25l.55-3.45L5.2 9.7a1.2 1.2 0 0 1 .65-2l3.4-.55L11 4.1A1.2 1.2 0 0 1 12 3.5Z",
  store: "M5 7.2 6.4 3.8h11.2L19 7.2v1.3A2.5 2.5 0 0 1 16 11a2.5 2.5 0 0 1-2.2-1.3A2.5 2.5 0 0 1 12 11a2.5 2.5 0 0 1-1.8-1.3A2.5 2.5 0 0 1 8 11 2.5 2.5 0 0 1 5 8.5V7.2Zm1.5 5.3h11V20H6.5v-7.5Z",
  docs: "M7 3.5h7.2L19 8.3V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7.5 3.5H7Zm6.2.7v4.1H17L13.2 4.2ZM9 12h6v1.6H9V12Zm0 3.2h6V17H9v-1.8Z",
  scan: "M4 7V4.8A1.8 1.8 0 0 1 5.8 3H8v1.8H5.8V7H4Zm12-4h2.2A1.8 1.8 0 0 1 20 4.8V7h-1.8V4.8H16V3ZM4 17h1.8v2.2H8V21H5.8A1.8 1.8 0 0 1 4 19.2V17Zm14.2 2.2H16V21h2.2A1.8 1.8 0 0 0 20 19.2V17h-1.8v2.2ZM8 8h8v8H8V8Z",
  lunch: "M4.5 4.2h2.2v7.1c0 1.7.9 2.6 2.3 2.6s2.3-.9 2.3-2.6V4.2h2.1v7.1c0 2.9-1.9 4.6-4.4 4.6S4.5 14.2 4.5 11.3V4.2Zm13.2 0c2.2 0 3.8 1.5 3.8 3.7v4.6h-2.1V8.1c0-.9-.5-1.4-1.3-1.4h-.4v12.1h-2.1V4.2h2.1Z",
  dismiss: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 1.8a7.2 7.2 0 1 0 0 14.4 7.2 7.2 0 0 0 0-14.4Zm.7 3.2v4.05l3.1 1.85-.9 1.5L11 12.4V8h1.7Z",
  bus: "M6 4.2h12c1.3 0 2.2.9 2.2 2.2v9.2c0 .9-.5 1.6-1.3 1.9l.9 1.7h-1.9l-.7-1.4H7.8l-.7 1.4H5.2l.9-1.7c-.8-.3-1.3-1-1.3-1.9V6.4c0-1.3.9-2.2 2.2-2.2Zm0 2.2v4.4h12V6.4H6Zm1.6 7.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Zm9.2 0a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z",
  class: "M3.8 6.2 12 3.5l8.2 2.7v2.1L12 5.6 3.8 8.3V6.2Zm1.4 3.3h13.6V18H5.2V9.5Zm2.2 2.1v4.2h2.2v-4.2H7.4Zm4.4 0v4.2h2.2v-4.2h-2.2Zm4.4 0v4.2H18v-4.2h-1.8ZM3.5 19h17v1.8h-17V19Z",
  reports: "M6 3.5h9.2L18.5 7v13.5A1.5 1.5 0 0 1 17 22H6a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6 3.5Zm8.2.8v3.2h3.2L14.2 4.3ZM8 11h2.2v7H8v-7Zm4.2 2.5H14V18h-1.8v-4.5Zm4.2-4H18V18h-1.6V9.5Z",
  alerts: "M12 22a2.4 2.4 0 0 0 2.4-2.4H9.6A2.4 2.4 0 0 0 12 22Zm7-5.2V11a7 7 0 1 0-14 0v5.8L3 18.6V20h18v-1.4l-2-1.8Z",
  config:
    "M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.07 7.07 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.59.24-1.13.55-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.83 14.52a.5.5 0 0 0-.12.64l1.92 3.32c.12.22.39.3.6.22l2.39-.96c.5.39 1.04.7 1.63.94l.36 2.54c.05.24.26.42.5.42h3.84c.24 0 .45-.18.5-.42l.36-2.54c.59-.24 1.13-.55 1.63-.94l2.39.96c.22.08.48 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2Z",
  setup:
    "M7 3.5h10A1.5 1.5 0 0 1 18.5 5v14A1.5 1.5 0 0 1 17 20.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Zm1.6 3.2v1.7h6.8V6.7H8.6Zm0 3.8v1.7h6.8v-1.7H8.6Zm0 3.8v1.7h4.4v-1.7H8.6Zm9.2-6.2 1.1 1.1-4.4 4.4-2.2-2.2 1.1-1.1 1.1 1.1 3.3-3.3Z",
  life: "M4.5 19.5V8.2L12 3.8l7.5 4.4v11.3h-5.2v-5.4H9.7v5.4H4.5Zm2.1-1.8h1.3v-5.4h8.2v5.4h1.3V9.1L12 5.7 6.6 9.1v8.6Z",
  transit:
    "M4.2 11.2 12 4.5l7.8 6.7v1.9l-1.6-1.4V19h-4.2v-4.6H9.999V19H5.8v-7.3L4.2 13.1v-1.9Zm3.4 1.2v4.8h1.6v-4.8H7.6Zm7.2 0v4.8h1.6v-4.8h-1.6Z",
  buy: "M7.2 6.2h12.1l-1.2 8.4H8.1L7.2 6.2Zm-.9-2.2 1.1 1.6h11.5l.7-1.6H6.3ZM9 18.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm7.2 0a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z",
  publish:
    "M5 4.5h9.2L19 9.3V19.5A1.5 1.5 0 0 1 17.5 21h-12A1.5 1.5 0 0 1 4 19.5v-13A1.5 1.5 0 0 1 5.5 5H5Zm8.2.8v3.6H17L13.2 5.3ZM8 12.2h8V14H8v-1.8Zm0 3.2h5.5V17H8v-1.6Z",
  glance:
    "M4.5 5.2h15v2.1h-15V5.2Zm0 4.2h15v9.4a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5V9.4Zm2.4 2.2v1.7h4.2v-1.7H6.9Zm0 3.2v1.7h10.2v-1.7H6.9Z",
  duty: "M8.2 3.5h7.6v2.2h3.5V20a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4.3 20V5.7h3.9V3.5Zm1.8 1.6v.6h4V5.1H10Zm-3.9 2.4v12.4h12V7.5H6.1Zm3.2 3.2 1.5 1.5 3.8-3.8 1.3 1.3-5.1 5.1-2.8-2.8 1.3-1.3Z",
  ops: "M4.5 5.2h6.2v6.2H4.5V5.2Zm0 7.4h6.2v6.2H4.5v-6.2Zm8.8-7.4H19.5v6.2h-6.2V5.2Zm0 7.4H19.5v6.2h-6.2v-6.2ZM6.2 6.9v2.8h2.8V6.9H6.2Zm0 7.4v2.8h2.8v-2.8H6.2Zm8.8-7.4v2.8h2.8V6.9h-2.8Zm0 7.4v2.8h2.8v-2.8h-2.8Z",
  cal: "M8 3.2h1.8V5h4.4V3.2H16V5h2.2A1.8 1.8 0 0 1 20 6.8V19a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19V6.8A1.8 1.8 0 0 1 5.8 5H8V3.2ZM5.8 9.5V19h12.4V9.5H5.8Zm2.4 2.4 1.3 1.3 3.4-3.4 1.2 1.2-4.6 4.6-2.5-2.5 1.2-1.2Z",
};

function icon(name, size = 16) {
  const path = ICONS[name];
  if (!path) return "";
  return `<svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
}

function payMark(method, size = 14) {
  if (method === "apple") {
    return `<svg class="pay-mark" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="M16.7 12.1c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8s-1.7-.8-2.9-.7c-1.5.1-2.8.9-3.6 2.2-1.5 2.7-.4 6.6 1.1 8.8.7 1.1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7 2-1.1 2.7-2.1c.8-1.2 1.2-2.4 1.2-2.4s-2.3-.9-2.3-3.4zm-2.1-6.1c.6-.7 1-1.8.9-2.8-1 .1-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.8 1.1.1 2.2-.5 2.9-1.4z"/></svg>`;
  }
  if (method === "google") {
    return `<svg class="pay-mark" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="M21.35 11.1h-9.2v2.9h5.3c-.2 1.3-1.5 3.7-5.3 3.7-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.9 3.7 14.7 2.7 12.15 2.7 7 2.7 2.85 6.9 2.85 12s4.15 9.3 9.3 9.3c5.4 0 8.95-3.8 8.95-9.1 0-.6-.1-1.1-.15-1.1z"/></svg>`;
  }
  return "";
}

function payChoiceLabel(method, label) {
  const mark = payMark(method);
  return mark ? `${mark}<span>${tx(label)}</span>` : tx(label);
}

function homeHref() {
  return "#/";
}

function pill(label, kind = "") {
  const cls = kind === "risk" ? "risk" : kind === "amber" ? "amber" : "";
  return `<span class="pill ${cls}">${tx(label)}</span>`;
}

function statusKind(status) {
  if (status === "Absent" || status === "Late") return "amber";
  if (status === "Left early") return "risk";
  return "";
}

function setCrumbs(items) {
  crumbs.innerHTML = items
    .map((item, i) => {
      const last = i === items.length - 1;
      return last
        ? `<span class="here">${tx(item.label)}</span>`
        : `<a href="${item.href}">${tx(item.label)}</a><span aria-hidden="true">/</span>`;
    })
    .join("");
}

function sourcePill(source) {
  return source === "teacher" ? pill("Teacher") : pill("Office", "amber");
}

function paintChrome(active) {
  const person = people[state.role];
  const kid = child();
  document.getElementById("rail-name").textContent = person.name;
  document.getElementById("rail-role").textContent =
    state.role === "parent"
      ? `${kid.short} · ${tx(kid.grade)} · ${tx(kid.band)}`
      : person.role;
  const meta = document.querySelector(".topbar-meta");
  if (meta) {
    meta.innerHTML =
      state.role === "parent"
        ? `<span class="dot live"></span> ${kid.short} · Cedar Hill K–8 · ${LANGS[state.parentLang].native}`
        : `<span class="dot live"></span> Week of Oct 13 · Cedar Hill K–8`;
  }
  document.getElementById("avatar").textContent = state.role === "parent" ? kid.initials : person.initials;
  document.body.dataset.edition = state.edition;
  document.querySelectorAll("[data-role]").forEach((btn) => {
    btn.classList.toggle("is-on", btn.dataset.role === state.role);
  });
  document.querySelectorAll("[data-edition]").forEach((btn) => {
    btn.classList.toggle("is-on", btn.dataset.edition === state.edition);
  });
  const switcher = document.getElementById("child-switch");
  if (switcher) {
    switcher.hidden = state.role !== "parent";
    switcher.innerHTML = students
      .map((s) => {
        const n = childUnread(s.id);
        return `
      <button type="button" data-child="${s.id}" class="${s.id === state.childId ? "is-on" : ""}">
        <span class="child-short">${s.short}${badgeMarkup(n)}</span>
        <span class="child-grade">${tx(s.grade)} · ${tx(s.band)}</span>
      </button>`;
      })
      .join("");
  }
  const langSlot = document.getElementById("lang-slot");
  if (langSlot) {
    langSlot.innerHTML = langPicker();
    bindLangPicker();
  }
  const bell = document.getElementById("bell");
  const bellBadge = document.getElementById("bell-badge");
  const alertCount = unreadAlerts().length;
  if (bell) {
    bell.classList.toggle("has-new", alertCount > 0);
    bell.setAttribute(
      "aria-label",
      alertCount ? `${tx("Notifications")}, ${alertCount} ${tx("new")}` : tx("Notifications")
    );
  }
  if (bellBadge) {
    bellBadge.hidden = !alertCount;
    bellBadge.textContent = alertCount > 9 ? "9+" : String(alertCount);
  }
  const menuOpen = document.body.classList.contains("nav-open");
  const menuBtn = document.getElementById("menu-btn");
  if (menuBtn) {
    menuBtn.setAttribute("aria-expanded", String(menuOpen));
    menuBtn.setAttribute("aria-label", menuOpen ? tx("Close menu") : tx("Menu"));
  }
  const prevActive = lastRailActive;
  lastRailActive = active;
  const routeHub = currentNavItems().find(
    (item) => item.children?.length && (item.id === active || item.children.some((child) => child.id === active))
  );
  const routeHubId = routeHub?.id || null;
  // Leave a manually collapsed hub until the user opens it again or moves to another section.
  if (railUserCollapsedHubId && routeHubId !== railUserCollapsedHubId) {
    railUserCollapsedHubId = null;
  }
  // Forced open wins over the route hub so mobile can browse other submenus while still on a leaf.
  // Drop it once the route owns that hub, or after navigating to a leaf under a different hub.
  if (railUserForcedOpenId && routeHubId === railUserForcedOpenId) {
    railUserForcedOpenId = null;
  } else if (
    railUserForcedOpenId &&
    prevActive !== active &&
    routeHubId &&
    routeHubId !== railUserForcedOpenId
  ) {
    railUserForcedOpenId = null;
  }
  let nextOpenId = null;
  if (railUserForcedOpenId && railUserForcedOpenId !== railUserCollapsedHubId) nextOpenId = railUserForcedOpenId;
  else if (routeHubId && routeHubId !== railUserCollapsedHubId) nextOpenId = routeHubId;
  const needsOpenAnim = Boolean(nextOpenId && nextOpenId !== railOpenHubId && !preferReducedMotion());

  railNav.innerHTML = currentNavItems()
    .map((item) => {
      const hasKids = Boolean(item.children?.length);
      const wantOpen = hasKids && item.id === nextOpenId;
      // Start closed when we need an open animation, then flip to is-open on the next frame.
      const open = wantOpen && !needsOpenAnim;
      const hubOn = !hasKids && item.id === active;
      // When expanded, child links carry their own badges; keep the hub rollup only when closed.
      const count = wantOpen ? 0 : navBadgeCount(item.id);
      const chevron = hasKids ? `<span class="rail-chevron" aria-hidden="true"></span>` : "";
      const top = `<a class="rail-link ${hubOn ? "is-active" : ""} ${open ? "is-expanded" : ""} ${hasKids ? "has-kids" : ""}" href="${item.href}" data-nav="${item.id}" ${hasKids ? `role="button" aria-expanded="${open}"` : ""}><span class="rail-link-main"><span>${tx(item.label)}</span></span><span class="rail-link-end">${badgeMarkup(count)}${chevron}</span></a>`;
      if (!hasKids) {
        return `<div class="rail-group">${top}</div>`;
      }
      const subs = item.children
        .map((child) => {
          const childCount = leafNavBadge(child.id);
          return `<a class="rail-link rail-sublink ${child.id === active ? "is-active" : ""}" href="${child.href}" data-nav="${child.id}" tabindex="${open || (wantOpen && needsOpenAnim) ? "0" : "-1"}"><span class="rail-link-main"><span>${tx(child.label)}</span></span>${badgeMarkup(childCount)}</a>`;
        })
        .join("");
      return `<div class="rail-group ${open ? "is-open" : ""}" data-hub="${item.id}">${top}<div class="rail-subnav" role="group" aria-label="${tx(item.label)}" ${open ? "" : 'aria-hidden="true" inert'}><div class="rail-subnav-inner">${subs}</div></div></div>`;
    })
    .join("");

  if (needsOpenAnim) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const group = railNav.querySelector(`[data-hub="${nextOpenId}"]`);
        if (!group) return;
        group.classList.add("is-open");
        const hubLink = group.querySelector(".rail-link.has-kids");
        hubLink?.classList.add("is-expanded");
        hubLink?.setAttribute("aria-expanded", "true");
        const sub = group.querySelector(".rail-subnav");
        if (sub) {
          sub.removeAttribute("aria-hidden");
          sub.removeAttribute("inert");
        }
        group.querySelectorAll(".rail-sublink").forEach((link) => link.setAttribute("tabindex", "0"));
      });
    });
  }
  railOpenHubId = nextOpenId;
}

function reminderBanner() {
  const nextReminder = unreadAlerts().find((alert) => alert.kind === "reminder");
  if (!nextReminder) return "";
  return `
    <div class="banner">
      <div>
        <strong>${tx("Reminder")}</strong>
        ${tx(nextReminder.title)} — ${tx(nextReminder.body)}
      </div>
      <a class="btn ghost" href="#/alerts">${tx("Notifications")}</a>
    </div>`;
}

function alertGroup(title, list, { href, extra } = {}) {
  return `
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx(title)}</h2>
        ${href ? `<a href="${href}">${extra || tx("See all")} ${badgeMarkup(list.filter((alert) => alert.unread).length)}</a>` : `<span class="kicker">${list.filter((alert) => alert.unread).length || tx("None")} ${tx("new")}</span>`}
      </div>
      ${
        list.length
          ? list
              .map(
                (alert) => `
        <a class="list-row ${alert.unread ? "is-new" : ""}" href="${alertHref(alert)}" data-alert="${alert.id}">
          <div class="title-block">
            <span class="kicker">${tx(alert.when)} · ${tx(alert.kind === "reminder" ? "Reminder" : "Notification")}</span>
            <strong>${tx(alert.title)}</strong>
            <span class="kicker">${tx(alert.body)}</span>
          </div>
          ${alert.unread ? pill("New", "risk") : pill("Read")}
        </a>`
              )
              .join("")
          : `<p class="doc-empty">${tx("Nothing in this pile.")}</p>`
      }
    </section>`;
}

function bindAlertRows() {
  view.querySelectorAll("[data-alert]").forEach((row) => {
    row.addEventListener("click", () => {
      const alert = state.alerts.find((item) => item.id === row.dataset.alert);
      if (alert) alert.unread = false;
    });
  });
}

function widgetTodayAlerts() {
  const items = visibleAlerts();
  const reminders = items.filter((alert) => alert.kind === "reminder");
  const notices = items.filter((alert) => alert.kind !== "reminder");
  return `
    <div class="grid-2 today-alerts">
      ${alertGroup("Reminders", reminders, { href: "#/alerts" })}
      ${alertGroup("Notifications", notices, { href: "#/alerts" })}
    </div>`;
}

function parentCalHref() {
  return state.edition === "mvp" ? "#/schedule" : "#/calendar";
}

function parentDashTodayIso() {
  // Cafeteria “today” is the live school day for the board.
  return LUNCH_TODAY;
}

function parentWeekDays() {
  const today = parentDashTodayIso();
  const week = mondayIso(today);
  const days = [];
  for (let i = 0; i < 5; i += 1) {
    const dt = parseIso(week);
    dt.setDate(dt.getDate() + i);
    const iso = isoDay(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const meta = lunchDateMeta(iso);
    const schedule = kidSchedule().filter((item) => item.day === meta.dow);
    const events = kidEvents().filter((item) => eventIso(item) === iso);
    days.push({ ...meta, schedule, events, isToday: iso === today });
  }
  return days;
}

function parentFocusWeek() {
  const days = parentWeekDays();
  const calHref = parentCalHref();
  return `
    <section class="card panel parent-week">
      <div class="widget-head">
        <h2>${tx("This week")}</h2>
        <a href="${calHref}">${tx("Schedule")}</a>
      </div>
      <div class="parent-week-grid" role="list">
        ${days
          .map((day) => {
            const theme = glanceThemeForIso(day.iso);
            const bits = [
              ...(theme ? [theme] : []),
              ...day.schedule.slice(0, 2).map((item) => `${item.time} ${tx(item.title)}`),
              ...day.events.slice(0, 1).map((item) => tx(item.title)),
            ].slice(0, 3);
            return `
          <a class="parent-day ${day.isToday ? "is-today" : ""}" href="${calHref}" role="listitem" ${day.isToday ? 'aria-current="date"' : ""}>
            <span class="kicker">${tx(day.dow)}${day.isToday ? ` · ${tx("Today")}` : ""}</span>
            <strong>${day.day}</strong>
            <span class="parent-day-bits">${bits.length ? bits.join(" · ") : "—"}</span>
          </a>`;
          })
          .join("")}
      </div>
    </section>`;
}

function parentFocusLunch() {
  const iso = parentDashTodayIso();
  const meta = lunchDateMeta(iso);
  const mains = lunchMains(iso).slice(0, 2);
  const ordered = lunchLinesForChild(iso, child().id);
  const bag = cartLines().filter((line) => line.iso === iso);
  const bagTotal = dayCartTotal(iso);
  const orderedLabel = ordered.map((line) => tx(line.name)).join(" · ");
  const picked = selectedMainId(iso);
  return `
    <section class="card panel parent-lunch">
      <div class="widget-head">
        <h2>${tx("Cafeteria")}</h2>
        <a href="#/lunch">${tx(meta.dow)} ${meta.day} · ${tx("Full menu")}</a>
      </div>
      ${
        ordered.length
          ? `<p class="parent-lunch-status"><strong>${tx("Ordered")}</strong> · ${orderedLabel}</p>`
          : bag.length
            ? `<p class="parent-lunch-status"><strong>${tx("In bag")}</strong> · ${money(bagTotal)}</p>`
            : `<p class="parent-lunch-status kicker">${tx("Packed lunch")} · ${tx("Today’s main")} · ${tx("Pick one")}</p>`
      }
      <div class="lunch-mains parent-lunch-mains">
        ${mains.map((item) => lunchMainCard(iso, item, picked === item.id || ordered.some((line) => line.itemId === item.id))).join("")}
      </div>
      <div class="parent-lunch-foot">
        ${
          bagTotal
            ? `<a class="btn" href="#/lunch/cart">${tx("Check out")} · ${money(bagTotal)}</a>`
            : `<span class="kicker">${tx("Packed lunch")}</span>`
        }
        <a class="btn ghost" href="#/lunch">${tx("Full menu")}</a>
      </div>
    </section>`;
}

function parentFocusComingUp() {
  const upcoming = kidEvents().slice(0, 5);
  return `
    <section class="card panel parent-coming">
      <div class="widget-head">
        <h2>${tx("Coming up")}</h2>
        <a href="#/events">${tx("See all")} ${badgeMarkup(unreadEventsCount())}</a>
      </div>
      ${
        upcoming.length
          ? `<ul class="parent-lunch-list parent-coming-list">
              ${upcoming
                .map((item) => {
                  const href = item.campaignId ? `#/fundraise/${item.campaignId}` : `#/events/${item.id}`;
                  const meta = eventKindMeta(item.kind);
                  return `
                <li>
                  <a class="parent-coming-row ${item.unread ? "is-new" : ""}" href="${href}">
                    <span>
                      <strong>${tx(item.title)}</strong>
                      <span class="kicker">${tx(meta.singular)} · ${tx(item.when)}${item.where ? ` · ${tx(item.where)}` : ""}</span>
                    </span>
                    <span class="parent-event-tags">
                      ${item.going ? pill("Going") : item.unread ? pill("New", "risk") : pill(meta.singular, eventKindTone(item.kind))}
                    </span>
                  </a>
                </li>`;
                })
                .join("")}
            </ul>`
          : `<p class="doc-empty">${tx("No events in this pile.")}</p>`
      }
    </section>`;
}

function parentFocusHome() {
  paintChrome("home");
  setCrumbs([boardCrumb()]);
  const kid = child();
  const dreamDismiss =
    state.edition === "dream"
      ? (() => {
          const plan = todayDismiss(kid.id);
          return `<div class="banner ${plan.change ? "risk" : ""}">
      <div>
        <strong>${plan.change ? tx("Dismissal change") : tx("Dismissal today")}</strong>
        ${tx(dismissMode(plan.mode).title)} · ${tx(plan.detail)}${plan.note ? ` · ${tx(plan.note)}` : ""}
      </div>
      <a class="btn ghost" href="#/dismiss">${tx("Live board")}</a>
    </div>`;
        })()
      : "";
  view.innerHTML = `
    ${notice()}
    ${state.edition === "mvp" ? reminderBanner() : ""}
    ${dreamDismiss}
    <div class="hero">
      <div>
        <h1>${txf("{name}’s day.", { name: kid.name })}</h1>
        <p class="lede">${txf("{grade} · {band} with {teacher} in {room}.", { grade: tx(kid.grade), band: tx(kid.band), teacher: kid.teacher, room: kid.room })}</p>
      </div>
      ${state.edition === "mvp" ? configureBtn() : ""}
    </div>
    <div class="parent-focus">
      <div class="parent-focus-grid">
        <div class="parent-focus-main">
          ${askBar()}
          ${parentFocusWeek()}
        </div>
        <div class="parent-coming-slot">
          ${parentFocusComingUp()}
        </div>
      </div>
      ${parentFocusLunch()}
    </div>
  `;
  bindAsk();
  bindLunchQty(parentFocusHome);
}

function alertsView() {
  paintChrome("alerts");
  const home = state.edition === "mvp" ? boardCrumb() : { label: state.role === "parent" ? "Today" : "Home", href: "#/" };
  setCrumbs([home, { label: "Notifications", href: "#/alerts" }]);
  const items = visibleAlerts();
  const reminders = items.filter((alert) => alert.kind === "reminder");
  const notices = items.filter((alert) => alert.kind !== "reminder");
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Catch it tonight, not at the door.")}</h1>
        <p class="lede">${
          state.role === "parent"
            ? txf("Reminders and new papers for {name}. Library books, early dismissals, and anything that just landed in Documents.", {
                name: child().short,
              })
            : "Send a reminder families will see tonight. The seeded examples stay; this is how new ones get on the board."
        }</p>
      </div>
      ${unreadAlerts().length ? `<button class="btn ghost" type="button" id="alerts-clear">${tx("Mark all read")}</button>` : ""}
    </div>
    ${isParentRole() ? "" : reminderComposer()}
    <div class="doc-stack" style="${isParentRole() ? "" : "margin-top:16px"}">
      ${alertGroup("Reminders", reminders)}
      ${alertGroup("Notifications", notices)}
    </div>
  `;
  document.getElementById("alerts-clear")?.addEventListener("click", () => {
    visibleAlerts().forEach((alert) => {
      alert.unread = false;
    });
    alertsView();
  });
  bindAlertRows();
  if (!isParentRole()) bindReminderComposer(() => alertsView());
}

function notice() {
  if (!state.notice) return "";
  return `<div class="banner"><span>${state.notice}</span></div>`;
}

function parentHome() {
  parentFocusHome();
}

function boardCrumb() {
  if (state.edition === "mvp") {
    if (state.role === "teacher") return { label: "Class board", href: "#/" };
    if (state.role === "admin") return { label: "School board", href: "#/" };
    return { label: "Today", href: "#/" };
  }
  if (state.role === "teacher") return { label: "My class", href: "#/" };
  if (state.role === "admin") return { label: "School", href: "#/" };
  return { label: "Today", href: "#/" };
}

function attendance() {
  paintChrome("attendance");
  setCrumbs([
    boardCrumb(),
    { label: "Attendance", href: "#/attendance" },
  ]);
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Attendance")}</h1>
        <p class="lede">${txf("See the week, then tell the office if {name} will be absent, late, or leaving early.", { name: child().short })}</p>
      </div>
          <a class="btn" href="#/attendance/report">${tx("Report a change")}</a>
    </div>
    <section class="card panel">
      ${child().attendance
        .map(
          (d) => `
        <div class="list-row">
          <div class="title-block">
            <strong>${d.day}</strong>
            <span class="kicker">${d.note ? tx(d.note) : tx("No note")}</span>
          </div>
          ${pill(d.status, statusKind(d.status))}
        </div>`
        )
        .join("")}
    </section>
  `;
}

function attendanceReport() {
  paintChrome("attendance");
  setCrumbs([
    boardCrumb(),
    { label: "Attendance", href: "#/attendance" },
    { label: "Report", href: "#/attendance/report" },
  ]);
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${tx("Tell the office.")}</h1>
        <p class="lede">${
          ridesBus()
            ? txf("This goes to attendance and {teacher}. Bus will be skipped if they’re absent.", { teacher: child().teacher })
            : txf("This goes to attendance and {teacher}. Office will know they walk, not ride.", { teacher: child().teacher })
        }</p>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px">
      <form id="attendance-form">
        <div class="field">
          <label for="kind">${child().short} will be</label>
          <select id="kind" name="kind">
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="Left early">Leaving early</option>
          </select>
        </div>
        <div class="field">
          <label for="day">Day</label>
          <select id="day" name="day">
            ${child().attendance.map((d) => `<option>${d.day}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="note">Note</label>
          <textarea id="note" rows="3" placeholder="Appointment, family day, pickup time…"></textarea>
        </div>
        <button class="btn" type="submit">Send to office</button>
      </form>
    </section>
  `;
  document.getElementById("attendance-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const kind = document.getElementById("kind").value;
    const day = document.getElementById("day").value;
    const note = document.getElementById("note").value.trim();
    const iso = WEEK_DAY_ISO[day];
    upsertAttendance(child().id, iso || day, kind, note || kind);
    state.notice = `${kind} recorded for ${day}. ${child().teacher} and the office can see it.`;
    location.hash = "#/attendance";
  });
}

function reports() {
  paintChrome("reports");
  setCrumbs(crumbsWithHub("reports", { label: "Report cards", href: "#/reports" }));
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${tx("Fall report card")}</h1>
        <p class="lede">${txf("{teacher}’s comments for {name}, {grade}. Spring term opens in March.", { teacher: child().teacher, name: child().name, grade: tx(child().grade) })}</p>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:8px">
      <table class="grades">
        <thead>
            <tr><th>${tx("Subject")}</th><th>${tx("Level")}</th><th>${tx("Comment")}</th></tr>
        </thead>
        <tbody>
          ${child().report
            .map(
              (r) => `
            <tr>
              <td>${tx(r.subject)}</td>
              <td>${pill(r.mark, r.mark === "Meeting" ? "amber" : "")}</td>
              <td>${tx(r.comment)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </section>
  `;
}

const WEEK_DATES = {
  Mon: { ymd: "20261013", stamp: "20261013", label: "Monday, Oct 13" },
  Tue: { ymd: "20261014", stamp: "20261014", label: "Tuesday, Oct 14" },
  Wed: { ymd: "20261015", stamp: "20261015", label: "Wednesday, Oct 15" },
  Thu: { ymd: "20261016", stamp: "20261016", label: "Thursday, Oct 16" },
  Fri: { ymd: "20261017", stamp: "20261017", label: "Friday, Oct 17" },
};

function icsStamp(time) {
  const parts = String(time || "09:00").split(":");
  const h = String(parts[0] || "9").padStart(2, "0");
  const m = String(parts[1] || "00").padStart(2, "0");
  return `${h}${m}00`;
}

function icsEnd(time) {
  const parts = String(time || "09:00").split(":");
  let h = Number(parts[0] || 9);
  let m = Number(parts[1] || 0) + 60;
  h += Math.floor(m / 60);
  m = m % 60;
  return `${String(h).padStart(2, "0")}${String(m).padStart(2, "0")}00`;
}

function icsEscape(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function weekIcs() {
  const events = kidSchedule()
    .map((item) => {
      const day = WEEK_DATES[item.day];
      if (!day) return "";
      const start = icsStamp(item.time);
      const end = icsEnd(item.time);
      return [
        "BEGIN:VEVENT",
        `UID:${item.id}@harbor.cedarhill`,
        "DTSTAMP:20261013T120000Z",
        `DTSTART:${day.stamp}T${start}`,
        `DTEND:${day.stamp}T${end}`,
        `SUMMARY:${icsEscape(item.title)}`,
        `LOCATION:${icsEscape(item.where || "Cedar Hill School")}`,
        `DESCRIPTION:${icsEscape((item.source === "teacher" ? `${child().room} · ` : "Office · ") + "Cedar Hill K–8")}`,
        "END:VEVENT",
      ].join("\r\n");
    })
    .filter(Boolean)
    .join("\r\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Harbor//Cedar Hill K-8//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Cedar Hill K-8 · Week of Oct 13",
    events,
    "END:VCALENDAR",
  ].join("\r\n");
}

function downloadWeekIcs() {
  const blob = new Blob([weekIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "cedar-hill-week-of-oct-13.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function googleEventUrl(item) {
  const day = WEEK_DATES[item.day];
  if (!day) return "#";
  const dates = `${day.stamp}T${icsStamp(item.time)}/${day.stamp}T${icsEnd(item.time)}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: item.title,
    dates,
    location: item.where || "Cedar Hill School",
    details: `${item.source === "teacher" ? child().room : "Office"} · Cedar Hill K–8`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function calendarExportBar() {
  return `
    <div class="cal-export no-print">
      <div class="cal-export-wrap">
        <button type="button" class="btn" id="cal-export" aria-haspopup="menu" aria-expanded="false" aria-controls="cal-export-list">
          ${tx("Export calendar")}
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path fill="currentColor" d="M7.4 9.2 12 13.8l4.6-4.6 1.4 1.4L12 16.6 6 10.6z"/>
          </svg>
        </button>
        <div class="cal-export-list" id="cal-export-list" hidden role="menu" aria-label="${tx("Export calendar")}">
          <p class="kicker">${tx("Choose Apple Calendar or Google Calendar.")}</p>
          <button type="button" role="menuitem" id="cal-apple">${tx("Apple Calendar")}</button>
          <button type="button" role="menuitem" id="cal-google">${tx("Google Calendar")}</button>
        </div>
      </div>
      <button type="button" class="btn ghost" id="cal-print">${tx("Print")}</button>
    </div>
    <div class="card panel google-events no-print" id="google-events" hidden>
      <h2>${tx("Google Calendar")}</h2>
      <p class="lede" style="margin-bottom:12px">Open an event in Google, or download the week as .ics and import it under Settings → Import.</p>
      ${kidSchedule()
        .map(
          (item) => `
        <a class="list-row" href="${googleEventUrl(item)}" target="_blank" rel="noopener">
          <div class="title-block">
            <span class="kicker">${tx(item.day)} · ${item.time} · ${tx(item.where || "")}</span>
            <strong>${tx(item.title)}</strong>
          </div>
          <span class="pill">Google</span>
        </a>`
        )
        .join("")}
      <div class="actions"><button type="button" class="btn" id="cal-google-ics">Download week .ics</button></div>
    </div>
    <section class="print-week" aria-hidden="true">
      <h1>Cedar Hill School</h1>
      <p>${child().name} · ${tx(child().grade)} · ${tx(child().band)} · ${tx("Week of Oct 13")}</p>
      <div class="week">
        ${["Mon", "Tue", "Wed", "Thu", "Fri"]
          .map((day) => {
            const items = kidSchedule().filter((item) => item.day === day);
            return `<article class="card day"><h3>${WEEK_DATES[day].label}</h3>${
              items.map((item) => `<p>${item.time} · ${tx(item.title)}${item.where ? ` · ${tx(item.where)}` : ""}</p>`).join("") || "<p>—</p>"
            }</article>`;
          })
          .join("")}
      </div>
    </section>`;
}

function onCalExportDocClick(e) {
  const wrap = document.querySelector(".cal-export-wrap");
  if (wrap?.contains(e.target)) return;
  setCalExportOpen(false);
}

function onCalExportKey(e) {
  if (e.key === "Escape") setCalExportOpen(false);
}

function setCalExportOpen(open) {
  const btn = document.getElementById("cal-export");
  const list = document.getElementById("cal-export-list");
  if (!btn || !list) return;
  list.hidden = !open;
  btn.setAttribute("aria-expanded", open ? "true" : "false");
  document.removeEventListener("click", onCalExportDocClick);
  document.removeEventListener("keydown", onCalExportKey);
  if (open) {
    document.addEventListener("click", onCalExportDocClick);
    document.addEventListener("keydown", onCalExportKey);
  }
}

function bindCalendarExport() {
  const list = document.getElementById("cal-export-list");
  document.getElementById("cal-export")?.addEventListener("click", (e) => {
    e.stopPropagation();
    setCalExportOpen(list?.hidden);
  });
  document.getElementById("cal-apple")?.addEventListener("click", () => {
    setCalExportOpen(false);
    const panel = document.getElementById("google-events");
    if (panel) panel.hidden = true;
    downloadWeekIcs();
  });
  document.getElementById("cal-google")?.addEventListener("click", () => {
    setCalExportOpen(false);
    const panel = document.getElementById("google-events");
    if (panel) panel.hidden = !panel.hidden;
  });
  document.getElementById("cal-google-ics")?.addEventListener("click", downloadWeekIcs);
  document.getElementById("cal-print")?.addEventListener("click", () => window.print());
}

function calendar() {
  paintChrome("calendar");
  setCrumbs(crumbsWithHub("calendar", { label: "Calendar", href: "#/calendar" }));
  const who = state.role === "parent" ? child().short : "Cedar Hill";
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${tx("Week of Oct 13")}</h1>
        <p class="lede">${
          state.role === "parent"
            ? txf("{name}’s week at Cedar Hill K–8. Class holds and office events that change pickup.", { name: who })
            : tx("Class holds and office events that change pickup this week.")
        }</p>
      </div>
    </div>
    ${calendarExportBar()}
    ${weekBoardHtml()}
    ${yearCalendarHtml()}
  `;
  bindCalendarExport();
  bindYearCalendar();
}

function lunchCrumbs(extra) {
  const label = state.role === "teacher" ? "Lunch list" : state.role === "admin" ? "Hot lunch menu" : "Cafeteria";
  return crumbsWithHub("lunch", { label, href: "#/lunch" }, extra || []);
}

function qtyGlyph(kind) {
  if (kind === "minus") {
    return `<svg class="qty-glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M3.25 7.25h9.5v1.5h-9.5z"/></svg>`;
  }
  return `<svg class="qty-glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M7.25 3.25h1.5v3.5h3.5v1.5h-3.5v3.5h-1.5v-3.5h-3.5v-1.5h3.5z"/></svg>`;
}

function qtyControl(iso, item) {
  const qty = cartQty(iso, item.id);
  return `
    <div class="qty" role="group" aria-label="${tx(item.name)}">
      <button type="button" class="qty-btn" data-lunch-iso="${iso}" data-lunch-item="${item.id}" data-lunch-delta="-1" ${qty ? "" : "disabled"} aria-label="${tx("Remove")}">${qtyGlyph("minus")}</button>
      <span class="qty-n">${qty || ""}</span>
      <button type="button" class="qty-btn add" data-lunch-iso="${iso}" data-lunch-item="${item.id}" data-lunch-delta="1" ${qty >= 9 ? "disabled" : ""} aria-label="${tx("Add")}">${qtyGlyph("plus")}</button>
    </div>`;
}

function bindLunchQty(stepOrRender) {
  view.querySelectorAll("[data-lunch-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const iso = btn.dataset.lunchIso;
      const itemId = btn.dataset.lunchItem;
      const delta = Number(btn.dataset.lunchDelta);
      const item = lunchItem(iso, itemId);
      if (item?.cat === "main" && delta > 0) {
        lunchMains(iso).forEach((main) => {
          if (main.id !== itemId) setLunchQty(iso, main.id, 0);
        });
      }
      setLunchQty(iso, itemId, cartQty(iso, itemId) + delta);
      if (typeof stepOrRender === "function") stepOrRender();
      else lunch(stepOrRender);
    });
  });
}

function lunchMains(iso) {
  return lunchMenu(iso).filter((item) => item.cat === "main");
}

function lunchAddOns(iso) {
  return lunchMenu(iso).filter((item) => item.cat !== "main");
}

function lunchGroupCount(iso, cat) {
  return lunchAddOns(iso)
    .filter((item) => item.cat === cat)
    .reduce((sum, item) => sum + cartQty(iso, item.id), 0);
}

function lunchGroupOpen(cat, iso) {
  if (Object.prototype.hasOwnProperty.call(state.lunchOpen, cat)) return state.lunchOpen[cat];
  return lunchGroupCount(iso, cat) > 0;
}

function lunchMainCard(iso, item, on) {
  return `
    <div class="lunch-main ${on ? "is-on" : ""}">
      <div class="title-block">
        <strong>${tx(item.name)}</strong>
        <span class="lunch-item-price">${money(item.price)}</span>
      </div>
      ${qtyControl(iso, item)}
    </div>`;
}

function lunchAddonBlock(iso, cat, title, items) {
  const open = lunchGroupOpen(cat, iso);
  const picked = lunchGroupCount(iso, cat);
  const panelId = `lunch-acc-${cat}`;
  return `
    <section class="lunch-acc-block ${open ? "is-open" : ""}" data-lunch-acc-block="${cat}">
      <button type="button" class="lunch-acc ${open ? "is-open" : ""}" data-lunch-acc="${cat}" aria-expanded="${open}" aria-controls="${panelId}">
        <span class="lunch-acc-lead">
          <span class="lunch-acc-mark" aria-hidden="true"></span>
          <span class="lunch-acc-copy">
            <strong>${tx(title)}</strong>
            <span class="kicker">${picked ? `${picked} ${tx("in bag")}` : `${items.length} ${tx("items")}`}</span>
          </span>
        </span>
        <span class="lunch-acc-trail">
          ${picked ? `<span class="lunch-acc-count">${picked}</span>` : ""}
          <span class="lunch-acc-chev" aria-hidden="true"></span>
        </span>
      </button>
      <div class="lunch-acc-panel" id="${panelId}" role="region" aria-label="${tx(title)}" ${open ? "" : "inert"}>
        <div class="lunch-acc-panel-inner">
          <div class="lunch-mains">
            ${items.map((item) => lunchMainCard(iso, item, cartQty(iso, item.id) > 0)).join("")}
          </div>
        </div>
      </div>
    </section>`;
}

const LUNCH_ADDON_GROUPS = [
  ["sandwich", "Sandwiches"],
  ["salad", "Salad"],
  ["drink", "Beverage"],
  ["dessert", "Dessert"],
];

function selectedMainId(iso) {
  return lunchMains(iso).find((item) => cartQty(iso, item.id) > 0)?.id || "";
}

function dayLineCount(iso) {
  return cartLines()
    .filter((line) => line.iso === iso)
    .reduce((sum, line) => sum + line.qty, 0);
}

function lunchWeekdayRow(weekMonday) {
  const open = new Set(lunchDays().map((day) => day.iso));
  const days = [];
  for (let i = 0; i < 5; i += 1) {
    const dt = parseIso(weekMonday);
    dt.setDate(dt.getDate() + i);
    const iso = isoDay(dt.getFullYear(), dt.getMonth(), dt.getDate());
    days.push({ ...lunchDateMeta(iso), open: open.has(iso) });
  }
  return days;
}

function lunchDayMark(iso) {
  if (lunchLinesForChild(iso, child().id).length) return "ordered";
  if (dayLineCount(iso)) return "bag";
  return "packed";
}

function lunchTodayChipLabel() {
  return ({ en: "Today", fr: "Auj.", zh: "今天", pa: "ਅੱਜ", es: "Hoy" }[readLang()] || "Today");
}

let lunchWeekSliding = false;

function preferReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

function scrollLunchWeekChipIntoView(iso) {
  const scroller = view.querySelector(".lunch-week-track > .lunch-days.is-bar") || view.querySelector(".lunch-days.is-bar");
  if (!scroller) return;
  const chip =
    (iso && scroller.querySelector(`.day-chip[data-lunch-day="${iso}"]`)) ||
    scroller.querySelector(".day-chip.is-today") ||
    scroller.querySelector(".day-chip.is-on");
  if (!chip) return;
  const pad = 8;
  const left = chip.offsetLeft - (scroller.clientWidth - chip.offsetWidth) / 2;
  scroller.scrollLeft = Math.max(0, Math.min(left, scroller.scrollWidth - scroller.clientWidth));
  // Keep the active chip fully visible if centering still clips an edge.
  const chipLeft = chip.offsetLeft;
  const chipRight = chipLeft + chip.offsetWidth;
  if (chipLeft < scroller.scrollLeft + pad) scroller.scrollLeft = Math.max(0, chipLeft - pad);
  else if (chipRight > scroller.scrollLeft + scroller.clientWidth - pad) {
    scroller.scrollLeft = Math.max(0, chipRight - scroller.clientWidth + pad);
  }
}

function lunchDayChipsHtml(weekMonday, selectedIso) {
  return lunchWeekdayRow(weekMonday)
    .map((day) => {
      const mark = day.open ? lunchDayMark(day.iso) : "";
      const label = !day.open ? "—" : mark === "ordered" ? tx("Ordered") : mark === "bag" ? tx("In bag") : tx("Packed");
      const on = day.iso === selectedIso;
      return `
            <button type="button" class="day-chip ${on ? "is-on" : ""} ${day.today ? "is-today" : ""} ${day.open && mark !== "packed" ? "has-order" : ""} ${day.open ? "" : "is-off"}" data-lunch-day="${day.iso}" ${day.today ? 'aria-current="date"' : ""} ${day.open ? "" : "disabled"}>
              <span class="kicker">${tx(day.dow)}${day.today ? `<span class="day-chip-today">${lunchTodayChipLabel()}</span>` : ""}</span>
              <strong>${day.day}</strong>
              <span class="lunch-mark">${label}</span>
            </button>`;
    })
    .join("");
}

function lunchWeekBar(selectedIso) {
  const weeks = lunchWeeks();
  const weekAt = lunchWeekIndex();
  const week = weeks[weekAt] || weeks[0];
  if (!week) return "";
  return `
    <div class="lunch-weekbar">
      <div class="widget-head">
        <h2 data-lunch-week-title>${week.title}</h2>
        <span class="kicker">${tx("Through Nov 6")}</span>
      </div>
      <div class="lunch-week-strip">
        <button type="button" class="lunch-week-nav" data-lunch-week="-1" ${weekAt <= 0 ? "disabled" : ""} aria-label="${tx("Previous week")}">‹</button>
        <div class="lunch-week-viewport">
          <div class="lunch-week-track">
            <div class="lunch-days is-bar">
              ${lunchDayChipsHtml(week.week, selectedIso)}
            </div>
          </div>
        </div>
        <button type="button" class="lunch-week-nav" data-lunch-week="1" ${weekAt >= weeks.length - 1 ? "disabled" : ""} aria-label="${tx("Next week")}">›</button>
      </div>
    </div>`;
}

function lunchWeekIndex() {
  const weeks = lunchWeeks();
  const i = weeks.findIndex((group) => group.days.some((day) => day.iso === state.lunchDay));
  return i >= 0 ? i : 0;
}

function shiftLunchWeek(delta) {
  if (!delta || lunchWeekSliding) return;
  const weeks = lunchWeeks();
  const next = weeks[lunchWeekIndex() + delta];
  if (!next) return;
  const nextIso = next.days[0].iso;
  const commit = () => {
    lunchWeekSliding = false;
    state.lunchDay = nextIso;
    lunch();
  };
  const track = view.querySelector(".lunch-week-track");
  if (!track || preferReducedMotion()) {
    commit();
    return;
  }

  lunchWeekSliding = true;
  view.querySelectorAll("[data-lunch-week]").forEach((btn) => {
    btn.disabled = true;
  });

  const incoming = document.createElement("div");
  incoming.className = "lunch-days is-bar";
  incoming.setAttribute("aria-hidden", "true");
  incoming.innerHTML =
    state.role === "admin"
      ? adminLunchDayChipsHtml(next.week, nextIso)
      : lunchDayChipsHtml(next.week, nextIso);

  const titleEl = view.querySelector("[data-lunch-week-title]");
  track.style.transition = "none";
  if (delta > 0) {
    track.appendChild(incoming);
    track.style.transform = "translateX(0)";
  } else {
    track.insertBefore(incoming, track.firstElementChild);
    track.style.transform = "translateX(-100%)";
  }
  void track.offsetWidth;
  track.style.transition = "";
  track.classList.add("is-sliding");
  requestAnimationFrame(() => {
    track.style.transform = delta > 0 ? "translateX(-100%)" : "translateX(0)";
    if (titleEl) titleEl.textContent = next.title;
  });

  let done = false;
  const finish = (event) => {
    if (event && event.target !== track) return;
    if (done) return;
    done = true;
    track.removeEventListener("transitionend", finish);
    commit();
  };
  track.addEventListener("transitionend", finish);
  setTimeout(finish, 650);
}

function lunchDock() {
  const count = cartCount();
  const iso = state.lunchDay;
  const dayTotal = dayCartTotal(iso);
  const names = cartLines()
    .filter((line) => line.iso === iso)
    .map((line) => tx(lunchItem(line.iso, line.itemId)?.name || ""))
    .filter(Boolean)
    .join(" · ");
  return `
    <div class="lunch-dock no-print">
      <div>
        <strong>${dayTotal ? names : tx("Packed lunch")}</strong>
        <span class="kicker">${dayTotal ? money(dayTotal) : tx("Nothing charged for this day")} · ${child().short}</span>
      </div>
      ${
        count
          ? `<a class="btn lunch-go" href="#/lunch/cart">${tx("Check out")} · ${money(cartTotal())}</a>`
          : `<span class="btn lunch-go is-wait">${tx("Check out")}</span>`
      }
    </div>`;
}

function lunchMenuView() {
  const days = lunchDays();
  if (!days.some((d) => d.iso === state.lunchDay)) state.lunchDay = LUNCH_TODAY;
  const selected = days.find((d) => d.iso === state.lunchDay) || days[0];
  const mains = lunchMains(selected.iso);
  const addOns = lunchAddOns(selected.iso);
  const pickedMain = selectedMainId(selected.iso);
  paintChrome("lunch");
  setCrumbs(lunchCrumbs());
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${txf("{name}’s hot lunch", { name: child().short })}</h1>
        <p class="lede">${tx("Add as many as you need. Change week under the menu. Packed lunch stays the default.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(child().mealBalance)}</div><div class="kicker">${tx("On the account")}</div></div>
      </div>
    </div>
    <article class="card lunch-sheet">
      <header class="lunch-sheet-head">
        <div>
          <div class="kicker">${selected.today ? tx("Today") : tx("Order ahead")}</div>
          <h2>${tx(selected.dow)} ${tx(selected.month)} ${selected.day}</h2>
        </div>
      </header>
      <p class="lunch-section">${tx("Today’s main")} · ${tx("Pick one")}</p>
      <div class="lunch-mains">
        ${mains.map((item) => lunchMainCard(selected.iso, item, pickedMain === item.id)).join("")}
      </div>
      <div class="lunch-addons">
        ${LUNCH_ADDON_GROUPS.map(([cat, title]) => {
          const items = addOns.filter((item) => item.cat === cat);
          if (!items.length) return "";
          return lunchAddonBlock(selected.iso, cat, title, items);
        }).join("")}
      </div>
      ${lunchWeekBar(selected.iso)}
    </article>
    ${lunchDock()}
  `;
  view.querySelectorAll("[data-lunch-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lunchDay = btn.dataset.lunchDay;
      lunch();
    });
  });
  view.querySelectorAll("[data-lunch-week]").forEach((btn) => {
    btn.addEventListener("click", () => shiftLunchWeek(Number(btn.dataset.lunchWeek)));
  });
  bindLunchAccordions(selected.iso);
  bindLunchQty();
  requestAnimationFrame(() => scrollLunchWeekChipIntoView(selected.iso));
}

function bindLunchAccordions(iso) {
  view.querySelectorAll("[data-lunch-acc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.lunchAcc;
      const block = btn.closest("[data-lunch-acc-block]");
      const panel = block?.querySelector(".lunch-acc-panel");
      const next = !lunchGroupOpen(cat, iso);
      state.lunchOpen[cat] = next;
      btn.classList.toggle("is-open", next);
      btn.setAttribute("aria-expanded", String(next));
      block?.classList.toggle("is-open", next);
      if (!panel) return;
      if (next || preferReducedMotion()) {
        if (next) panel.removeAttribute("inert");
        else panel.setAttribute("inert", "");
        return;
      }
      const finish = (event) => {
        if (event && event.target !== panel) return;
        panel.removeEventListener("transitionend", finish);
        if (!lunchGroupOpen(cat, iso)) panel.setAttribute("inert", "");
      };
      panel.addEventListener("transitionend", finish);
      setTimeout(finish, 450);
    });
  });
}

function lunchCartView() {
  const lines = cartLines();
  paintChrome("lunch");
  setCrumbs(lunchCrumbs([{ label: "Cart", href: "#/lunch/cart" }]));
  if (!lines.length) {
    view.innerHTML = `
      ${notice()}
      <div class="hero">
        <div>
          <h1>${tx("Cart is empty")}</h1>
          <p class="lede">${tx("Add mains, sandwiches, drinks, or dessert for today or any day still open.")}</p>
        </div>
        <a class="btn" href="#/lunch">${tx("Back to menu")}</a>
      </div>`;
    return;
  }
  const groups = [];
  lines.forEach((line) => {
    let group = groups.find((g) => g.iso === line.iso);
    if (!group) {
      group = { iso: line.iso, meta: lunchDateMeta(line.iso), lines: [] };
      groups.push(group);
    }
    group.lines.push(line);
  });
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Cart")}</h1>
        <p class="lede">${txf("Hot lunch for {name}. Packed days stay packed until you pay.", { name: child().short })}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(cartTotal())}</div><div class="kicker">${tx("Due today")}</div></div>
      </div>
    </div>
    ${groups
      .map((group) => {
        const meta = group.meta;
        return `
        <section class="card panel">
          <div class="widget-head">
            <h2>${meta.today ? tx("Today") : tx(meta.dow)} · ${tx(meta.month)} ${meta.day}</h2>
            <span class="kicker">${money(dayCartTotal(group.iso))}</span>
          </div>
          ${group.lines
            .map((line) => {
              const item = lunchItem(line.iso, line.itemId);
              if (!item) return "";
              return `
                <div class="lunch-row">
                  <div class="title-block">
                    <strong>${tx(item.name)}</strong>
                    <span class="kicker">${money(item.price)} ${tx("each")}</span>
                  </div>
                  ${qtyControl(line.iso, item)}
                  <span class="lunch-price">${money(item.price * line.qty)}</span>
                </div>`;
            })
            .join("")}
        </section>`;
      })
      .join("")}
    <div class="actions">
      <a class="btn ghost" href="#/lunch">${tx("Keep shopping")}</a>
      <a class="btn" href="#/lunch/pay">${tx("Check out")} · ${money(cartTotal())}</a>
    </div>
  `;
  bindLunchQty("cart");
}

function lunchPayView() {
  if (!cartCount()) {
    location.hash = "#/lunch/cart";
    return;
  }
  paintChrome("lunch");
  setCrumbs(
    lunchCrumbs([
      { label: "Cart", href: "#/lunch/cart" },
      { label: "Pay", href: "#/lunch/pay" },
    ])
  );
  const method = state.lunchPay || "card";
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Pay")}</h1>
        <p class="lede">${tx("Demo checkout — Harbor does not charge a real card. Apple Pay and Google Pay succeed in this prototype.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(cartTotal())}</div><div class="kicker">${child().short}</div></div>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px">
      <h2>${tx("Payment method")}</h2>
      <div class="pay-methods">
        <button type="button" class="pay-choice ${method === "apple" ? "is-on" : ""}" data-pay="apple">${payChoiceLabel("apple", "Apple Pay")}</button>
        <button type="button" class="pay-choice ${method === "google" ? "is-on" : ""}" data-pay="google">${payChoiceLabel("google", "Google Pay")}</button>
        <button type="button" class="pay-choice ${method === "card" ? "is-on" : ""}" data-pay="card">${tx("Credit card")}</button>
        <button type="button" class="pay-choice ${method === "account" ? "is-on" : ""}" data-pay="account">${tx("Family account")}</button>
      </div>
      ${
        method === "card"
          ? `<form id="card-form" class="card-form">
              <div class="field"><label for="card-name">${tx("Name on card")}</label><input id="card-name" autocomplete="cc-name" value="Jordan Bowser" required /></div>
              <div class="field"><label for="card-number">${tx("Card number")}</label><input id="card-number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required /></div>
              <div class="card-grid">
                <div class="field"><label for="card-exp">${tx("Expiry")}</label><input id="card-exp" placeholder="MM/YY" autocomplete="cc-exp" required /></div>
                <div class="field"><label for="card-cvc">${tx("CVC")}</label><input id="card-cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" required /></div>
              </div>
              <button class="btn" type="submit">${tx("Pay")} ${money(cartTotal())}</button>
            </form>`
          : method === "account"
            ? `<p class="lede" style="margin:12px 0">${txf("Charge {amount} to the family meal account. Balance after this order: {balance}.", { amount: money(cartTotal()), balance: money(child().mealBalance - cartTotal()) })}</p>
               <button class="btn" type="button" id="pay-now">${tx("Charge account")}</button>`
            : `<p class="lede" style="margin:12px 0">${tx("Opens the wallet on a phone. In this demo it confirms without leaving Harbor.")}</p>
               <button class="btn pay-wallet ${method === "apple" ? "apple" : "google"}" type="button" id="pay-now">${payMark(method, 16)}${method === "apple" ? tx("Pay with Apple Pay") : tx("Pay with Google Pay")}</button>`
      }
    </section>
  `;
  view.querySelectorAll("[data-pay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lunchPay = btn.dataset.pay;
      lunchPayView();
    });
  });
  document.getElementById("card-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const number = (document.getElementById("card-number").value || "").replace(/\D/g, "");
    const exp = (document.getElementById("card-exp").value || "").trim();
    const cvc = (document.getElementById("card-cvc").value || "").replace(/\D/g, "");
    if (number.length < 13 || number.length > 19 || !/^\d{2}\/\d{2}$/.test(exp) || cvc.length < 3) {
      state.notice = tx("Check the card number, expiry, and CVC. Demo cards like 4242 4242 4242 4242 work.");
      lunchPayView();
      return;
    }
    completeLunchPay("card", number.slice(-4));
  });
  document.getElementById("pay-now")?.addEventListener("click", () => {
    if (method === "account" && child().mealBalance < cartTotal()) {
      state.notice = tx("Not enough on the family account. Use a card or Apple Pay.");
      lunchPayView();
      return;
    }
    completeLunchPay(method);
  });
}

function completeLunchPay(method, last4) {
  const lines = cartLines().map((line) => {
    const item = lunchItem(line.iso, line.itemId);
    return {
      iso: line.iso,
      itemId: line.itemId,
      name: item?.name || line.itemId,
      qty: line.qty,
      price: item?.price || 0,
    };
  });
  const total = cartTotal();
  const order = {
    id: "o" + Date.now(),
    childId: child().id,
    method,
    last4: last4 || "",
    total,
    paidAt: "Just now",
    lines,
  };
  state.lunchOrders.unshift(order);
  if (method === "account") child().mealBalance = Math.round((child().mealBalance - total) * 100) / 100;
  lines.forEach((line) => {
    const weekday = WEEK_ISO[line.iso];
    if (!weekday) return;
    const meal = child().meals.find((m) => m.day === weekday && m.id === line.itemId);
    if (meal) meal.bought = true;
  });
  state.lunchCart[child().id] = [];
  state.notice = "";
  location.hash = "#/lunch/receipt";
  render();
}

function lunchReceiptView() {
  const order = lastLunchOrder();
  paintChrome("lunch");
  setCrumbs(lunchCrumbs([{ label: "Receipt", href: "#/lunch/receipt" }]));
  if (!order) {
    location.hash = "#/lunch";
    return;
  }
  const methodLabel =
    order.method === "apple"
      ? tx("Apple Pay")
      : order.method === "google"
        ? tx("Google Pay")
        : order.method === "account"
          ? tx("Family account")
          : order.last4
            ? txf("Card · {last4}", { last4: order.last4 })
            : tx("Credit card");
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Paid.")}</h1>
        <p class="lede">${txf("{name} is on the cafeteria list. Packed lunch is skipped on those days.", { name: child().short })}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(order.total)}</div><div class="kicker">${methodLabel}</div></div>
      </div>
    </div>
    <section class="card panel">
      ${order.lines
        .map((line) => {
          const meta = lunchDateMeta(line.iso);
          return `
            <div class="list-row">
              <div class="title-block">
                <span class="kicker">${tx(meta.dow)} ${meta.day} · ×${line.qty}</span>
                <strong>${tx(line.name)}</strong>
              </div>
              <span class="lunch-price">${money(line.price * line.qty)}</span>
            </div>`;
        })
        .join("")}
    </section>
    <div class="actions">
      <a class="btn" href="#/lunch">${tx("Order more")}</a>
    </div>
  `;
}

function lunch(step) {
  if (state.role === "admin") return requireStaff() && adminLunch();
  if (state.role === "teacher") return requireStaff() && teacherLunchList();
  if (step === "cart") return lunchCartView();
  if (step === "pay") return lunchPayView();
  if (step === "receipt") return lunchReceiptView();
  return lunchMenuView();
}

function postLunchWeek(week, filename) {
  lunchDaysInWeek(week).forEach((day) => {
    state.lunchMenuByIso[day.iso] = defaultLunchMenu(day.iso);
  });
  const meta = lunchDateMeta(week);
  state.notice = filename
    ? `${filename} is posted for the week of ${tx(meta.dow)} ${meta.day}. Families see it in Cafeteria.`
    : `Typical hot lunch is posted for the week of ${tx(meta.dow)} ${meta.day}. Families see it in Cafeteria.`;
}

function adminLunchDayMark(iso) {
  return Object.prototype.hasOwnProperty.call(state.lunchMenuByIso, iso) ? "posted" : "typical";
}

function adminLunchDayChipsHtml(weekMonday, selectedIso) {
  return lunchWeekdayRow(weekMonday)
    .map((day) => {
      const mark = day.open ? adminLunchDayMark(day.iso) : "";
      const label = !day.open ? "—" : mark === "posted" ? tx("Posted") : tx("Typical");
      const on = day.iso === selectedIso;
      return `
            <button type="button" class="day-chip ${on ? "is-on" : ""} ${day.today ? "is-today" : ""} ${day.open && mark === "posted" ? "has-order" : ""} ${day.open ? "" : "is-off"}" data-lunch-day="${day.iso}" ${day.today ? 'aria-current="date"' : ""} ${day.open ? "" : "disabled"}>
              <span class="kicker">${tx(day.dow)}${day.today ? `<span class="day-chip-today">${lunchTodayChipLabel()}</span>` : ""}</span>
              <strong>${day.day}</strong>
              <span class="lunch-mark">${label}</span>
            </button>`;
    })
    .join("");
}

function adminLunchWeekBar(selectedIso) {
  const weeks = lunchWeeks();
  const weekAt = lunchWeekIndex();
  const week = weeks[weekAt] || weeks[0];
  if (!week) return "";
  return `
    <div class="lunch-weekbar is-admin">
      <div class="widget-head">
        <h2 data-lunch-week-title>${week.title}</h2>
        <span class="kicker">${tx("Through Nov 6")}</span>
      </div>
      <div class="lunch-week-strip">
        <button type="button" class="lunch-week-nav" data-lunch-week="-1" ${weekAt <= 0 ? "disabled" : ""} aria-label="${tx("Previous week")}">‹</button>
        <div class="lunch-week-viewport">
          <div class="lunch-week-track">
            <div class="lunch-days is-bar">
              ${adminLunchDayChipsHtml(week.week, selectedIso)}
            </div>
          </div>
        </div>
        <button type="button" class="lunch-week-nav" data-lunch-week="1" ${weekAt >= weeks.length - 1 ? "disabled" : ""} aria-label="${tx("Next week")}">›</button>
      </div>
    </div>`;
}

function adminLunchItemCard(item) {
  return `
    <div class="lunch-main">
      <div class="title-block">
        <strong>${tx(item.name)}</strong>
        <span class="lunch-item-price">${money(item.price)}</span>
      </div>
      <button type="button" class="lunch-admin-remove" data-remove-item="${item.id}" aria-label="${tx("Remove")} ${tx(item.name)}">
        <svg class="qty-glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M3.25 7.25h9.5v1.5h-9.5z"/></svg>
      </button>
    </div>`;
}

function adminLunchAddonBlock(cat, title, items) {
  const open = lunchGroupOpen(cat, "");
  const panelId = `lunch-admin-acc-${cat}`;
  return `
    <section class="lunch-acc-block ${open ? "is-open" : ""}" data-lunch-acc-block="${cat}">
      <button type="button" class="lunch-acc ${open ? "is-open" : ""}" data-lunch-acc="${cat}" aria-expanded="${open}" aria-controls="${panelId}">
        <span class="lunch-acc-lead">
          <span class="lunch-acc-mark" aria-hidden="true"></span>
          <span class="lunch-acc-copy">
            <strong>${tx(title)}</strong>
            <span class="kicker">${items.length} ${tx(items.length === 1 ? "item" : "items")}</span>
          </span>
        </span>
        <span class="lunch-acc-trail">
          ${items.length ? `<span class="lunch-acc-count">${items.length}</span>` : ""}
          <span class="lunch-acc-chev" aria-hidden="true"></span>
        </span>
      </button>
      <div class="lunch-acc-panel" id="${panelId}" role="region" aria-label="${tx(title)}" ${open ? "" : "inert"}>
        <div class="lunch-acc-panel-inner">
          <div class="lunch-mains">
            ${items.map((item) => adminLunchItemCard(item)).join("")}
          </div>
        </div>
      </div>
    </section>`;
}

function adminLunch() {
  if (!requireStaff()) return;
  const weeks = lunchWeeks();
  const week = weeks.some((g) => g.week === mondayIso(state.lunchDay))
    ? mondayIso(state.lunchDay)
    : weeks[0]?.week || mondayIso(LUNCH_TODAY);
  if (mondayIso(state.lunchDay) !== week) state.lunchDay = lunchDaysInWeek(week)[0]?.iso || LUNCH_TODAY;
  const days = lunchDaysInWeek(week);
  const selected = days.find((d) => d.iso === state.lunchDay) || days[0];
  const menu = selected ? lunchMenu(selected.iso) : [];
  const mains = menu.filter((item) => item.cat === "main");
  const addOns = menu.filter((item) => item.cat !== "main");
  const posted = selected && Object.prototype.hasOwnProperty.call(state.lunchMenuByIso, selected.iso);
  paintChrome("lunch");
  setCrumbs(crumbsWithHub("lunch", { label: "Hot lunch menu", href: "#/lunch" }));
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Post the week’s hot lunch")}</h1>
        <p class="lede">${tx("Upload the cafeteria sheet the vendor sends — PDF, spreadsheet, or a photo. Harbor puts it on the family Cafeteria. You can still edit a day by hand.")}</p>
      </div>
    </div>
    <section class="card panel lunch-upload" style="padding-bottom:18px;margin-bottom:16px">
      <h2>${tx("Weekly menu file")}</h2>
      <p class="lede" style="margin-bottom:12px">${tx("This is the office side. Parents order from Cafeteria. Nothing here charges a card.")}</p>
      <div class="actions">
        <label class="btn">
          ${tx("Upload weekly menu")}
          <input id="menu-file" type="file" accept=".pdf,.csv,.xlsx,.xls,.png,.jpg,.jpeg" hidden />
        </label>
        <button type="button" class="btn ghost" id="menu-typical">${tx("Post typical week")}</button>
      </div>
    </section>
    ${
      selected
        ? `<article class="card lunch-sheet is-admin">
      <header class="lunch-sheet-head">
        <div>
          <div class="kicker">${posted ? tx("Posted for families") : tx("Typical menu until you post")}</div>
          <h2>${tx("Hot lunch")} · ${tx(selected.dow)} ${selected.day} ${tx(selected.month)}</h2>
        </div>
      </header>
      ${
        menu.length
          ? `
      <p class="lunch-section">${tx("Today’s main")}</p>
      <div class="lunch-mains">
        ${mains.map((item) => adminLunchItemCard(item)).join("") || `<p class="doc-empty">${tx("No hot lunch this day. Families will pack.")}</p>`}
      </div>
      <div class="lunch-addons">
        ${LUNCH_ADDON_GROUPS.map(([cat, title]) => {
          const items = addOns.filter((item) => item.cat === cat);
          if (!items.length) return "";
          return adminLunchAddonBlock(cat, title, items);
        }).join("")}
      </div>`
          : `<p class="doc-empty">${tx("No hot lunch this day. Families will pack.")}</p>`
      }
      <form id="menu-item-form" class="lunch-admin-add compose">
        <select id="menu-cat">${LUNCH_CATS.map((c) => `<option value="${c.id}">${tx(c.singular || c.title)}</option>`).join("")}</select>
        <input id="menu-name" placeholder="${tx("Item")}" required />
        <input id="menu-price" inputmode="decimal" placeholder="4.50" required />
        <button class="btn" type="submit">${tx("Add")}</button>
      </form>
      ${adminLunchWeekBar(selected.iso)}
    </article>`
        : ""
    }
  `;
  view.querySelectorAll("[data-lunch-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lunchDay = btn.dataset.lunchDay;
      adminLunch();
    });
  });
  view.querySelectorAll("[data-lunch-week]").forEach((btn) => {
    btn.addEventListener("click", () => shiftLunchWeek(Number(btn.dataset.lunchWeek)));
  });
  if (selected) bindLunchAccordions(selected.iso);
  document.getElementById("menu-typical")?.addEventListener("click", () => {
    postLunchWeek(week);
    adminLunch();
  });
  document.getElementById("menu-file")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    postLunchWeek(week, file?.name || "Weekly menu");
    adminLunch();
  });
  view.querySelectorAll("[data-remove-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!selected) return;
      const next = lunchMenu(selected.iso).filter((item) => item.id !== btn.dataset.removeItem);
      state.lunchMenuByIso[selected.iso] = next;
      adminLunch();
    });
  });
  document.getElementById("menu-item-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!selected) return;
    const price = Number(document.getElementById("menu-price").value);
    const name = document.getElementById("menu-name").value.trim();
    if (!name || !(price >= 0)) return;
    const current = lunchMenu(selected.iso).slice();
    current.push({
      id: "u" + Date.now(),
      cat: document.getElementById("menu-cat").value,
      name,
      price,
    });
    state.lunchMenuByIso[selected.iso] = current;
    adminLunch();
  });
  requestAnimationFrame(() => scrollLunchWeekChipIntoView(selected?.iso));
}

function teacherLunchList() {
  if (!requireStaff()) return;
  const until = parseIso(LUNCH_TODAY);
  until.setDate(until.getDate() + 14);
  const cap = isoDay(until.getFullYear(), until.getMonth(), until.getDate());
  const days = lunchDays().filter((day) => day.iso <= cap);
  if (!days.some((d) => d.iso === state.lunchDay)) state.lunchDay = LUNCH_TODAY;
  const selected = days.find((d) => d.iso === state.lunchDay) || days[0];
  const room = LUNCH_ROOMS.find((r) => r.id === state.lunchRoom) || LUNCH_ROOMS[0];
  const kids = roster.filter((s) => s.room === room.id);
  const buying = kids.filter((s) => lunchLinesForChild(selected.iso, s.id).length);
  paintChrome("lunch");
  setCrumbs(crumbsWithHub("lunch", { label: "Lunch list", href: "#/lunch" }));
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Who has hot lunch")}</h1>
        <p class="lede">${tx("Younger rooms — Kindergarten especially — often walk students to the cafeteria. Harbor lists who already bought a meal. Packed lunches stay off the list. Cedar Hill’s paper process isn’t modeled yet.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${buying.length}/${kids.length}</div><div class="kicker">${tx("Cafeteria today")}</div></div>
      </div>
    </div>
    <div class="event-filters" role="tablist">
      ${LUNCH_ROOMS.map(
        (r) => `
        <button type="button" data-lunch-room="${r.id}" class="${r.id === room.id ? "is-on" : ""}">${tx(r.title)}</button>`
      ).join("")}
    </div>
    <div class="lunch-days" style="margin-bottom:16px">
      ${days
        .slice(0, 6)
        .map(
          (day) => `
        <button type="button" class="day-chip ${day.iso === selected.iso ? "is-on" : ""} ${day.today ? "is-today" : ""}" data-lunch-day="${day.iso}">
          <span class="kicker">${day.today ? tx("Today") : tx(day.dow)}</span>
          <strong>${day.day}</strong>
        </button>`
        )
        .join("")}
    </div>
    <section class="card panel">
      <div class="widget-head">
        <h2>${room.teacher} · ${tx(selected.today ? "Today" : selected.dow)} ${selected.day}</h2>
        <span class="kicker">${buying.length} ${tx("hot lunch")}</span>
      </div>
      ${kids
        .map((s) => {
          const lines = lunchLinesForChild(selected.iso, s.id);
          return `
            <div class="list-row">
              <div class="title-block">
                <strong>${s.name}</strong>
                <span class="kicker">${
                  lines.length
                    ? lines.map((line) => `${line.qty}× ${tx(line.name)}`).join(" · ")
                    : tx("Packed lunch")
                }</span>
              </div>
              ${lines.length ? pill("Hot lunch") : pill("Packed", "amber")}
            </div>`;
        })
        .join("")}
    </section>
  `;
  view.querySelectorAll("[data-lunch-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lunchRoom = btn.dataset.lunchRoom;
      teacherLunchList();
    });
  });
  view.querySelectorAll("[data-lunch-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lunchDay = btn.dataset.lunchDay;
      teacherLunchList();
    });
  });
}

function dismissStatusLabel(status) {
  if (status === "released") return "Released";
  if (status === "called") return "At the door";
  if (status === "sent") return "Sent from class";
  return "Waiting";
}

function dismissStatusTone(status) {
  if (status === "released") return "";
  if (status === "called" || status === "sent") return "amber";
  return "risk";
}

function setDismissStatus(id, status) {
  state.dismissStatus[id] = status;
}

function dismissRow(student, opts = {}) {
  const plan = todayDismiss(student.id);
  const mode = dismissMode(plan.mode);
  const usual = plan.usual;
  const staff = state.role !== "parent";
  return `
    <div class="list-row dismiss-row ${plan.change ? "is-change" : ""}">
      <div class="title-block">
        <span class="kicker">${tx(student.grade)} · ${student.room}${plan.at ? ` · ${plan.at}` : ""}</span>
        <strong>${student.name}</strong>
        <span class="kicker">${tx(mode.title)} · ${tx(plan.detail)}${
          plan.change ? ` · ${tx("was")} ${tx(dismissMode(usual.mode).title)} · ${tx(usual.detail)}` : ""
        }</span>
        ${plan.note ? `<span class="kicker">${tx(plan.note)}</span>` : ""}
      </div>
      <div class="dismiss-side">
        ${plan.change ? pill("Changed", "risk") : ""}
        ${pill(dismissStatusLabel(plan.status), dismissStatusTone(plan.status))}
        ${
          staff
            ? `<div class="dismiss-acts">
                ${
                  opts.classroom && plan.status === "waiting"
                    ? `<button type="button" class="btn ghost" data-dismiss-id="${student.id}" data-dismiss-status="sent">${tx("Send")}</button>`
                    : ""
                }
                ${
                  !opts.classroom && plan.status !== "released"
                    ? `<button type="button" class="btn ghost" data-dismiss-id="${student.id}" data-dismiss-status="called">${tx("At the door")}</button>
                       <button type="button" class="btn" data-dismiss-id="${student.id}" data-dismiss-status="released">${tx("Released")}</button>`
                    : ""
                }
              </div>`
            : ""
        }
      </div>
    </div>`;
}

function bindDismissActions(rerender) {
  view.querySelectorAll("[data-dismiss-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDismissStatus(btn.dataset.dismissId, btn.dataset.dismissStatus);
      markAlertsFor("dismiss");
      rerender();
    });
  });
}

function parentDismiss() {
  const kid = child();
  const plan = todayDismiss(kid.id);
  const usual = usualDismiss(kid.id);
  paintChrome("dismiss");
  setCrumbs(crumbsWithHub("dismiss", { label: "Dismissal", href: "#/dismiss" }));
  view.innerHTML = `
    ${notice()}
    ${
      ridesBus()
        ? `<div class="banner">
            <div>
              <strong>${tx("Live change")}</strong>
              ${tx(state.busChange)}
            </div>
          </div>`
        : ""
    }
    <div class="hero">
      <div>
        <h1>${txf("{name}’s dismissal today", { name: kid.short })}</h1>
        <p class="lede">${tx("Usual plan stays unless you change it. Room and duty staff see the same board — bus loop, carpool, Kids Club, or the office.")}</p>
      </div>
      <div class="stat-row">
        <div>
          <div class="num">${tx(dismissMode(plan.mode).title)}</div>
          <div class="kicker">${tx(plan.detail)}</div>
        </div>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
      <div class="widget-head">
        <h2>${tx("Today")}</h2>
        ${plan.change ? pill("Changed", "risk") : pill("Usual")}
      </div>
      <div class="list-row">
        <div class="title-block">
          <span class="kicker">${tx(dismissMode(plan.mode).lane)}</span>
          <strong>${tx(plan.detail)}</strong>
          <span class="kicker">${plan.note ? tx(plan.note) : txf("Usual is {mode} · {detail}.", { mode: tx(dismissMode(usual.mode).title), detail: tx(usual.detail) })}</span>
        </div>
        ${pill(dismissStatusLabel(plan.status), dismissStatusTone(plan.status))}
      </div>
      ${
        plan.change
          ? `<div class="actions"><button type="button" class="btn ghost" id="dismiss-revert">${tx("Back to usual")}</button></div>`
          : ""
      }
    </section>
    <section class="card panel" style="padding-bottom:18px">
      <h2>${tx("Change for today")}</h2>
      <p class="lede" style="margin-bottom:12px">${tx("Example: taking Bus 4 today instead of carpool. The classroom and the staff outside update live.")}</p>
      <form id="dismiss-form">
        <div class="field">
          <label for="dismiss-mode">${tx("How they leave")}</label>
          <select id="dismiss-mode">${DISMISS_MODES.map((m) => `<option value="${m.id}" ${m.id === plan.mode ? "selected" : ""}>${tx(m.title)}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label for="dismiss-detail">${tx("Where")}</label>
          <input id="dismiss-detail" value="${(plan.detail || "").replace(/"/g, "&quot;")}" placeholder="Bus 4 · Loop A · Kids Club" required />
        </div>
        <div class="field">
          <label for="dismiss-note">${tx("Note for school")}</label>
          <textarea id="dismiss-note" rows="2" placeholder="${tx("Taking Bus 4 today instead of carpool.")}">${plan.note || ""}</textarea>
        </div>
        <button class="btn" type="submit">${tx("Put on the live board")}</button>
      </form>
    </section>
    ${
      ridesBus()
        ? `<section class="card panel" style="margin-top:16px">
            <h2>${tx("Morning route")}</h2>
            <div class="list-row"><div class="title-block"><strong>Oak & 3rd</strong><span class="kicker">${kid.short}’s stop</span></div>${pill("7:42 AM")}</div>
            <div class="list-row"><div class="title-block"><strong>Cedar Hill loop</strong><span class="kicker">School</span></div>${pill("7:58 AM")}</div>
          </section>`
        : ""
    }
  `;
  document.getElementById("dismiss-revert")?.addEventListener("click", () => {
    state.dismissNotes = state.dismissNotes.filter((n) => n.studentId !== kid.id);
    delete state.dismissStatus[kid.id];
    state.notice = txf("{name} is back on the usual plan.", { name: kid.short });
    parentDismiss();
  });
  document.getElementById("dismiss-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const mode = document.getElementById("dismiss-mode").value;
    const detail = document.getElementById("dismiss-detail").value.trim();
    const note = document.getElementById("dismiss-note").value.trim();
    state.dismissNotes = state.dismissNotes.filter((n) => n.studentId !== kid.id);
    state.dismissNotes.unshift({
      id: "dn" + Date.now(),
      studentId: kid.id,
      mode,
      detail,
      note: note || `${kid.short} ${tx("taking")} ${tx(dismissMode(mode).title)} ${tx("today")}.`,
      from: "parent",
      at: "Just now",
    });
    state.dismissStatus[kid.id] = "waiting";
    pushAlert({
      audience: "teacher",
      section: "dismiss",
      title: `${kid.short}: ${dismissMode(mode).title}`,
      body: note || detail,
      href: "#/dismiss",
    });
    pushAlert({
      audience: "admin",
      section: "dismiss",
      title: `${kid.short}: ${dismissMode(mode).title}`,
      body: `${kid.room} · ${detail}`,
      href: "#/dismiss",
    });
    state.notice = tx("Classroom and duty staff can see it.");
    parentDismiss();
  });
}

function teacherDismiss() {
  if (!requireStaff()) return;
  const rooms = [
    { id: "Room 12", title: "My class · Room 12" },
    { id: "Room K2", title: "Kindergarten · Room K2" },
    { id: "Room 8", title: "Grade 2 · Room 8" },
    { id: "Room 21", title: "Grade 6 · Room 21" },
    { id: "Room 28", title: "Grade 8 · Room 28" },
  ];
  if (!rooms.some((r) => r.id === state.dismissRoom)) state.dismissRoom = "Room 12";
  const room = rooms.find((r) => r.id === state.dismissRoom);
  const kids = roster.filter((s) => s.room === room.id);
  const changed = kids.filter((s) => todayDismiss(s.id).change);
  paintChrome("dismiss");
  setCrumbs(crumbsWithHub("dismiss", { label: "Dismissal", href: "#/dismiss" }));
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Classroom dismissal")}</h1>
        <p class="lede">${tx("Parent notes land here before the bell. Send them to the right door so duty staff aren’t guessing in the carpool line.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${changed.length}</div><div class="kicker">${tx("Changes today")}</div></div>
      </div>
    </div>
    <div class="event-filters" role="tablist">
      ${rooms.map((r) => `<button type="button" data-dismiss-room="${r.id}" class="${r.id === room.id ? "is-on" : ""}">${tx(r.title)}</button>`).join("")}
    </div>
    <section class="card panel">
      <div class="widget-head">
        <h2>${room.id}</h2>
        <span class="kicker">${kids.length} · ${tx("Live")}</span>
      </div>
      ${kids.map((s) => dismissRow(s, { classroom: true })).join("")}
    </section>
  `;
  view.querySelectorAll("[data-dismiss-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dismissRoom = btn.dataset.dismissRoom;
      teacherDismiss();
    });
  });
  bindDismissActions(teacherDismiss);
}

function dutyDismiss() {
  if (!requireStaff()) return;
  const q = (state.dismissFind || "").trim().toLowerCase();
  const lane = state.dismissLane || "all";
  const kids = roster
    .filter((s) => {
      const plan = todayDismiss(s.id);
      if (lane !== "all" && plan.mode !== lane) return false;
      if (!q) return true;
      return [s.name, s.room, s.grade, plan.detail, plan.note].join(" ").toLowerCase().includes(q);
    })
    .sort((a, b) => {
      const ac = todayDismiss(a.id).change === todayDismiss(b.id).change ? 0 : todayDismiss(a.id).change ? -1 : 1;
      return ac || a.name.localeCompare(b.name);
    });
  const waiting = kids.filter((s) => todayDismiss(s.id).status !== "released").length;
  paintChrome("dismiss");
  setCrumbs(crumbsWithHub("dismiss", { label: "Dismissal", href: "#/dismiss" }));
  const groups = (lane === "all" ? DISMISS_MODES : DISMISS_MODES.filter((m) => m.id === lane)).map((mode) => ({
    ...mode,
    students: kids.filter((s) => todayDismiss(s.id).mode === mode.id),
  }));
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Duty board")}</h1>
        <p class="lede">${tx("Live with parent notes. Bus loop, carpool line, walkers, Kids Club, and the office share one list so a child doesn’t get put on the wrong ride.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${waiting}</div><div class="kicker">${tx("Still on campus")}</div></div>
        <div><div class="num">${dismissChangedCount()}</div><div class="kicker">${tx("Changes")}</div></div>
      </div>
    </div>
    <div class="event-filters" role="tablist">
      <button type="button" data-dismiss-lane="all" class="${lane === "all" ? "is-on" : ""}">${tx("All lanes")}</button>
      ${DISMISS_MODES.map((m) => `<button type="button" data-dismiss-lane="${m.id}" class="${lane === m.id ? "is-on" : ""}">${tx(m.title)}</button>`).join("")}
    </div>
    <div class="field" style="margin-bottom:16px">
      <label for="dismiss-q">${tx("Find a student")}</label>
      <input id="dismiss-q" type="search" value="${q.replace(/"/g, "&quot;")}" placeholder="${tx("Name, room, bus, or note")}" />
    </div>
    <div class="dismiss-lanes">
      ${groups
        .map(
          (group) => `
        <section class="card panel">
          <div class="widget-head">
            <h2>${tx(group.lane)}</h2>
            <span class="kicker">${group.students.length}</span>
          </div>
          ${
            group.students.length
              ? group.students.map((s) => dismissRow(s)).join("")
              : `<p class="doc-empty">${tx("No one in this lane.")}</p>`
          }
        </section>`
        )
        .join("")}
    </div>
  `;
  view.querySelectorAll("[data-dismiss-lane]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dismissLane = btn.dataset.dismissLane;
      dutyDismiss();
    });
  });
  const find = document.getElementById("dismiss-q");
  find?.addEventListener("input", () => {
    state.dismissFind = find.value;
  });
  find?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      dutyDismiss();
    }
  });
  find?.addEventListener("blur", () => dutyDismiss());
  bindDismissActions(dutyDismiss);
}

function dismissView() {
  if (state.role === "parent") return parentDismiss();
  if (state.role === "teacher") return teacherDismiss();
  return dutyDismiss();
}

function childBusPlan() {
  return BUS_PLANS[child().id] || null;
}

function teardownBusMap() {
  if (busLiveTimer) {
    clearInterval(busLiveTimer);
    busLiveTimer = null;
  }
  if (busMap) {
    busMap.remove();
    busMap = null;
  }
  busLiveMarker = null;
  busMountToken += 1;
  if (typeof view !== "undefined" && view) view.onclick = null;
}

function ensureLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (leafletReady) return leafletReady;
  leafletReady = new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    css.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    css.crossOrigin = "";
    document.head.appendChild(css);
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    script.crossOrigin = "";
    script.onload = () => resolve(window.L);
    script.onerror = () => reject(new Error("Leaflet failed to load"));
    document.head.appendChild(script);
  });
  return leafletReady;
}

function busLegPoint(path, t) {
  if (!path?.length) return BUS_HOME;
  const clamped = Math.max(0, Math.min(0.999, t));
  const scaled = clamped * (path.length - 1);
  const i = Math.floor(scaled);
  const frac = scaled - i;
  const a = path[i];
  const b = path[Math.min(i + 1, path.length - 1)];
  return [a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac];
}

function busEtaLabel(leg, progress) {
  const remainMin = Math.max(1, Math.round((1 - progress) * (leg.label === "To school" ? 16 : 18)));
  const base = leg.label === "To school" ? leg.dropoff.time : leg.dropoff.time;
  return { remainMin, base };
}

function busStopBlock(stop) {
  return `
    <div class="bus-stop">
      <span class="kicker">${tx(stop.kind)}</span>
      <div class="bus-stop-grid">
        <div>
          <span class="bus-stop-label">${tx("Time")}</span>
          <strong>${stop.time}</strong>
        </div>
        <div>
          <span class="bus-stop-label">${tx("Stop")}</span>
          <strong>${tx(stop.stop)}</strong>
        </div>
        <div>
          <span class="bus-stop-label">${tx("Bus")}</span>
          <strong class="bus-number">${stop.route || ""}</strong>
        </div>
      </div>
    </div>`;
}

function busLegCard(leg, key) {
  const on = busLiveLeg === key;
  return `
    <button type="button" class="card panel bus-leg ${on ? "is-active" : ""}" data-bus-leg="${key}" aria-pressed="${on}">
      <div class="widget-head">
        <h2>${tx(leg.label)}</h2>
        <span class="bus-leg-bus">${tx("Bus")} ${leg.route}</span>
      </div>
      ${on ? `<p class="bus-on-map kicker">${tx("On map")}</p>` : ""}
      ${busStopBlock({ ...leg.pickup, route: leg.route })}
      ${busStopBlock({ ...leg.dropoff, route: leg.route })}
      <p class="bus-operator kicker">${tx("Operator")} · ${tx(leg.operator)}</p>
    </button>`;
}

function mountBusMap(plan, token) {
  const el = document.getElementById("bus-map");
  if (!el || !window.L || token !== busMountToken) return;
  if (busLiveTimer) {
    clearInterval(busLiveTimer);
    busLiveTimer = null;
  }
  if (busMap) {
    busMap.remove();
    busMap = null;
  }
  busLiveMarker = null;
  const leg = plan[busLiveLeg] || plan.toSchool;
  const path = leg.path;
  busMap = window.L.map(el, { zoomControl: true, attributionControl: true });
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(busMap);
  const line = window.L.polyline(path, { color: "#1e3a5f", weight: 5, opacity: 0.85 }).addTo(busMap);
  window.L.circleMarker(BUS_HOME, { radius: 8, color: "#8f2d3a", fillColor: "#8f2d3a", fillOpacity: 1 })
    .addTo(busMap)
    .bindTooltip(tx("Home stop"));
  window.L.circleMarker(BUS_SCHOOL, { radius: 8, color: "#1e3a5f", fillColor: "#1e3a5f", fillOpacity: 1 })
    .addTo(busMap)
    .bindTooltip(tx("School"));
  const busIcon = window.L.divIcon({
    className: "bus-live-icon",
    html: `<span class="bus-live-dot" aria-hidden="true"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
  busLiveMarker = window.L.marker(busLegPoint(path, busLiveProgress), { icon: busIcon }).addTo(busMap);
  busMap.fitBounds(line.getBounds(), { padding: [28, 28] });
  requestAnimationFrame(() => {
    if (token === busMountToken) busMap?.invalidateSize();
  });

  const statusEl = document.getElementById("bus-live-status");
  const tick = () => {
    if (token !== busMountToken) return;
    busLiveProgress = Math.min(0.97, busLiveProgress + 0.012);
    if (busLiveProgress > 0.96) busLiveProgress = 0.18;
    const point = busLegPoint(path, busLiveProgress);
    busLiveMarker?.setLatLng(point);
    const eta = busEtaLabel(leg, busLiveProgress);
    if (statusEl) {
      statusEl.innerHTML = `
        <span class="dot live"></span>
        <strong>${tx("Live tracking")}</strong>
        <span>${tx("Bus")} ${leg.route} · ${eta.remainMin} ${tx("min away")} · ${tx("ETA")} ${eta.base}</span>`;
    }
  };
  tick();
  busLiveTimer = setInterval(tick, 1600);
}

function bindBusMap(plan) {
  view.onclick = (e) => {
    const btn = e.target.closest("[data-bus-leg]");
    if (!btn || !view.contains(btn)) return;
    const next = btn.dataset.busLeg;
    if (!next || next === busLiveLeg) return;
    busLiveLeg = next;
    busLiveProgress = busLiveLeg === "toSchool" ? 0.38 : 0.22;
    bus();
  };
  const token = ++busMountToken;
  ensureLeaflet()
    .then(() => mountBusMap(plan, token))
    .catch(() => {
      if (token !== busMountToken) return;
      const el = document.getElementById("bus-map");
      if (el) el.innerHTML = `<p class="doc-empty">${tx("Map unavailable offline.")}</p>`;
    });
}

function bus() {
  teardownBusMap();
  paintChrome("bus");
  setCrumbs(crumbsWithHub("bus", { label: state.role === "admin" ? "Buses" : "Bus", href: "#/bus" }));
  const kid = child();
  const plan = childBusPlan();
  if (!ridesBus() || !plan) {
    view.innerHTML = `
      ${notice()}
      <div class="hero">
        <div>
          <h1>${tx("Walks.")}</h1>
          <p class="lede">${txf("{name} dismisses on foot — no district bus seat today.", { name: kid.short })}</p>
        </div>
      </div>
      <aside class="notes">
        <h3>${tx("Dismissal")}</h3>
        ${tx("Change pickup plans from Dismissal. Maya and Noah still ride Bus 844 and 848.")}
        ${state.edition === "dream" ? `<div class="actions"><a class="btn ghost" href="#/dismiss">${tx("Dismissal")}</a></div>` : ""}
      </aside>
    `;
    return;
  }

  const active = plan[busLiveLeg] || plan.toSchool;
  view.innerHTML = `
    ${notice()}
    ${
      state.busChange
        ? `<div class="banner">
            <div>
              <strong>${tx("Live change")}</strong>
              ${tx(state.busChange)}
            </div>
          </div>`
        : ""
    }
    <div class="hero">
      <div>
        <h1>${tx("Bus")} ${active.route}</h1>
        <p class="lede">${txf("{name} · {school} · {eligibility}", { name: kid.name, school: tx(plan.school), eligibility: tx(plan.eligibility) })} · ${tx("To school")} ${tx("Bus")} ${plan.toSchool.route} · ${tx("From school")} ${tx("Bus")} ${plan.fromSchool.route}</p>
      </div>
      <div class="stat-row">
        <div>
          <div class="num">${tx("Bus")} ${active.route}</div>
          <div class="kicker">${tx(plan.metAtBus ? "Met at bus" : "Not met at bus")}</div>
        </div>
      </div>
    </div>
    <div class="bus-leg-toggle" role="group" aria-label="${tx("Direction")}">
      <button type="button" class="chip ${busLiveLeg === "toSchool" ? "is-on" : ""}" data-bus-leg="toSchool">${tx("To school")} · ${tx("Bus")} ${plan.toSchool.route}</button>
      <button type="button" class="chip ${busLiveLeg === "fromSchool" ? "is-on" : ""}" data-bus-leg="fromSchool">${tx("From school")} · ${tx("Bus")} ${plan.fromSchool.route}</button>
    </div>
    <div class="bus-layout">
      <div class="bus-legs">
        ${busLegCard(plan.toSchool, "toSchool")}
        ${busLegCard(plan.fromSchool, "fromSchool")}
      </div>
      <section class="card panel bus-map-panel">
        <div class="widget-head">
          <h2>${tx("Live map")}</h2>
          <span class="kicker">${tx(active.label)}</span>
        </div>
        <div class="bus-live-status" id="bus-live-status"></div>
        <div id="bus-map" class="bus-map" role="img" aria-label="${tx("Bus route map")}"></div>
        <p class="bus-map-note kicker">${tx("Tracking updates every few seconds. Times follow the district feed.")}</p>
      </section>
    </div>
  `;
  bindBusMap(plan);
}

function classroom(id) {
  paintChrome("class");
  const activity = child().activities.find((a) => a.id === id) || child().activities[0];
  setCrumbs(
    crumbsWithHub("class", { label: state.role === "teacher" ? "Activities" : "Classroom", href: "#/class" }, [
      { label: activity.title, href: `#/class/${activity.id}` },
    ])
  );
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${id ? tx(activity.title) : tx("In class")}</h1>
        <p class="lede">${id ? tx(activity.body) : txf("What {room} is making, reading, and trying this week.", { room: child().room })}</p>
      </div>
    </div>
    <div class="grid-2">
      <section class="card panel">
        <h2>${tx("Feed")}</h2>
        ${child().activities
          .map(
            (a) => `
          <a class="list-row" href="#/class/${a.id}">
            <div class="title-block">
              <span class="kicker">${tx(a.when)}</span>
              <strong>${tx(a.title)}</strong>
            </div>
            ${pill(a.id === activity.id && id ? "Reading" : "Open")}
          </a>`
          )
          .join("")}
      </section>
      <aside class="notes">
        <h3>${tx(activity.title)}</h3>
        ${tx(activity.body)}
        <div class="actions">
          <a class="btn" href="#/messages/${teacherThreadId()}">${tx("Ask")} ${child().teacher}</a>
        </div>
      </aside>
    </div>
  `;
}

function messages(id) {
  paintChrome("messages");
  const thread = dreamThreads().find((t) => t.id === id) || dreamThreads()[0];
  const showThread = Boolean(id);
  setCrumbs([
    { label: "Today", href: "#/" },
    { label: "Messages", href: "#/messages" },
    ...(showThread ? [{ label: thread.with, href: `#/messages/${thread.id}` }] : []),
  ]);
  if (!showThread) {
    view.innerHTML = `
      <div class="hero">
        <div>
          <h1>${tx("Direct to teachers")}</h1>
          <p class="lede">${state.role === "parent" ? txf("You write {lang}. {teacher} reads English.", { lang: LANGS[state.parentLang].native, teacher: child().teacher }) : "Families write in their language. You read English."}</p>
        </div>
      </div>
      <section class="card panel">
        ${dreamThreads()
          .map(
            (t) => `
          <a class="list-row" href="#/messages/${t.id}">
            <div class="title-block">
              <span class="kicker">${t.role}</span>
              <strong>${t.with}</strong>
              <span class="kicker">${tx(t.preview)}</span>
            </div>
            ${pill("Open")}
          </a>`
          )
          .join("")}
      </section>
    `;
    return;
  }
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${thread.with}</h1>
        <p class="lede">${tx(thread.role)} · ${child().name}</p>
      </div>
    </div>
    <section class="card panel">
      <div class="thread">
        ${thread.messages
          .map((m) => {
            const parentWrote = m.from === "me";
            const cssMine = state.role === "parent" ? parentWrote : !parentWrote;
            const sourceLang = m.lang || (parentWrote ? "es" : "en");
            return `
              <div class="bubble ${cssMine ? "me" : ""}">
                ${tx(m.text)}
                ${sourceLang !== readLang() ? `<div class="kicker">AI · ${LANGS[sourceLang].native} → ${LANGS[readLang()].native}</div>` : ""}
              </div>`;
          })
          .join("")}
      </div>
      <form class="compose" id="compose">
        <input id="draft" placeholder="${state.role === "parent" ? tx("Reply") + "…" : "Reply in English…"}" value="${state.draft}" />
        <button class="btn" type="submit">${tx("Send")}</button>
      </form>
    </section>
  `;
  document.getElementById("compose").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("draft");
    const text = input.value.trim();
    if (!text) return;
    const lang = state.role === "parent" ? state.parentLang : "en";
    thread.messages.push({ from: state.role === "parent" ? "me" : "them", lang, text });
    thread.preview = text;
    state.draft = "";
    messages(id);
  });
}

function teacherHome() {
  if (!requireStaff()) return;
  paintChrome("home");
  setCrumbs([{ label: "My class", href: "#/" }]);
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>Room 12 is in science.</h1>
        <p class="lede">Send information home — scan a flyer or write it yourself. Then take attendance and answer families.</p>
      </div>
    </div>
    <div class="actions" style="margin-bottom:22px">
      ${sendHomeBtn()}
      <a class="btn ghost" href="#/teach/attendance">Take attendance</a>
      <a class="btn ghost" href="#/alerts">Send a reminder</a>
    </div>
    <section class="metrics">
      <article class="card metric"><div class="metric-label">Present</div><div class="metric-value">24</div><div class="metric-hint">2 late · 1 absent</div></article>
      <a class="card metric" href="#/dismiss"><div class="metric-label">${tx("Dismissal")}</div><div class="metric-value">${dismissChangedCount("Room 12")}</div><div class="metric-hint">${tx("Pickup changes in class")}</div></a>
      <a class="card metric" href="#/events"><div class="metric-label">${tx("Events")}</div><div class="metric-value">${kidEvents().length}</div><div class="metric-hint">${tx("Dances, games, and fundraisers in one place")}</div></a>
      <a class="card metric" href="#/lunch"><div class="metric-label">${tx("Lunch list")}</div><div class="metric-value">${roster.filter((s) => s.room === "Room K2" && lunchLinesForChild(LUNCH_TODAY, s.id).length).length}</div><div class="metric-hint">${tx("Kindergarten cafeteria today")}</div></a>
    </section>
    <div class="actions">
      <a class="btn ghost" href="#/messages">Open family inbox</a>
    </div>
  `;
}

function attendanceTrendBoard() {
  const summaries = trendSummaries();
  const { mix, total, rate } = schoolAttendMix(summaries);
  const weekly = weeklyAttendSeries(summaries);
  const weekdays = weekdayAbsentSeries(summaries);
  const flags = summaries.flatMap((row) => row.flags);
  const maxWeek = Math.max(1, ...weekly.map((w) => w.rate));
  const scope = tx("Cedar Hill K–8");
  return `
    <section class="trend-board">
      <div class="hero" style="margin-top:28px">
        <div>
          <h2 style="font-family:var(--font-display);font-size:28px;font-weight:500;margin:0 0 8px">${tx("Attendance trends")}</h2>
          <p class="lede">${tx("Flags fire when a pattern repeats — every other Monday, most Tuesdays late, a drop in the last two weeks. Filter the window, then export.")}</p>
        </div>
        <div class="stat-row">
          <div><div class="num">${rate}%</div><div class="kicker">${tx("Present")}</div></div>
          <div><div class="num">${flags.length}</div><div class="kicker">${tx("Flags")}</div></div>
        </div>
      </div>
      <form class="card panel trend-filters" id="trend-filters" style="padding-bottom:18px;margin-bottom:16px">
        <div class="widget-head"><h2>${tx("Filter")}</h2><span class="kicker">${scope}</span></div>
        <div class="find-filters trend-dates">
          <div class="field">
            <label for="trend-from">${tx("From")}</label>
            <input id="trend-from" type="date" value="${state.attTrend.from}" min="${ATTEND_START}" max="${ATTEND_END}" />
          </div>
          <div class="field">
            <label for="trend-to">${tx("To")}</label>
            <input id="trend-to" type="date" value="${state.attTrend.to}" min="${ATTEND_START}" max="${ATTEND_END}" />
          </div>
          <div class="field">
            <label for="trend-grade">${tx("Grade")}</label>
            <select id="trend-grade">
              <option value="all">${tx("All grades")}</option>
              ${rosterGrades().map((g) => `<option value="${g}" ${state.attTrend.grade === g ? "selected" : ""}>${g}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="trend-room">${tx("Classroom")}</label>
            <select id="trend-room">
              <option value="all">${tx("All classrooms")}</option>
              ${rosterRooms().map((r) => `<option value="${r}" ${state.attTrend.room === r ? "selected" : ""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="trend-student">${tx("Student")}</label>
            <select id="trend-student">
              <option value="all">${tx("All students")}</option>
              ${roster
                .filter((s) => {
                  if (state.attTrend.grade !== "all" && s.grade !== state.attTrend.grade) return false;
                  if (state.attTrend.room !== "all" && s.room !== state.attTrend.room) return false;
                  return true;
                })
                .map((s) => `<option value="${s.id}" ${state.attTrend.student === s.id ? "selected" : ""}>${s.name}</option>`)
                .join("")}
            </select>
          </div>
        </div>
        <div class="actions">
          <button type="submit" class="btn">${tx("Apply dates")}</button>
          <button type="button" class="btn ghost" id="trend-export">${tx("Export CSV")}</button>
        </div>
      </form>
      <div class="trend-charts">
        <section class="card panel">
          <div class="widget-head"><h2>${tx("Weekly present rate")}</h2><span class="kicker">${tx("School days")}</span></div>
          <div class="trend-plot" role="img" aria-label="${tx("Weekly present rate")}">
            ${
              weekly.length
                ? weekly
                    .map(
                      (w) => `
              <div class="trend-col">
                <span class="trend-val">${w.rate}%</span>
                <span class="trend-bar" style="height:${Math.max(8, (w.rate / maxWeek) * 120)}px"></span>
                <span class="kicker">${w.label}</span>
              </div>`
                    )
                    .join("")
                : `<p class="doc-empty">${tx("No days in this range.")}</p>`
            }
          </div>
        </section>
        <section class="card panel">
          <div class="widget-head"><h2>${tx("Absences by weekday")}</h2><span class="kicker">${tx("Where patterns hide")}</span></div>
          <div class="trend-plot" role="img" aria-label="${tx("Absences by weekday")}">
            ${weekdays
              .map(
                (d) => `
              <div class="trend-col">
                <span class="trend-val">${d.count}</span>
                <span class="trend-bar is-absent" style="height:${Math.max(8, (d.pct / 100) * 120)}px"></span>
                <span class="kicker">${tx(d.dow)}</span>
              </div>`
              )
              .join("")}
          </div>
        </section>
        <section class="card panel trend-mix">
          <div class="widget-head"><h2>${tx("Status mix")}</h2><span class="kicker">${total} ${tx("marks")}</span></div>
          <div class="trend-donut-wrap">
            <div class="trend-donut" style="background:${donutStyle(mix, total)}" aria-hidden="true"></div>
            <ul class="trend-legend">
              <li><span class="swatch is-present"></span>${tx("Present")} · ${mix.Present}</li>
              <li><span class="swatch is-late"></span>${tx("Late")} · ${mix.Late}</li>
              <li><span class="swatch is-absent"></span>${tx("Absent")} · ${mix.Absent}</li>
              <li><span class="swatch is-early"></span>${tx("Left early")} · ${mix["Left early"]}</li>
            </ul>
          </div>
        </section>
      </div>
      <section class="card panel" style="margin-top:16px">
        <div class="widget-head"><h2>${tx("Pattern flags")}</h2><span class="kicker">${flags.length ? tx("Needs a look") : tx("None in this window")}</span></div>
        ${
          flags.length
            ? flags
                .map(
                  (flag) => `
            <div class="list-row">
              <div class="title-block"><strong>${flag.text}</strong></div>
              ${pill("Flag", flag.tone)}
            </div>`
                )
                .join("")
            : `<p class="doc-empty">${tx("No repeating absence or late pattern in this date range.")}</p>`
        }
      </section>
      <section class="card panel" style="margin-top:16px">
        <div class="widget-head"><h2>${tx("Per student")}</h2><span class="kicker">${summaries.length}</span></div>
        ${summaries
          .map(
            (row) => `
          <div class="list-row ${row.flags.length ? "is-new" : ""}">
            <div class="title-block">
              <span class="kicker">${row.student.grade} · ${row.student.room}</span>
              <strong>${row.student.name}</strong>
              <span class="kicker">${row.present}/${row.n} ${tx("present")} · ${row.absent} ${tx("absent")} · ${row.late} ${tx("late")}${
                row.flags[0] ? ` · ${row.flags[0].text}` : ""
              }</span>
            </div>
            ${pill(`${row.rate}%`, row.rate < 90 ? "risk" : "")}
            ${row.flags.length ? pill("Flag", "risk") : ""}
          </div>`
          )
          .join("")}
      </section>
    </section>`;
}

function bindAttendanceTrends() {
  const form = document.getElementById("trend-filters");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const from = document.getElementById("trend-from").value || ATTEND_START;
    const to = document.getElementById("trend-to").value || "2026-10-16";
    state.attTrend.from = from <= to ? from : to;
    state.attTrend.to = from <= to ? to : from;
    state.attTrend.grade = document.getElementById("trend-grade")?.value || "all";
    state.attTrend.room = document.getElementById("trend-room")?.value || "all";
    state.attTrend.student = document.getElementById("trend-student")?.value || "all";
    attendanceTrends();
  });
  document.getElementById("trend-grade")?.addEventListener("change", () => form.requestSubmit());
  document.getElementById("trend-room")?.addEventListener("change", () => form.requestSubmit());
  document.getElementById("trend-student")?.addEventListener("change", () => form.requestSubmit());
  document.getElementById("trend-export")?.addEventListener("click", () => {
    exportAttendanceCsv();
    attendanceTrends();
  });
}

function attendanceTrends() {
  if (state.role !== "admin") {
    if (state.role === "teacher") return teacherAttendance();
    return attendance();
  }
  if (!requireStaff()) return;
  paintChrome("attendance");
  setCrumbs([
    boardCrumb(),
    { label: "Attendance", href: attendBaseHref() },
    { label: "Trends", href: trendHref() },
  ]);
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Attendance trends")}</h1>
        <p class="lede">${tx("Live rate for the school or a class, then the students whose weekdays keep repeating.")}</p>
      </div>
      <a class="btn ghost" href="${attendBaseHref()}">${tx("Today’s list")}</a>
    </div>
    ${attendanceTrendBoard()}
  `;
  bindAttendanceTrends();
}

function teacherClassRoster() {
  return roster.filter((s) => s.room === "Room 12");
}

function teacherDayStatus(studentId, iso) {
  return (state.attendanceByStudent[studentId] || []).find((r) => r.iso === iso) || { iso, status: "Present", note: "" };
}

function teacherTodayCounts() {
  const kids = teacherClassRoster();
  const counts = { present: 0, out: 0, total: kids.length };
  kids.forEach((s) => {
    const status = teacherDayStatus(s.id, CAL_TODAY).status;
    if (status === "Present" || status === "Upcoming") counts.present += 1;
    else counts.out += 1;
  });
  return counts;
}

function attendWhenLabel(iso, dayLabel) {
  if (dayLabel) return dayLabel;
  const proto = Object.keys(WEEK_DAY_ISO).find((key) => WEEK_DAY_ISO[key] === iso);
  if (proto) return proto;
  const meta = lunchDateMeta(iso);
  return `${tx(meta.dow)} ${meta.day}`;
}

function isAwayStatus(status) {
  return status === "Absent" || status === "Late" || status === "Left early";
}

function teacherUpcomingAbsences() {
  const items = [];
  const seen = new Set();
  teacherClassRoster().forEach((s) => {
    (state.attendanceByStudent[s.id] || []).forEach((row) => {
      if (row.iso > CAL_TODAY && isAwayStatus(row.status)) {
        seen.add(`${s.id}:${row.iso}`);
        items.push({ student: s, row, when: attendWhenLabel(row.iso) });
      }
    });
    state.officeAttendance.forEach((entry) => {
      if (entry.studentId !== s.id || !isAwayStatus(entry.status)) return;
      const iso = WEEK_DAY_ISO[entry.day] || entry.iso;
      if (!iso || iso <= CAL_TODAY) return;
      const key = `${s.id}:${iso}`;
      if (seen.has(key)) return;
      seen.add(key);
      items.push({
        student: s,
        when: attendWhenLabel(iso, entry.day),
        row: { iso, status: entry.status, note: entry.note || "" },
      });
    });
  });
  items.sort((a, b) => a.row.iso.localeCompare(b.row.iso) || a.student.name.localeCompare(b.student.name));
  return items;
}

function markTeacherAttendance(studentId, status) {
  const student = rosterStudent(studentId);
  const existing = teacherDayStatus(studentId, CAL_TODAY);
  const parentNote = existing.note && /parent/i.test(existing.note) ? existing.note : "";
  let note = "";
  if (status === "Present") note = parentNote ? `Teacher: present in class · ${parentNote}` : "";
  else if (parentNote) note = parentNote;
  else if (status === "Absent") note = "Teacher: absent from class";
  else if (status === "Late") note = "Teacher: late to class";
  else note = `Teacher: ${status.toLowerCase()}`;
  upsertAttendance(studentId, CAL_TODAY, status, note);
  state.officeAttendance.unshift({
    id: "oa" + Date.now(),
    studentId,
    day: "Thu 16",
    status,
    note: note || `Teacher: ${status.toLowerCase()} Thu 16`,
    source: "teacher",
    confirmed: true,
  });
  state.notice = txf("Marked {name} {status}.", { name: student?.name || "Student", status: tx(status) });
  teacherAttendance();
}

function attMarkButtons(studentId, status) {
  return `
    <div class="att-mark" role="group" aria-label="${tx("Attendance")}">
      ${["Present", "Absent", "Late"]
        .map(
          (kind) => `
        <button type="button" class="${status === kind ? "is-on" : ""}" data-att-id="${studentId}" data-att-mark="${kind}">${tx(kind)}</button>`
        )
        .join("")}
    </div>`;
}

function teacherAttendance() {
  if (!requireStaff()) return;
  paintChrome("attendance");
  setCrumbs([
    boardCrumb(),
    { label: "Attendance", href: "#/teach/attendance" },
  ]);
  const roomKids = teacherClassRoster();
  const counts = teacherTodayCounts();
  const upcoming = teacherUpcomingAbsences();
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Thursday attendance")}</h1>
        <p class="lede">${tx("Mark who is in the room. Parent notes stay on the row.")}</p>
      </div>
      <p class="kicker">${counts.present} ${tx("Present")} · ${counts.out} ${tx("Absent")} · Room 12</p>
    </div>
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx("In class today")}</h2>
        <span class="kicker">${counts.present}/${counts.total}</span>
      </div>
      ${roomKids
        .map((s) => {
          const row = teacherDayStatus(s.id, CAL_TODAY);
          return `
        <div class="list-row att-row">
          <div class="title-block">
            <strong>${s.name}</strong>
            <span class="kicker">${row.note ? tx(row.note) : tx("No note")}</span>
          </div>
          ${attMarkButtons(s.id, row.status)}
        </div>`;
        })
        .join("")}
    </section>
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx("Upcoming absences")}</h2>
        <span class="kicker">${upcoming.length || tx("None")}</span>
      </div>
      ${
        upcoming.length
          ? upcoming
              .map(({ student, row, when }) => {
                return `
        <div class="list-row">
          <div class="title-block">
            <strong>${student.name}</strong>
            <span class="kicker">${when} · ${row.note ? tx(row.note) : tx(row.status)}</span>
          </div>
          ${pill(row.status, statusKind(row.status))}
        </div>`;
              })
              .join("")
          : `<p class="empty-copy">${tx("No upcoming absences reported for this class.")}</p>`
      }
    </section>
  `;
  view.querySelectorAll("[data-att-mark]").forEach((btn) => {
    btn.addEventListener("click", () => markTeacherAttendance(btn.dataset.attId, btn.dataset.attMark));
  });
}

function adminHome() {
  if (!requireStaff()) return;
  paintChrome("home");
  setCrumbs([{ label: "School", href: "#/" }]);
  view.innerHTML = `
    <div class="banner risk">
      <div>
        <strong>Route 7 delay</strong>
        ${state.busChange} 14 families notified.
      </div>
      <a class="btn ghost" href="#/bus">Buses</a>
    </div>
    <div class="hero">
      <div>
        <h1>Cedar Hill, Thursday.</h1>
        <p class="lede">Send information home before the office copier eats the flyer. Then the rest of the board.</p>
      </div>
    </div>
    <div class="actions" style="margin-bottom:22px">
      ${setupBtn()}
      ${configureBtn()}
      ${sendHomeBtn()}
      ${glanceBtn()}
      <a class="btn ghost" href="#/alerts">Send a reminder</a>
    </div>
    <section class="metrics">
      <a class="card metric" href="#/admin/attendance/trends"><div class="metric-label">Attendance</div><div class="metric-value">${schoolAttendMix(trendSummaries()).rate}%</div><div class="metric-hint">${tx("Present since September")} · ${tx("Trends")}</div></a>
      <a class="card metric" href="#/dismiss"><div class="metric-label">${tx("Dismissal")}</div><div class="metric-value">${dismissChangedCount()}</div><div class="metric-hint">${tx("Live pickup changes")}</div></a>
      <a class="card metric" href="#/lunch"><div class="metric-label">${tx("Hot lunch menu")}</div><div class="metric-value">${lunchOrdersForDay(LUNCH_TODAY).length}</div><div class="metric-hint">${tx("Family orders today · post this week")}</div></a>
      <a class="card metric" href="#/admin/store"><div class="metric-label">${tx("Store")}</div><div class="metric-value">${waitingStorePickups().length}</div><div class="metric-hint">${tx("Waiting for pickup")}</div></a>
    </section>
  `;
}

function rosterResultsHtml() {
  const matches = filteredRoster();
  if (!matches.length) {
    return `<p class="empty-copy">No students match that name, grade, or classroom.</p>`;
  }
  return matches
    .map((s) => {
      const on = state.officeFind.pick === s.id ? "is-on" : "";
      return `
        <button type="button" class="roster-pick ${on}" data-pick="${s.id}">
          <strong>${s.name}</strong>
          <span>${s.grade} · ${s.room} · ${s.teacher}</span>
        </button>`;
    })
    .join("");
}

function applyOfficeAttendance(entry) {
  const iso = WEEK_DAY_ISO[entry.day] || entry.iso;
  if (iso) upsertAttendance(entry.studentId, iso, entry.status, entry.note || entry.status);
}

function bindRosterPicks() {
  view.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.officeFind.pick = btn.dataset.pick;
      const selected = document.getElementById("att-selected");
      const results = document.getElementById("roster-results");
      if (results) results.innerHTML = rosterResultsHtml();
      bindRosterPicks();
      if (selected) selected.innerHTML = selectedStudentHtml();
    });
  });
}

function selectedStudentHtml() {
  const s = rosterStudent(state.officeFind.pick);
  if (!s) return `<p class="kicker" style="margin:0">Search or filter, then choose a student.</p>`;
  return `<p class="selected-student"><strong>${s.name}</strong> · ${s.grade} · ${s.room} · ${s.teacher}</p>`;
}

function adminAttendance() {
  if (!requireStaff()) return;
  paintChrome("attendance");
  setCrumbs([
    boardCrumb(),
    { label: "Attendance", href: "#/admin/attendance" },
  ]);
  const find = state.officeFind;
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>School attendance</h1>
        <p class="lede">Add a late, absence, or early pickup from the office. Search by name, or narrow by grade and classroom.</p>
      </div>
      <a class="btn ghost" href="#/admin/attendance/trends">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M4 18h3.2V10H4v8Zm6.4 0H14V5h-3.6v13ZM16.8 18H20v-6h-3.2v6ZM3 20.5h18v1.8H3v-1.8Z"/>
        </svg>
        ${tx("Trends")}
      </a>
    </div>
    <div class="grid-2">
      <section class="card panel" style="padding-bottom:18px">
        <h2>Add an entry</h2>
        <form id="office-attendance">
          <div class="field">
            <label for="att-q">Find a student</label>
            <input id="att-q" type="search" value="${find.q.replace(/"/g, "&quot;")}" placeholder="Name, teacher, or room" autocomplete="off" />
          </div>
          <div class="find-filters">
            <div class="field">
              <label for="att-grade">Grade</label>
              <select id="att-grade">
                <option value="all">All grades</option>
                ${rosterGrades()
                  .map((g) => `<option value="${g}" ${find.grade === g ? "selected" : ""}>${g}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="att-room">Classroom</label>
              <select id="att-room">
                <option value="all">All classrooms</option>
                ${rosterRooms()
                  .map((r) => {
                    const teacher = roster.find((s) => s.room === r)?.teacher || "";
                    return `<option value="${r}" ${find.room === r ? "selected" : ""}>${r}${teacher ? " · " + teacher : ""}</option>`;
                  })
                  .join("")}
              </select>
            </div>
          </div>
          <div id="roster-results" class="roster-results" role="listbox" aria-label="Students">${rosterResultsHtml()}</div>
          <div id="att-selected" class="att-selected">${selectedStudentHtml()}</div>
          <div class="field">
            <label for="att-kind">Status</label>
            <select id="att-kind">
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
              <option value="Left early">Leaving early</option>
              <option value="Present">Present</option>
            </select>
          </div>
          <div class="field">
            <label for="att-day">Day</label>
            <select id="att-day">
              ${ATTENDANCE_DAYS.map((d) => `<option ${d === "Thu 16" ? "selected" : ""}>${d}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="att-note">Note</label>
            <textarea id="att-note" rows="2" placeholder="Pickup time, appointment, call from home…"></textarea>
          </div>
          <button class="btn" type="submit">Add attendance</button>
        </form>
      </section>
      <section class="card panel">
        <h2>This week</h2>
        ${state.officeAttendance
          .map((entry) => {
            const s = rosterStudent(entry.studentId);
            const label = entry.confirmed ? entry.status : "Needs confirm";
            const kind = entry.confirmed ? statusKind(entry.status) : "amber";
            return `
              <div class="list-row">
                <div class="title-block">
                  <strong>${s ? s.name : entry.studentId}</strong>
                  <span class="kicker">${entry.day} · ${s ? s.grade + " · " + s.room : ""} · ${entry.note || entry.status}</span>
                </div>
                ${pill(label, kind)}
              </div>`;
          })
          .join("")}
      </section>
    </div>
  `;

  const q = document.getElementById("att-q");
  const grade = document.getElementById("att-grade");
  const room = document.getElementById("att-room");
  const refresh = () => {
    find.q = q.value;
    find.grade = grade.value;
    find.room = room.value;
    const matches = filteredRoster();
    if (matches.length === 1) find.pick = matches[0].id;
    document.getElementById("roster-results").innerHTML = rosterResultsHtml();
    document.getElementById("att-selected").innerHTML = selectedStudentHtml();
    bindRosterPicks();
  };
  q.addEventListener("input", refresh);
  grade.addEventListener("change", refresh);
  room.addEventListener("change", refresh);
  bindRosterPicks();

  document.getElementById("office-attendance").addEventListener("submit", (e) => {
    e.preventDefault();
    const student = rosterStudent(find.pick);
    if (!student) {
      state.notice = "Choose a student first — search by name or filter by grade or classroom.";
      adminAttendance();
      return;
    }
    const status = document.getElementById("att-kind").value;
    const day = document.getElementById("att-day").value;
    const note = document.getElementById("att-note").value.trim();
    const entry = {
      id: "oa" + Date.now(),
      studentId: student.id,
      day,
      status,
      note: note || `Office: ${status.toLowerCase()} ${day}`,
      source: "office",
      confirmed: true,
    };
    state.officeAttendance.unshift(entry);
    applyOfficeAttendance(entry);
    state.notice = `${status} recorded for ${student.name} · ${day} · ${student.grade}, ${student.room}.`;
    find.pick = student.id;
    adminAttendance();
  });
}

const FLYERS = {
  orchard: {
    label: "Orchard trip flyer",
    title: "Fall orchard trip",
    day: "Tue",
    time: "9:15",
    where: "Meet Room 12",
    cost: "8.00",
    permission: true,
    due: "Mon 13",
    body: "Grade 4 visits Suncrest Orchard. $8 covers picking and cider. Signed permission required.",
  },
  pizza: {
    label: "Pizza kit fundraiser",
    title: "Pizza kit fundraiser",
    day: "Fri",
    time: "15:30",
    where: "Cafeteria pickup",
    cost: "12.00",
    permission: false,
    due: "",
    body: "Optional pizza kits. $12 each, pickup Friday 3:30 in the cafeteria. No permission slip.",
  },
};

function sendHomeCrumbs(extras = []) {
  return crumbsWithHub("scan", { label: "Send home", href: "#/scan" }, extras);
}

function audienceToggleHtml(name, selected = "parents") {
  return `
    <div class="field">
      <span class="field-label">${tx("Who can see this")}</span>
      <div class="audience-toggle" role="radiogroup" aria-label="${tx("Who can see this")}">
        <label class="audience-option ${selected === "parents" ? "is-on" : ""}">
          <input type="radio" name="${name}" value="parents" ${selected === "parents" ? "checked" : ""} />
          <strong>${tx("Parents")}</strong>
          <span class="kicker">${tx("Most common — family board and inbox")}</span>
        </label>
        <label class="audience-option ${selected === "staff" ? "is-on" : ""}">
          <input type="radio" name="${name}" value="staff" ${selected === "staff" ? "checked" : ""} />
          <strong>${tx("Staff only")}</strong>
          <span class="kicker">${tx("Teachers and admin — not parents")}</span>
        </label>
      </div>
    </div>`;
}

function bindAudienceToggle(form) {
  form?.querySelectorAll(".audience-option input")?.forEach((input) => {
    input.addEventListener("change", () => {
      form.querySelectorAll(".audience-option").forEach((el) => {
        el.classList.toggle("is-on", el.querySelector("input")?.checked);
      });
    });
  });
}

function sendHomeAudienceLabel(item) {
  return item.staffOnly || item.audience === "staff" ? tx("Staff only") : tx("Parents");
}

function sendHomeMethodLabel(item) {
  return item.method === "flyer" ? tx("From flyer") : tx("Written");
}

function sendHomeRow(item) {
  const dates = [item.dateStart, item.dateEnd].filter(Boolean).join(" → ");
  const meta = [
    item.from,
    sendHomeMethodLabel(item),
    dates || null,
    item.attachmentName || null,
    item.createdAt,
  ]
    .filter(Boolean)
    .join(" · ");
  return `
    <div class="list-row">
      <div class="title-block">
        <span class="kicker">${meta}</span>
        <strong>${item.title}</strong>
        <span class="kicker send-home-snippet">${item.body}</span>
      </div>
      ${sourcePill(item.source)}
      ${pill(sendHomeAudienceLabel(item), item.staffOnly ? "amber" : "")}
    </div>`;
}

function publishSendHome(payload) {
  const source = state.role === "teacher" ? "teacher" : "admin";
  const from = state.role === "teacher" ? "Ms. Ellison" : "Front office";
  const staffOnly = payload.audience === "staff";
  const forAudience = source === "teacher" ? "maya" : "all";
  const stamp = Date.now();
  const item = {
    id: "sh" + stamp,
    method: payload.method || "manual",
    title: payload.title,
    body: payload.body,
    dateStart: payload.dateStart || "",
    dateEnd: payload.dateEnd || "",
    attachmentName: payload.attachmentName || "",
    audience: staffOnly ? "staff" : "parents",
    staffOnly,
    source,
    from,
    createdAt: "Just now",
    flyerId: payload.flyerId || null,
    day: payload.day || "",
    time: payload.time || "",
    where: payload.where || "",
    cost: payload.cost || "",
    permission: !!payload.permission,
  };
  state.sendHomeItems.unshift(item);
  persistSendHomeItems();

  if (staffOnly) {
    const alertBody = `${from} posted staff-only: ${payload.title}`;
    pushAlert({
      audience: "teacher",
      kind: "notice",
      section: "inbox",
      ref: item.id,
      title: payload.title,
      body: alertBody,
      href: "#/scan",
      source,
      from,
    });
    pushAlert({
      audience: "admin",
      kind: "notice",
      section: "inbox",
      ref: item.id,
      title: payload.title,
      body: alertBody,
      href: "#/scan",
      source,
      from,
    });
    state.scan = null;
    state.notice = `${payload.title} is visible to teachers and admin only.`;
    location.hash = "#/scan";
    render();
    return item;
  }

  const bodyWithExtras = [
    payload.body,
    payload.cost ? `Cost: $${payload.cost}.` : "",
    payload.attachmentName ? `Attachment: ${payload.attachmentName}.` : "",
    payload.dateStart
      ? `When: ${payload.dateStart}${payload.dateEnd ? ` → ${payload.dateEnd}` : ""}.`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (payload.day && payload.time) {
    state.scheduleItems.push({
      id: "s" + stamp,
      source,
      for: forAudience,
      day: payload.day,
      time: payload.time,
      title: payload.title,
      where: payload.where || "",
    });
  }

  const commId = "c" + stamp;
  state.comms.unshift({
    id: commId,
    source,
    for: forAudience,
    from,
    title: payload.title,
    body: bodyWithExtras,
    time: "Just now",
    unread: true,
    lang: "en",
    replies: [],
    staffOnly: false,
    audience: "parent",
  });
  pushAlert({
    for: forAudience,
    section: "inbox",
    ref: commId,
    title: payload.title,
    body: `${from} posted a new update.`,
    href: `#/inbox/${commId}`,
  });

  const bucket =
    payload.flyerId === "pizza" ? "fundraiser" : source === "teacher" ? "classroom" : "school";
  if (payload.permission || bucket === "fundraiser") {
    state.docs.unshift({
      id: "d" + stamp,
      source,
      bucket,
      for: forAudience,
      title: payload.title,
      kind: payload.permission ? "Form · consent" : "Order · optional",
      unread: true,
      signed: false,
      lang: "en",
      body: payload.permission
        ? `${payload.body} Event: ${payload.day || ""} ${payload.time || ""} · ${payload.where || ""}. Cost: $${payload.cost || ""}. Sign to consent.`
        : `${payload.body} Pickup ${payload.day || ""} ${payload.time || ""} · ${payload.where || ""}. Cost: $${payload.cost || ""}.`,
      replies: [],
    });
    pushAlert({
      kind: "notice",
      for: forAudience,
      section: "docs",
      ref: "d" + stamp,
      title: bucket === "fundraiser" ? "New fundraiser" : "New document",
      body: `${payload.title} was added to ${bucketTitle(bucket)}.`,
      href: `#/docs/d${stamp}`,
    });
  }

  state.scan = null;
  if (payload.permission) {
    state.notice = `${payload.title} is on the family calendar and waiting for consent.`;
    location.hash = `#/docs/d${stamp}`;
  } else if (payload.day && payload.time) {
    state.notice = `${payload.title} is on the family calendar${bucket === "fundraiser" ? " and in Fundraisers" : ""}.`;
    location.hash = state.edition === "mvp" ? "#/schedule" : "#/calendar";
  } else {
    state.notice = `${payload.title} was sent home to parents.`;
    location.hash = "#/scan";
  }
  render();
  return item;
}

function paperFlyer(id, reading) {
  const mark = (field, text) => `<span class="ocr-mark" data-field="${field}">${text}</span>`;
  if (id === "pizza") {
    return `
      <article class="paper-flyer pizza">
        <p class="paper-kicker">Cedar Hill PTO</p>
        <h3>${mark("title", "PIZZA KIT FUNDRAISER")}</h3>
        <p>${mark("date", "Pickup Friday 3:30 PM · Cafeteria")}</p>
        <p>${mark("cost", "Cost: $12 per kit")}</p>
        <p>Optional. ${mark("perm", "No permission slip needed.")}</p>
      </article>`;
  }
  return `
    <article class="paper-flyer">
      <p class="paper-kicker">Cedar Hill School · Room 12</p>
      <h3>${mark("title", "FALL ORCHARD TRIP")}</h3>
      <p>Grade 4 · Suncrest Orchard</p>
      <p>${mark("date", "Tuesday, October 14 · 9:15 AM")}</p>
      <p>${mark("cost", "Cost: $8.00 (picking + cider)")}</p>
      <p>${mark("perm", "Permission slip due Monday. Return to Room 12.")}</p>
    </article>`;
}

function runOcr(id) {
  document.querySelector(".scan-stage")?.classList.add("is-reading");
  setTimeout(() => {
    state.scan = { ...FLYERS[id], id };
    location.hash = "#/scan/review";
    render();
  }, 1100);
}

function sendHomeHub() {
  paintChrome("scan");
  setCrumbs(sendHomeCrumbs());
  const items = state.sendHomeItems || [];
  const isTeacher = state.role === "teacher";
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Send information home.")}</h1>
        <p class="lede">${
          isTeacher
            ? tx("Scan a backpack flyer or write the note yourself. Most posts go to parents; keep some for staff only.")
            : tx("Add what families need — from a paper flyer or a blank form. Limit visibility to teachers and admin when it should stay internal.")
        }</p>
      </div>
    </div>
    <div class="send-home-choices">
      <a class="send-home-choice" href="#/scan/flyer">
        <span class="send-home-choice-icon" aria-hidden="true">${icon("scan", 22)}</span>
        <strong>${tx("Scan or upload a flyer")}</strong>
        <span class="kicker">${tx("Photo or file — Harbor reads title, date, cost, and consent.")}</span>
      </a>
      <a class="send-home-choice" href="#/scan/manual">
        <span class="send-home-choice-icon" aria-hidden="true">${icon("docs", 22)}</span>
        <strong>${tx("Write it yourself")}</strong>
        <span class="kicker">${tx("No flyer — title, body, dates, and an optional attachment.")}</span>
      </a>
    </div>
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx("Recently sent")}</h2>
        <span class="kicker">${items.length || tx("None")}</span>
      </div>
      ${
        items.length
          ? items.map(sendHomeRow).join("")
          : `<p class="doc-empty">${tx("Nothing sent home yet.")}</p>`
      }
    </section>
  `;
}

function scanCapture() {
  paintChrome("scan");
  setCrumbs(sendHomeCrumbs([{ label: "Flyer", href: "#/scan/flyer" }]));
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Snap the backpack flyer.")}</h1>
        <p class="lede">${tx("Harbor OCR pulls title, date, cost, and whether families must consent — then you choose parents or staff only.")}</p>
      </div>
      <a class="btn ghost" href="#/scan">${tx("All send-home")}</a>
    </div>
    <div class="grid-2">
      <section class="card scan-stage">
        <div class="viewfinder">
          <span class="vf-corner"></span><span class="vf-corner"></span><span class="vf-corner"></span><span class="vf-corner"></span>
          ${paperFlyer("orchard", false)}
        </div>
        <p class="kicker scan-hint">Desk camera · Room 12</p>
        <div class="actions">
          <button class="btn" type="button" id="snap-orchard">${tx("Snap photo")}</button>
          <label class="btn ghost">
            ${tx("Upload photo")}
            <input id="scan-file" type="file" accept="image/*" capture="environment" hidden />
          </label>
        </div>
      </section>
      <div>
        <aside class="notes">
          <h3>${tx("What AI reads")}</h3>
          ${tx("Event title, date and time, cost, and permission requirements. You can edit anything before it goes out.")}
        </aside>
        <section class="card panel" style="margin-top:16px">
          <h2>${tx("Or try another flyer")}</h2>
          <button class="list-row" type="button" id="snap-pizza">
            <div class="title-block">
              <strong>Pizza kit fundraiser</strong>
              <span class="kicker">PTO · $12 · no consent</span>
            </div>
            ${pill("Scan")}
          </button>
        </section>
        <div class="actions">
          <a class="btn ghost" href="#/scan/manual">${tx("No flyer? Write it yourself")}</a>
        </div>
      </div>
    </div>
  `;
  document.getElementById("snap-orchard")?.addEventListener("click", () => runOcr("orchard"));
  document.getElementById("snap-pizza")?.addEventListener("click", () => runOcr("pizza"));
  document.getElementById("scan-file")?.addEventListener("change", () => runOcr("orchard"));
}

function scanReview() {
  const draft = state.scan || FLYERS.orchard;
  paintChrome("scan");
  setCrumbs(
    sendHomeCrumbs([
      { label: "Flyer", href: "#/scan/flyer" },
      { label: "Review", href: "#/scan/review" },
    ])
  );
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${tx("Check the extract.")}</h1>
        <p class="lede">${tx("Harbor read the paper in a second. Confirm the fields, choose who sees it, then publish.")}</p>
      </div>
    </div>
    <div class="grid-2">
      <section class="card scan-stage is-done">
        <div class="viewfinder">
          ${paperFlyer(draft.id || "orchard", true)}
        </div>
        <p class="kicker scan-hint">OCR complete · 4 fields</p>
      </section>
      <section class="card panel" style="padding-bottom:18px">
        <h2>${tx("Structured from the page")}</h2>
        <form id="ocr-form">
          <div class="field"><label for="ocr-title">${tx("Event title")}</label><input id="ocr-title" value="${draft.title}" required /></div>
          <div class="field"><label for="ocr-day">${tx("Day")}</label>
            <select id="ocr-day">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => `<option ${d === draft.day ? "selected" : ""}>${d}</option>`).join("")}</select>
          </div>
          <div class="field"><label for="ocr-time">${tx("Time")}</label><input id="ocr-time" value="${draft.time}" required /></div>
          <div class="field"><label for="ocr-where">${tx("Where")}</label><input id="ocr-where" value="${draft.where}" /></div>
          <div class="field"><label for="ocr-cost">${tx("Cost")}</label><input id="ocr-cost" value="${draft.cost}" /></div>
          <div class="field">
            <label><input type="checkbox" id="ocr-perm" ${draft.permission ? "checked" : ""} /> ${tx("Permission / consent required")}</label>
          </div>
          <div class="field"><label for="ocr-body">${tx("What they see")}</label><textarea id="ocr-body" rows="3">${draft.body}</textarea></div>
          ${audienceToggleHtml("ocr-audience", "parents")}
          <button class="btn" type="submit">${tx("Publish send-home")}</button>
        </form>
      </section>
    </div>
  `;
  const form = document.getElementById("ocr-form");
  bindAudienceToggle(form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const audience = form.querySelector('input[name="ocr-audience"]:checked')?.value || "parents";
    publishSendHome({
      method: "flyer",
      flyerId: draft.id || "orchard",
      title: document.getElementById("ocr-title").value.trim(),
      day: document.getElementById("ocr-day").value,
      time: document.getElementById("ocr-time").value.trim(),
      where: document.getElementById("ocr-where").value.trim(),
      cost: document.getElementById("ocr-cost").value.trim(),
      permission: document.getElementById("ocr-perm").checked,
      body: document.getElementById("ocr-body").value.trim(),
      audience,
      dateStart: "",
      dateEnd: "",
      attachmentName: draft.label ? `${draft.label}.jpg` : "flyer.jpg",
    });
  });
}

function sendHomeManual() {
  paintChrome("scan");
  setCrumbs(sendHomeCrumbs([{ label: "Write", href: "#/scan/manual" }]));
  const isTeacher = state.role === "teacher";
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Write what goes home.")}</h1>
        <p class="lede">${tx("No flyer needed. Add a title, the note, optional dates, and an attachment when you have one.")}</p>
      </div>
      <a class="btn ghost" href="#/scan/flyer">${tx("Have a flyer?")}</a>
    </div>
    <section class="card panel panel-compose" style="padding-bottom:18px;max-width:640px">
      <h2>${isTeacher ? tx("Class note") : tx("School note")}</h2>
      <form id="send-home-manual">
        <div class="field">
          <label for="sh-title">${tx("Title")}</label>
          <input id="sh-title" required placeholder="${isTeacher ? "Library books due Tuesday" : "Early dismissal Friday"}" />
        </div>
        <div class="field">
          <label for="sh-body">${tx("Body")}</label>
          <textarea id="sh-body" rows="4" required placeholder="${tx("What should they know?")}"></textarea>
        </div>
        <div class="send-home-dates">
          <div class="field">
            <label for="sh-start">${tx("Starts")}</label>
            <input id="sh-start" type="date" />
          </div>
          <div class="field">
            <label for="sh-end">${tx("Ends")}</label>
            <input id="sh-end" type="date" />
          </div>
        </div>
        <div class="field">
          <label for="sh-file">${tx("Attachment")}</label>
          <input id="sh-file" type="file" />
          <p class="kicker" id="sh-file-label">${tx("Optional — PDF, photo, or form")}</p>
        </div>
        ${audienceToggleHtml("sh-audience", "parents")}
        <div class="actions" style="margin-top:8px">
          <button class="btn" type="submit">${tx("Send home")}</button>
          <a class="btn ghost" href="#/scan">${tx("Cancel")}</a>
        </div>
      </form>
    </section>
  `;
  const form = document.getElementById("send-home-manual");
  bindAudienceToggle(form);
  document.getElementById("sh-file")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    const label = document.getElementById("sh-file-label");
    if (label) label.textContent = file ? file.name : tx("Optional — PDF, photo, or form");
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("sh-title").value.trim();
    const body = document.getElementById("sh-body").value.trim();
    if (!title || !body) return;
    const audience = form.querySelector('input[name="sh-audience"]:checked')?.value || "parents";
    const file = document.getElementById("sh-file")?.files?.[0];
    publishSendHome({
      method: "manual",
      title,
      body,
      dateStart: document.getElementById("sh-start").value || "",
      dateEnd: document.getElementById("sh-end").value || "",
      attachmentName: file?.name || "",
      audience,
    });
  });
}

function scanView(step) {
  if (!requireStaff()) return;
  if (step === "flyer") return scanCapture();
  if (step === "review") return scanReview();
  if (step === "manual") return sendHomeManual();
  sendHomeHub();
}

function commRow(item) {
  return `
    <a class="list-row" href="#/inbox/${item.id}">
      <div class="title-block">
        <span class="kicker">${item.from} · ${tx(item.time)}</span>
        <strong>${tx(item.title)}</strong>
      </div>
      ${sourcePill(item.source)}
      ${item.unread ? pill("New", "risk") : ""}
    </a>`;
}

function schedRow(item) {
  return `
    <div class="list-row">
      <div class="title-block">
        <span class="kicker">${tx(item.day)} · ${item.time} · ${tx(item.where)}</span>
        <strong>${tx(item.title)}</strong>
      </div>
      ${sourcePill(item.source)}
    </div>`;
}

function docRow(item) {
  return `
    <a class="list-row" href="#/docs/${item.id}">
      <div class="title-block">
        <span class="kicker">${tx(bucketTitle(docBucket(item)))} · ${tx(item.kind)}</span>
        <strong>${tx(item.title)}</strong>
      </div>
      ${sourcePill(item.source)}
      ${item.signed ? pill("Signed") : item.unread ? pill("New", "risk") : ""}
    </a>`;
}

function eventRow(item) {
  const href = item.campaignId ? `#/fundraise/${item.campaignId}` : `#/events/${item.id}`;
  return `
    <a class="list-row ${item.unread ? "is-new" : ""}" href="${href}">
      <div class="title-block">
        <span class="kicker">${tx(eventKindMeta(item.kind).title)} · ${tx(item.when)} · ${tx(item.where)}</span>
        <strong>${tx(item.title)}</strong>
      </div>
      ${pill(eventKindMeta(item.kind).singular, eventKindTone(item.kind))}
      ${item.going ? pill("Going") : item.unread ? pill("New", "risk") : ""}
    </a>`;
}

const MVP_INBOX_PREVIEW = 6;

function widgetComms() {
  const items = kidComms();
  const preview = items.slice(0, MVP_INBOX_PREVIEW);
  const more = Math.max(0, items.length - preview.length);
  return `
    <section class="card panel panel-featured">
      <div class="widget-head">
        <h2>${tx("From school")}</h2>
        <a href="#/inbox">${tx("Inbox")} ${badgeMarkup(unreadComms())}</a>
      </div>
      ${preview.length ? preview.map(commRow).join("") : `<p class="doc-empty">${tx("Nothing in this pile.")}</p>`}
      <div class="widget-more">
        <a href="#/inbox">${tx("See all")}${more ? ` (${items.length})` : ""}</a>
      </div>
    </section>`;
}

function widgetSchedule() {
  const items = kidSchedule().slice(0, 5);
  return `
    <section class="card panel panel-quiet">
      <div class="widget-head">
        <h2>${tx("This week")}</h2>
        <a href="#/schedule">${tx("Schedule")}</a>
      </div>
      ${items.length ? items.map(schedRow).join("") : `<p class="doc-empty">${tx("Nothing in this pile.")}</p>`}
    </section>`;
}

function docsList(groups) {
  return groups
    .map(
      (group) => `
      <section class="card panel doc-group">
        <div class="widget-head">
          <h2>${tx(group.title)}</h2>
          <span class="kicker">${group.items.length || tx("None")}</span>
        </div>
        ${
          group.items.length
            ? group.items.map(docRow).join("")
            : `<p class="doc-empty">${
                state.role === "parent"
                  ? txf("Nothing in this pile for {name}.", { name: child().short })
                  : tx("Nothing in this pile.")
              }</p>`
        }
      </section>`
    )
    .join("");
}

function widgetAttendance() {
  const present = child().attendance.filter((d) => d.status === "Present").length;
  return `
    <section class="card panel panel-quiet">
      <div class="widget-head">
        <h2>${tx("Attendance")}</h2>
        <a href="#/attendance">${present}/4 · ${tx("See the week")}</a>
      </div>
      ${child()
        .attendance.map(
          (d) => `
        <div class="list-row">
          <div class="title-block">
            <strong>${d.day}</strong>
            <span class="kicker">${d.note ? tx(d.note) : tx("No note")}</span>
          </div>
          ${pill(d.status, statusKind(d.status))}
        </div>`
        )
        .join("")}
      <div class="actions" style="padding: 8px 0 12px">
        <a class="btn" href="#/attendance/report">${tx("Report absence")}</a>
      </div>
    </section>`;
}

function widgetEvents() {
  const upcoming = kidEvents().slice(0, 4);
  return `
    <section class="card panel panel-quiet">
      <div class="widget-head">
        <h2>${tx("Coming up")}</h2>
        <a href="#/events">${tx("See all")} ${badgeMarkup(unreadEventsCount())}</a>
      </div>
      ${upcoming.length ? upcoming.map(eventRow).join("") : `<p class="doc-empty">${tx("No events in this pile.")}</p>`}
    </section>`;
}

function widgetDocs() {
  const preview = kidDocs().slice(0, 5);
  const total = kidDocs().length;
  return `
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx("To read or sign")}</h2>
        <a href="#/docs">${tx("Documents")} ${badgeMarkup(unreadDocsCount())}</a>
      </div>
      ${
        preview.length
          ? preview.map(docRow).join("")
          : `<p class="doc-empty">${tx("Nothing waiting")}</p>`
      }
      <div class="widget-more">
        <a href="#/docs">${tx("See all")}${total > preview.length ? ` (${total})` : ""}</a>
      </div>
    </section>`;
}

function configureBtn(extraClass = "ghost") {
  return `<a class="btn ${extraClass}" href="#/configure">${icon("config", 16)}${tx("Configure")}</a>`;
}

function setupBtn(extraClass = "ghost") {
  return `<a class="btn ${extraClass}" href="#/setup">${icon("setup", 16)}${tx("Setup")}</a>`;
}

function parseCsvText(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  const src = String(text || "").replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    const next = src[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      continue;
    }
    if (ch === ",") {
      row.push(cell.trim());
      cell = "";
      continue;
    }
    if (ch === "\n" || (ch === "\r" && next === "\n")) {
      if (ch === "\r") i++;
      row.push(cell.trim());
      if (row.some((c) => c)) rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    if (ch === "\r") {
      row.push(cell.trim());
      if (row.some((c) => c)) rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    cell += ch;
  }
  row.push(cell.trim());
  if (row.some((c) => c)) rows.push(row);
  if (!rows.length) return { headers: [], records: [] };
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const records = rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] || "";
    });
    return obj;
  });
  return { headers, records };
}

function downloadCsvTemplate(entity) {
  const tpl = CSV_TEMPLATES[entity];
  if (!tpl) return;
  const lines = [tpl.headers.join(",")].concat(tpl.sample.map((r) => r.map(csvCell).join(",")));
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = tpl.filename;
  a.click();
  URL.revokeObjectURL(a.href);
  state.notice = txf("Downloaded {name} template (demo).", { name: tpl.label });
}

function validateCsvEntity(entity, records) {
  const errors = [];
  const warnings = [];
  const seen = new Set();
  const store = loadRosterStore();
  const required = {
    students: ["external_id", "first_name", "last_name", "grade", "room"],
    classes: ["room_id", "label", "grade", "teacher_external_id"],
    staff: ["external_id", "first_name", "last_name", "email", "role"],
    guardians: ["guardian_external_id", "first_name", "last_name", "email"],
    relationships: ["student_external_id", "guardian_external_id", "relationship"],
  }[entity];

  if (!records.length) {
    errors.push({ row: 0, message: "File has no data rows." });
    return { errors, warnings };
  }

  records.forEach((rec, i) => {
    const row = i + 2;
    required.forEach((key) => {
      if (!rec[key]) errors.push({ row, message: `Missing ${key}.` });
    });
    if (entity === "staff" && rec.role && !["teacher", "admin", "office"].includes(rec.role.toLowerCase())) {
      errors.push({ row, message: `Unknown role “${rec.role}” (use teacher, admin, or office).` });
    }
    if (entity === "staff" || entity === "guardians") {
      const email = rec.email || "";
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push({ row, message: `Invalid email “${email}”.` });
      }
      if (!email) warnings.push({ row, message: "Missing email — claim invites will need one later." });
    }
    const idKey =
      entity === "guardians"
        ? "guardian_external_id"
        : entity === "classes"
          ? "room_id"
          : entity === "relationships"
            ? `${rec.student_external_id}|${rec.guardian_external_id}`
            : "external_id";
    const idVal = entity === "relationships" ? idKey : rec[idKey];
    if (idVal) {
      if (seen.has(idVal)) errors.push({ row, message: `Duplicate id “${idVal}”.` });
      seen.add(idVal);
    }
    if (entity === "relationships") {
      const knownStudents = new Set([
        ...store.students.map((s) => s.external_id),
        ...SEED_ROSTER.map((s) => s.externalId),
        ...(state.setupWizard.entity === "students" ? [] : []),
      ]);
      const knownGuardians = new Set(store.guardians.map((g) => g.guardian_external_id));
      if (rec.student_external_id && !knownStudents.has(rec.student_external_id) && !state.setupWizard.pendingStudentIds?.has(rec.student_external_id)) {
        warnings.push({ row, message: `Student ${rec.student_external_id} not in current roster store yet.` });
      }
      if (rec.guardian_external_id && !knownGuardians.has(rec.guardian_external_id)) {
        warnings.push({ row, message: `Guardian ${rec.guardian_external_id} not in current store yet.` });
      }
    }
  });
  return { errors, warnings };
}

function applyCsvToStore(entity, records) {
  const store = loadRosterStore();
  const flags = loadSetupFlags();
  if (entity === "students") {
    store.students = records.map((r, i) => ({
      ...r,
      id:
        SEED_ROSTER.find((s) => s.externalId === r.external_id)?.id ||
        String(`${r.first_name}-${r.last_name}`)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-") ||
        `stu-${i}`,
      teacher: r.homeroom_teacher_id || r.teacher || "—",
    }));
    flags.rosterImported = true;
    flags.rosterMode = "upload";
  } else if (entity === "classes") {
    store.classes = records.slice();
  } else if (entity === "staff") {
    store.staff = records.map((r) => ({ ...r, role: (r.role || "teacher").toLowerCase() }));
  } else if (entity === "guardians") {
    store.guardians = records.slice();
  } else if (entity === "relationships") {
    store.relationships = records.slice();
  }
  saveRosterStore(store);
  saveSetupFlags(flags);
  if (entity === "students") hydrateRosterFromStore();
  return store;
}

function setupChecklistItems(flags) {
  const done = (ok) => (ok ? "is-done" : "");
  const mark = (ok) => (ok ? pill("Done") : pill("To do", "amber"));
  return [
    {
      id: "profile",
      title: "School profile",
      hint: "Display name, timezone, language defaults",
      done: flags.profileDone,
      action: `<button type="button" class="btn ghost" data-setup-edit-profile>Edit</button>`,
    },
    {
      id: "theme",
      title: "Theme / colours",
      hint: "Schoolwide presets on Configure",
      done: flags.themeLinked,
      action: `<a class="btn ghost" href="#/configure" data-setup-mark="themeLinked">${tx("Open Configure")}</a>`,
    },
    {
      id: "tiles",
      title: "MVP tile visibility",
      hint: "What families see on the board",
      done: flags.tilesLinked,
      action: `<a class="btn ghost" href="#/configure" data-setup-mark="tilesLinked">${tx("Tune tiles")}</a>`,
    },
    {
      id: "banking",
      title: "Banking destinations",
      hint: "Dream · can defer until fundraise week",
      done: flags.bankingDeferred || false,
      deferred: true,
      action: `<a class="btn ghost" href="#/fundraise/banking">${tx("Banking")}</a>
        <button type="button" class="btn ghost" data-setup-defer-banking>${flags.bankingDeferred ? tx("Deferred") : tx("Defer")}</button>`,
    },
    {
      id: "roster",
      title: "Connect / upload roster",
      hint: flags.rosterImported
        ? `${roster.length} students in local roster store`
        : "CSV upload, later, or staff SSO (soon)",
      done: flags.rosterImported || flags.rosterMode === "later",
      action: `<a class="btn" href="#/setup/connect">${tx("Connect")}</a>`,
    },
    {
      id: "staff",
      title: "Invite staff",
      hint: "Magic-link invites (demo — no email sent)",
      done: flags.staffInvited,
      action: `<a class="btn ghost" href="#/setup/invites">${tx("Staff invites")}</a>`,
    },
    {
      id: "parents",
      title: "Invite parents",
      hint: "Claim existing / pre-linked students — not free-add",
      done: flags.parentsInvited,
      action: `<a class="btn ghost" href="#/setup/invites">${tx("Parent invites")}</a>`,
    },
  ].map((item) => ({ ...item, doneClass: done(item.done), markHtml: mark(item.done) }));
}

function requireAdminSetup() {
  if (state.role !== "admin") {
    state.notice = tx("Only the office can run school Setup.");
    location.hash = "#/";
    if (state.edition === "mvp") return mvpStaffHome();
    if (state.role === "teacher") return teacherHome();
    return parentHome();
  }
  return true;
}

function setupView() {
  if (requireAdminSetup() !== true) return;
  paintChrome("setup");
  setCrumbs([boardCrumb(), { label: "Setup", href: "#/setup" }]);
  const flags = loadSetupFlags();
  const items = setupChecklistItems(flags);
  const doneCount = items.filter((i) => i.done || i.deferred).length;
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <p class="kicker setup-demo-tag">${tx("Demo only · no real email or SMS")}</p>
        <h1>${tx("School Setup")}</h1>
        <p class="lede">${tx("Admin → staff → parents. Import the roster, then send claim invites so families land on children already linked.")}</p>
      </div>
      <div class="actions" style="margin-top:0">
        ${configureBtn()}
        <a class="btn" href="#/setup/connect">${tx("Connect roster")}</a>
      </div>
    </div>
    <p class="kicker" style="margin:0 0 12px">${doneCount} / ${items.length} ${tx("checklist steps ready")}</p>
    <section class="card panel setup-checklist">
      ${items
        .map(
          (item) => `
        <div class="setup-row ${item.doneClass}">
          <div class="setup-row-main">
            <span class="setup-check" aria-hidden="true"></span>
            <div>
              <strong>${tx(item.title)}</strong>
              <span class="kicker" style="display:block">${tx(item.hint)}</span>
            </div>
          </div>
          <div class="setup-row-end">
            ${item.markHtml}
            <div class="actions">${item.action}</div>
          </div>
        </div>`
        )
        .join("")}
    </section>
    <section class="card panel" style="margin-top:16px" id="setup-profile-panel" ${flags.profileDone ? "" : ""}>
      <h2>${tx("School profile")}</h2>
      <p class="lede" style="margin-bottom:12px">${tx("Cached for Harbor targeting — SIS remains source of truth for people.")}</p>
      <form id="setup-profile-form" class="setup-profile-form">
        <div class="field">
          <label for="setup-school-name">${tx("Display name")}</label>
          <input id="setup-school-name" value="${flags.schoolName || ""}" required />
        </div>
        <div class="field">
          <label for="setup-tz">${tx("Timezone")}</label>
          <select id="setup-tz">
            <option value="America/Toronto" ${flags.timezone === "America/Toronto" ? "selected" : ""}>America/Toronto</option>
            <option value="America/Vancouver" ${flags.timezone === "America/Vancouver" ? "selected" : ""}>America/Vancouver</option>
            <option value="America/Edmonton" ${flags.timezone === "America/Edmonton" ? "selected" : ""}>America/Edmonton</option>
            <option value="America/Halifax" ${flags.timezone === "America/Halifax" ? "selected" : ""}>America/Halifax</option>
          </select>
        </div>
        <div class="field">
          <label for="setup-lang">${tx("Default language")}</label>
          <select id="setup-lang">
            <option value="en" ${flags.language === "en" ? "selected" : ""}>English</option>
            <option value="fr" ${flags.language === "fr" ? "selected" : ""}>Français</option>
          </select>
        </div>
        <button class="btn" type="submit">${tx("Save profile")}</button>
      </form>
    </section>
    <aside class="notes" style="margin-top:16px">
      <h3>${tx("Claim path")}</h3>
      ${tx("Parents open a magic link and confirm children already on the roster. Preview the parent side:")}
      <div class="actions" style="margin-top:10px">
        <a class="btn ghost" href="#/claim/demo-jordan">${tx("Fake parent claim")}</a>
        <a class="btn ghost" href="#/setup/invites">${tx("Pending / Claimed")}</a>
      </div>
    </aside>
  `;
  view.querySelectorAll("[data-setup-mark]").forEach((el) => {
    el.addEventListener("click", () => {
      const flagsNow = loadSetupFlags();
      flagsNow[el.dataset.setupMark] = true;
      saveSetupFlags(flagsNow);
    });
  });
  view.querySelector("[data-setup-defer-banking]")?.addEventListener("click", () => {
    const flagsNow = loadSetupFlags();
    flagsNow.bankingDeferred = true;
    saveSetupFlags(flagsNow);
    state.notice = tx("Banking deferred — come back from Fundraise when ready.");
    setupView();
  });
  view.querySelector("[data-setup-edit-profile]")?.addEventListener("click", () => {
    document.getElementById("setup-profile-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("setup-profile-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const flagsNow = loadSetupFlags();
    flagsNow.schoolName = document.getElementById("setup-school-name").value.trim() || "Cedar Hill K–8";
    flagsNow.timezone = document.getElementById("setup-tz").value;
    flagsNow.language = document.getElementById("setup-lang").value;
    flagsNow.profileDone = true;
    saveSetupFlags(flagsNow);
    state.notice = tx("School profile saved (local demo).");
    setupView();
  });
}

function setupConnectView() {
  if (requireAdminSetup() !== true) return;
  paintChrome("setup");
  setCrumbs([
    boardCrumb(),
    { label: "Setup", href: "#/setup" },
    { label: "Connect", href: "#/setup/connect" },
  ]);
  const flags = loadSetupFlags();
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <p class="kicker setup-demo-tag">${tx("Demo only")}</p>
        <h1>${tx("Connect or upload roster")}</h1>
        <p class="lede">${tx("CSV first for a Canadian K–8. Google/Microsoft later for staff sign-in — not the parent roster.")}</p>
      </div>
    </div>
    <section class="connect-grid">
      <button type="button" class="connect-card ${flags.rosterMode === "upload" ? "is-on" : ""}" data-connect="upload">
        <strong>${tx("Upload CSV")}</strong>
        <span class="kicker">${tx("MVP default · students, staff, guardians, relationships")}</span>
      </button>
      <button type="button" class="connect-card ${flags.rosterMode === "later" ? "is-on" : ""}" data-connect="later">
        <strong>${tx("I’ll do it later")}</strong>
        <span class="kicker">${tx("Keep the demo roster · add a few manually when needed")}</span>
      </button>
      <button type="button" class="connect-card is-soon" data-connect="sso" disabled>
        <strong>${tx("Staff Google / Microsoft")}</strong>
        <span class="kicker">${tx("Coming soon · staff identity only")}</span>
      </button>
    </section>
    <div class="actions" style="margin-top:18px">
      <a class="btn ghost" href="#/setup">${tx("Back to Setup")}</a>
    </div>
  `;
  view.querySelectorAll("[data-connect]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.connect;
      if (mode === "sso") return;
      const flagsNow = loadSetupFlags();
      flagsNow.rosterMode = mode;
      if (mode === "later") {
        saveSetupFlags(flagsNow);
        state.notice = tx("Roster deferred — demo students stay in place.");
        location.hash = "#/setup";
        return setupView();
      }
      saveSetupFlags(flagsNow);
      state.setupWizard = { step: "templates", entity: "students", fileName: "", rows: [], errors: [], warnings: [] };
      location.hash = "#/setup/roster";
      setupRosterWizard();
    });
  });
}

function wizardStepsHtml(active) {
  const steps = [
    ["templates", "Templates"],
    ["upload", "Upload"],
    ["preview", "Preview"],
    ["confirm", "Confirm"],
  ];
  return `<ol class="wizard-steps">${steps
    .map(([id, label], i) => {
      const idx = steps.findIndex((s) => s[0] === active);
      const cls = i < idx ? "is-done" : i === idx ? "is-on" : "";
      return `<li class="${cls}"><span>${i + 1}</span>${tx(label)}</li>`;
    })
    .join("")}</ol>`;
}

function setupRosterWizard() {
  if (requireAdminSetup() !== true) return;
  paintChrome("setup");
  setCrumbs([
    boardCrumb(),
    { label: "Setup", href: "#/setup" },
    { label: "Connect", href: "#/setup/connect" },
    { label: "CSV wizard", href: "#/setup/roster" },
  ]);
  const wiz = state.setupWizard || { step: "templates", entity: "students", rows: [], errors: [], warnings: [] };
  const entity = wiz.entity || "students";
  const tpl = CSV_TEMPLATES[entity];
  let body = "";
  if (wiz.step === "templates" || wiz.step === "upload") {
    body = `
      <section class="card panel">
        <h2>${tx("1 · Download templates")}</h2>
        <p class="lede" style="margin-bottom:12px">${tx("One CSV per entity. Excel-friendly stubs with sample Cedar Hill rows.")}</p>
        <div class="template-grid">
          ${Object.entries(CSV_TEMPLATES)
            .map(
              ([key, t]) => `
            <button type="button" class="template-chip ${entity === key ? "is-on" : ""}" data-entity="${key}">
              <strong>${tx(t.label)}</strong>
              <span class="kicker">${t.headers.join(", ")}</span>
              <span class="template-dl" data-download="${key}">${tx("Download")}</span>
            </button>`
            )
            .join("")}
        </div>
      </section>
      <section class="card panel" style="margin-top:16px">
        <h2>${tx("2 · Upload")} · ${tx(tpl.label)}</h2>
        <p class="lede" style="margin-bottom:12px">${tx("Parsed in-browser. Nothing leaves this demo.")}</p>
        <label class="btn file-btn">
          ${tx("Choose CSV")}
          <input type="file" id="roster-file" accept=".csv,text/csv" hidden />
        </label>
        <span class="kicker" id="roster-file-label">${wiz.fileName ? wiz.fileName : tx("No file yet")}</span>
      </section>`;
  } else if (wiz.step === "preview") {
    const errN = wiz.errors.length;
    const warnN = wiz.warnings.length;
    const headers = tpl.headers;
    body = `
      <section class="card panel">
        <h2>${tx("3 · Preview & validation")}</h2>
        <p class="lede">${wiz.fileName || tx("Uploaded file")} · ${wiz.rows.length} ${tx("rows")} ·
          ${errN ? pill(`${errN} errors`, "risk") : pill("No blocking errors")}
          ${warnN ? pill(`${warnN} warnings`, "amber") : ""}
        </p>
        ${
          errN || warnN
            ? `<div class="setup-issues">${[...wiz.errors.map((e) => ({ ...e, kind: "error" })), ...wiz.warnings.map((w) => ({ ...w, kind: "warn" }))]
                .slice(0, 8)
                .map((e) => `<div class="setup-issue is-${e.kind}">${tx("Row")} ${e.row}: ${e.message}</div>`)
                .join("")}${errN + warnN > 8 ? `<p class="kicker">+${errN + warnN - 8} more</p>` : ""}</div>`
            : ""
        }
        <div class="table-scroll">
          <table class="setup-table">
            <thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>
              ${wiz.rows
                .slice(0, 12)
                .map((r) => `<tr>${headers.map((h) => `<td>${r[h] || ""}</td>`).join("")}</tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
        ${wiz.rows.length > 12 ? `<p class="kicker">${txf("Showing first 12 of {n} rows.", { n: String(wiz.rows.length) })}</p>` : ""}
      </section>
      <div class="actions" style="margin-top:16px">
        <button type="button" class="btn ghost" data-wiz="back-upload">${tx("Back")}</button>
        <button type="button" class="btn" data-wiz="to-confirm" ${errN ? "disabled" : ""}>${tx("Continue")}</button>
      </div>`;
  } else {
    body = `
      <section class="card panel">
        <h2>${tx("4 · Confirm into local roster")}</h2>
        <p class="lede">${txf("Apply {n} {entity} rows to the demo roster store (localStorage).", {
          n: String(wiz.rows.length),
          entity: tpl.label.toLowerCase(),
        })}</p>
        <ul class="setup-confirm-list">
          <li>${tx("Students CSV replaces the live attendance / dismissal roster snapshot.")}</li>
          <li>${tx("Guardians + relationships power the claim / invite mock.")}</li>
          <li>${tx("No real SIS write-back in this prototype.")}</li>
        </ul>
      </section>
      <div class="actions" style="margin-top:16px">
        <button type="button" class="btn ghost" data-wiz="back-preview">${tx("Back")}</button>
        <button type="button" class="btn" data-wiz="apply">${tx("Apply to demo data")}</button>
      </div>`;
  }
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <p class="kicker setup-demo-tag">${tx("CSV wizard · demo")}</p>
        <h1>${tx("Roster upload")}</h1>
        <p class="lede">${tx("Download a stub, upload a CSV, preview errors, then confirm.")}</p>
      </div>
    </div>
    ${wizardStepsHtml(wiz.step === "upload" ? "upload" : wiz.step)}
    ${body}
  `;

  view.querySelectorAll("[data-entity]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (e.target.closest("[data-download]")) return;
      state.setupWizard.entity = btn.dataset.entity;
      state.setupWizard.step = "templates";
      state.setupWizard.rows = [];
      state.setupWizard.errors = [];
      state.setupWizard.warnings = [];
      state.setupWizard.fileName = "";
      setupRosterWizard();
    });
  });
  view.querySelectorAll("[data-download]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      downloadCsvTemplate(btn.dataset.download);
      setupRosterWizard();
    });
  });
  document.getElementById("roster-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const { records } = parseCsvText(text);
    const { errors, warnings } = validateCsvEntity(state.setupWizard.entity, records);
    if (state.setupWizard.entity === "students") {
      state.setupWizard.pendingStudentIds = new Set(records.map((r) => r.external_id).filter(Boolean));
    }
    state.setupWizard.fileName = file.name;
    state.setupWizard.rows = records;
    state.setupWizard.errors = errors;
    state.setupWizard.warnings = warnings;
    state.setupWizard.step = "preview";
    state.notice = "";
    setupRosterWizard();
  });
  view.querySelector("[data-wiz=back-upload]")?.addEventListener("click", () => {
    state.setupWizard.step = "upload";
    setupRosterWizard();
  });
  view.querySelector("[data-wiz=to-confirm]")?.addEventListener("click", () => {
    if (state.setupWizard.errors.length) return;
    state.setupWizard.step = "confirm";
    setupRosterWizard();
  });
  view.querySelector("[data-wiz=back-preview]")?.addEventListener("click", () => {
    state.setupWizard.step = "preview";
    setupRosterWizard();
  });
  view.querySelector("[data-wiz=apply]")?.addEventListener("click", () => {
    applyCsvToStore(state.setupWizard.entity, state.setupWizard.rows);
    state.notice = txf("Applied {n} {entity} rows to the local roster store.", {
      n: String(state.setupWizard.rows.length),
      entity: CSV_TEMPLATES[state.setupWizard.entity].label.toLowerCase(),
    });
    state.setupWizard = { step: "templates", entity: "students", fileName: "", rows: [], errors: [], warnings: [] };
    location.hash = "#/setup";
    setupView();
  });
}

function setupInvitesView() {
  if (requireAdminSetup() !== true) return;
  paintChrome("setup");
  setCrumbs([
    boardCrumb(),
    { label: "Setup", href: "#/setup" },
    { label: "Invites", href: "#/setup/invites" },
  ]);
  const invites = loadInvites();
  const pending = invites.filter((i) => i.status === "pending");
  const claimed = invites.filter((i) => i.status === "claimed");
  const renderGroup = (title, list, empty) => `
    <section class="card panel" style="margin-top:16px">
      <div class="widget-head"><h2>${tx(title)}</h2><span class="kicker">${list.length}</span></div>
      ${
        list.length
          ? list
              .map(
                (inv) => `
        <div class="list-row invite-row">
          <div class="title-block">
            <span class="kicker">${inv.kind === "staff" ? tx("Staff") : tx("Parent")} · ${inv.email}</span>
            <strong>${inv.name}</strong>
            <span class="kicker">${
              inv.students?.length
                ? txf("Linked: {names}", { names: inv.students.join(", ") })
                : inv.role
                  ? tx(inv.role)
                  : ""
            }</span>
          </div>
          <div class="actions">
            ${inv.status === "pending" ? pill("Pending", "amber") : pill("Claimed")}
            ${
              inv.status === "pending" && inv.kind === "parent" && inv.claimToken
                ? `<a class="btn ghost" href="#/claim/${inv.claimToken}">${tx("Preview claim")}</a>`
                : ""
            }
            ${
              inv.status === "pending"
                ? `<button type="button" class="btn ghost" data-resend="${inv.id}">${tx("Resend")}</button>`
                : `<span class="kicker">${inv.claimedAt || inv.sentAt || ""}</span>`
            }
          </div>
        </div>`
              )
              .join("")
          : `<p class="empty-copy">${tx(empty)}</p>`
      }
    </section>`;

  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <p class="kicker setup-demo-tag">${tx("Demo only · no email/SMS sent")}</p>
        <h1>${tx("Invites")}</h1>
        <p class="lede">${tx("Staff first, then parents claim pre-linked students. Request-access edge cases stay with the office.")}</p>
      </div>
      <div class="actions" style="margin-top:0">
        <button type="button" class="btn" data-blast="staff">${tx("Send staff invites")}</button>
        <button type="button" class="btn" data-blast="parent">${tx("Send parent invites")}</button>
      </div>
    </div>
    ${renderGroup("Pending", pending, "No pending invites.")}
    ${renderGroup("Claimed", claimed, "No claimed invites yet.")}
    <div class="actions" style="margin-top:16px">
      <a class="btn ghost" href="#/setup">${tx("Back to Setup")}</a>
      <a class="btn ghost" href="#/claim/demo-jordan">${tx("Open claim mock")}</a>
    </div>
  `;

  view.querySelectorAll("[data-blast]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.dataset.blast;
      const list = loadInvites();
      const flags = loadSetupFlags();
      const now = "Just now";
      list.forEach((inv) => {
        if (inv.kind === kind && inv.status === "pending") inv.sentAt = now;
      });
      if (kind === "staff") {
        flags.staffInvited = true;
        const hasPendingStaff = list.some((i) => i.kind === "staff" && i.status === "pending");
        if (!hasPendingStaff) {
          list.unshift({
            id: "inv-staff-" + Date.now(),
            kind: "staff",
            name: "Raj Patel",
            email: "r.patel@cedarhill.example",
            role: "teacher",
            status: "pending",
            students: [],
            sentAt: now,
          });
        }
        state.notice = tx("Staff invite mock sent. (No email left this browser.)");
      } else {
        flags.parentsInvited = true;
        state.notice = tx("Parent claim invites queued for pending guardians. (Demo only.)");
      }
      saveInvites(list);
      saveSetupFlags(flags);
      setupInvitesView();
    });
  });
  view.querySelectorAll("[data-resend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const list = loadInvites();
      const inv = list.find((i) => i.id === btn.dataset.resend);
      if (inv) inv.sentAt = "Just now";
      saveInvites(list);
      state.notice = txf("Resent invite mock to {email}.", { email: inv?.email || "" });
      setupInvitesView();
    });
  });
}

function claimView(token) {
  const invites = loadInvites();
  const inv =
    invites.find((i) => i.claimToken === token && i.kind === "parent") ||
    invites.find((i) => i.claimToken === "demo-jordan") ||
    defaultInvites().find((i) => i.claimToken === "demo-jordan");
  const names = inv?.students?.length ? inv.students : ["Maya", "Noah", "Samira"];
  const studentIds = inv?.studentIds?.length ? inv.studentIds : ["maya", "noah", "samira"];
  // Show claim as the parent surface (magic-link landing).
  state.role = "parent";
  if (studentIds[0]) {
    state.childId = studentIds[0];
    localStorage.setItem("harborChild", state.childId);
  }
  paintChrome("home");
  setCrumbs([{ label: "Claim invite", href: `#/claim/${token || "demo-jordan"}` }]);
  view.innerHTML = `
    ${notice()}
    <div class="claim-shell">
      <p class="kicker setup-demo-tag">${tx("Magic-link simulation · demo")}</p>
      <h1>${tx("You’re invited to Harbor")}</h1>
      <p class="lede">${txf("Cedar Hill K–8 invited {name} as guardian of children already on the school roster.", {
        name: inv?.name || "Jordan Bowser",
      })}</p>
      <section class="card panel claim-kids">
        <h2>${tx("Children to claim")}</h2>
        <p class="kicker" style="margin-bottom:10px">${tx("Pre-linked from the office roster — not a blank “add my kid” form.")}</p>
        ${names
          .map((n, i) => {
            const stu = rosterStudent(studentIds[i]) || { grade: "", room: "" };
            return `<div class="claim-kid">
              <strong>${n}</strong>
              <span class="kicker">${stu.grade || ""}${stu.room ? ` · ${stu.room}` : ""}</span>
            </div>`;
          })
          .join("")}
      </section>
      <div class="field" style="margin-top:16px">
        <label for="claim-email">${tx("Confirm email")}</label>
        <input id="claim-email" type="email" value="${inv?.email || "jordan.bowser@example.com"}" readonly />
      </div>
      <div class="actions" style="margin-top:16px">
        <button type="button" class="btn" id="claim-continue">${tx("Confirm & continue")}</button>
        <button type="button" class="btn ghost" id="claim-to-admin">${tx("Back to admin invites")}</button>
      </div>
      <p class="kicker" style="margin-top:14px">${tx("In production this link expires and is one-time. Here it just flips Pending → Claimed in localStorage.")}</p>
    </div>
  `;
  document.getElementById("claim-continue")?.addEventListener("click", () => {
    const list = loadInvites();
    const target = list.find((i) => i.claimToken === (token || "demo-jordan"));
    if (target) {
      target.status = "claimed";
      target.claimedAt = "Just now";
    }
    saveInvites(list);
    const flags = loadSetupFlags();
    flags.parentsInvited = true;
    saveSetupFlags(flags);
    state.notice = tx("Invite claimed. Welcome to Today.");
    location.hash = "#/";
    render();
  });
  document.getElementById("claim-to-admin")?.addEventListener("click", () => {
    state.role = "admin";
    state.notice = "";
    location.hash = "#/setup/invites";
    render();
  });
}

function glanceBtn(extraClass = "ghost") {
  return `<a class="btn ${extraClass}" href="#/glance">${icon("glance", 16)}${tx("Coup d’œil")}</a>`;
}

function glanceThemeForIso(iso) {
  const pkg = latestPublishedGlance();
  if (!pkg) return "";
  return (pkg.themeDays || []).find((d) => d.date === iso)?.label || "";
}

function glanceStatusPill(pkg) {
  if (pkg.status === "published") return pill("Published");
  if (pkg.status === "ready") return pill("Ready", "amber");
  return pill("Draft", "amber");
}

function glanceReadForm(pkg) {
  const weekStart = document.getElementById("glance-week")?.value || pkg.weekStart;
  pkg.themeDays = glanceWeekdayIsos(weekStart).map((date, i) => ({
    date,
    label: document.getElementById(`theme-label-${i}`)?.value.trim() || "",
    optionalNote: document.getElementById(`theme-note-${i}`)?.value.trim() || "",
  }));
  pkg.cafeteriaDays = glanceWeekdayIsos(weekStart).map((date, i) => ({
    date,
    main: document.getElementById(`cafe-main-${i}`)?.value.trim() || "",
    sides: document.getElementById(`cafe-sides-${i}`)?.value.trim() || "",
    special: document.getElementById(`cafe-special-${i}`)?.value.trim() || "",
    orderEnabled: true,
  }));
  pkg.cafeteriaBound = !!document.getElementById("cafe-bound")?.checked;
  pkg.noHotLunchWeek = !!document.getElementById("cafe-none")?.checked;
  pkg.emailOverrides = {
    subject: document.getElementById("email-subject")?.value.trim() || "",
    intro: document.getElementById("email-intro")?.value.trim() || "",
  };
  const eventCount = Number(document.getElementById("glance-event-count")?.value || 0);
  const events = [];
  for (let i = 0; i < eventCount; i += 1) {
    const id = document.getElementById(`ev-id-${i}`)?.value || `ge-${Date.now()}-${i}`;
    events.push({
      id,
      eventId: document.getElementById(`ev-eventId-${i}`)?.value || "",
      title: document.getElementById(`ev-title-${i}`)?.value.trim() || "",
      whenStart: document.getElementById(`ev-start-${i}`)?.value || "",
      whenEnd: document.getElementById(`ev-end-${i}`)?.value || "",
      place: document.getElementById(`ev-place-${i}`)?.value.trim() || "",
      audience: document.getElementById(`ev-audience-${i}`)?.value.trim() || "",
      entry: document.getElementById(`ev-entry-${i}`)?.value.trim() || "",
      pickupRules: document.getElementById(`ev-pickup-${i}`)?.value.trim() || "",
      earlyDismissalNotice: document.getElementById(`ev-early-${i}`)?.value.trim() || "",
      livestreamUrl: document.getElementById(`ev-live-${i}`)?.value.trim() || "",
      cost: document.getElementById(`ev-cost-${i}`)?.value.trim() || "",
      donations: document.getElementById(`ev-donations-${i}`)?.value.trim() || "",
      rsvpNeeded: !!document.getElementById(`ev-rsvp-${i}`)?.checked,
      pinToGlance: !!document.getElementById(`ev-pin-${i}`)?.checked,
      body: document.getElementById(`ev-body-${i}`)?.value.trim() || "",
    });
  }
  pkg.events = events;
  const noteCount = Number(document.getElementById("glance-note-count")?.value || 0);
  const notes = [];
  for (let i = 0; i < noteCount; i += 1) {
    notes.push({
      id: document.getElementById(`note-id-${i}`)?.value || `gn-${Date.now()}-${i}`,
      title: document.getElementById(`note-title-${i}`)?.value.trim() || "",
      body: document.getElementById(`note-body-${i}`)?.value.trim() || "",
      pinToGlance: !!document.getElementById(`note-pin-${i}`)?.checked,
    });
  }
  pkg.notes = notes;
  return pkg;
}

function glanceEventEditorHtml(ev, i) {
  const open = state.glanceExpandId === ev.id || state.glanceExpandId === String(i);
  return `
    <details class="glance-editor-block" data-ev-block="${i}" ${open ? "open" : ""}>
      <summary><strong>${ev.title || txf("Event {n}", { n: i + 1 })}</strong> ${ev.pinToGlance ? pill("Pinned") : ""}</summary>
      <input type="hidden" id="ev-id-${i}" value="${ev.id || ""}" />
      <input type="hidden" id="ev-eventId-${i}" value="${ev.eventId || ""}" />
      <div class="grid-2 glance-fields">
        <div class="field"><label for="ev-title-${i}">${tx("Title")}</label><input id="ev-title-${i}" value="${(ev.title || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-audience-${i}">${tx("Audience")}</label><input id="ev-audience-${i}" value="${(ev.audience || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-start-${i}">${tx("Starts")}</label><input id="ev-start-${i}" type="datetime-local" value="${ev.whenStart || ""}" /></div>
        <div class="field"><label for="ev-end-${i}">${tx("Ends")}</label><input id="ev-end-${i}" type="datetime-local" value="${ev.whenEnd || ""}" /></div>
        <div class="field"><label for="ev-place-${i}">${tx("Where")}</label><input id="ev-place-${i}" value="${(ev.place || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-cost-${i}">${tx("Cost")}</label><input id="ev-cost-${i}" value="${(ev.cost || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-entry-${i}">${tx("Entry")}</label><input id="ev-entry-${i}" value="${(ev.entry || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-pickup-${i}">${tx("Pickup rules")}</label><input id="ev-pickup-${i}" value="${(ev.pickupRules || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-early-${i}">${tx("Early dismissal notice")}</label><input id="ev-early-${i}" value="${(ev.earlyDismissalNotice || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-live-${i}">${tx("Livestream URL")}</label><input id="ev-live-${i}" value="${(ev.livestreamUrl || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="ev-donations-${i}">${tx("Donations")}</label><input id="ev-donations-${i}" value="${(ev.donations || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field glance-check-row">
          <label><input type="checkbox" id="ev-pin-${i}" ${ev.pinToGlance !== false ? "checked" : ""} /> ${tx("Pin to glance")}</label>
          <label><input type="checkbox" id="ev-rsvp-${i}" ${ev.rsvpNeeded ? "checked" : ""} /> ${tx("RSVP needed")}</label>
        </div>
      </div>
      <div class="field"><label for="ev-body-${i}">${tx("What families need to know")}</label><textarea id="ev-body-${i}" rows="3">${ev.body || ""}</textarea></div>
      <button type="button" class="btn ghost" data-remove-event="${i}">${tx("Remove event")}</button>
    </details>`;
}

function glanceNoteEditorHtml(note, i) {
  return `
    <div class="glance-editor-block">
      <input type="hidden" id="note-id-${i}" value="${note.id || ""}" />
      <div class="grid-2 glance-fields">
        <div class="field"><label for="note-title-${i}">${tx("Title")}</label><input id="note-title-${i}" value="${(note.title || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field glance-check-row" style="align-self:end"><label><input type="checkbox" id="note-pin-${i}" ${note.pinToGlance !== false ? "checked" : ""} /> ${tx("Pin to glance")}</label></div>
      </div>
      <div class="field"><label for="note-body-${i}">${tx("Note")}</label><textarea id="note-body-${i}" rows="3">${note.body || ""}</textarea></div>
      <button type="button" class="btn ghost" data-remove-note="${i}">${tx("Remove note")}</button>
    </div>`;
}

function glanceChecklistHtml(pkg) {
  const issues = glancePublishIssues(pkg);
  if (!issues.length) {
    return `<div class="banner glance-check-ok"><strong>${tx("Ready to publish")}</strong> · ${tx("Theme days, cafeteria, and pinned logistics look complete.")}</div>`;
  }
  return `
    <div class="banner risk glance-check-block">
      <div>
        <strong>${tx("Publish blocked")}</strong>
        <ul class="glance-issue-list">
          ${issues.map((issue) => `<li>${issue.text}</li>`).join("")}
        </ul>
        <p class="kicker" style="margin:8px 0 0">${tx("Save draft anytime. Publish needs a green checklist — or a short emergency override.")}</p>
      </div>
    </div>`;
}

function glanceEmailPreviewHtml(pkg) {
  const range = formatGlanceRange(pkg.weekStart, pkg.weekEnd);
  const subject = pkg.emailOverrides?.subject || `Coup d’œil — Abbey-Landry · ${range}`;
  const intro = pkg.emailOverrides?.intro || (pkg.notes?.[0]?.body || "");
  return `
    <article class="card panel glance-email-preview">
      <div class="kicker">${tx("Email digest preview")}</div>
      <h2>${subject}</h2>
      ${intro ? `<p class="lede">${intro}</p>` : ""}
      <p class="kicker">${tx("Theme days")}</p>
      <ul>${(pkg.themeDays || []).map((d) => `<li><strong>${tx(lunchDateMeta(d.date).dow)}</strong> — ${d.label || "—"}</li>`).join("")}</ul>
      <p class="kicker">${tx("Cafeteria")}</p>
      <ul>${(pkg.cafeteriaDays || []).map((d) => `<li><strong>${tx(lunchDateMeta(d.date).dow)}</strong> — ${d.special || d.main || "—"}</li>`).join("")}</ul>
      <p class="kicker"><a href="#/lunch">${tx("Commandez votre repas ici")}</a></p>
      <p class="kicker">${tx("This week’s events")}</p>
      <ul>${(pkg.events || [])
        .map((ev) => {
          const logs = glanceLogisticsChips(ev)
            .slice(0, 3)
            .map((c) => c.value)
            .join(" · ");
          return `<li><strong>${ev.title}</strong> — ${glanceEventWhenLabel(ev)}${ev.place ? ` · ${ev.place}` : ""}${logs ? `<br/><span class="kicker">${logs}</span>` : ""} · <a href="#/events/${ev.eventId || ""}">${tx("Open in Harbor")}</a></li>`;
        })
        .join("") || `<li class="kicker">${tx("No events")}</li>`}</ul>
      <p class="kicker">${tx("Notes")}</p>
      <ul>${(pkg.notes || []).map((n) => `<li><strong>${n.title}</strong> — ${n.body}</li>`).join("") || `<li class="kicker">${tx("No notes")}</li>`}</ul>
      <p class="lede" style="margin-top:14px">${tx("Open in Harbor")}: <a href="#/lunch">${tx("Cafeteria")}</a> · <a href="#/events">${tx("Events")}</a> · <a href="#/">${tx("Today")}</a></p>
      <p class="kicker">${tx("No email is sent in this prototype — preview only.")}</p>
    </article>`;
}

function glanceParentPreviewHtml(pkg) {
  const range = formatGlanceRange(pkg.weekStart, pkg.weekEnd);
  const themes = (pkg.themeDays || []).filter((d) => (d.label || "").trim());
  const cafe = (pkg.cafeteriaDays || []).filter((d) => (d.main || d.special || "").trim());
  const events = pkg.events || [];
  const notes = (pkg.notes || []).filter((n) => (n.title || n.body || "").trim());
  return `
    <article class="card panel">
      <div class="widget-head"><h2>${tx("Where it lands")}</h2><span class="kicker">${txf("Week of {range}", { range })}</span></div>
      <p class="lede">${tx("No new parent module — publish fans into surfaces families already use.")}</p>
      <div class="list-row"><div class="title-block"><strong>${tx("Theme days")}</strong><span class="kicker">${themes.length ? themes.map((d) => `${tx(lunchDateMeta(d.date).dow)} ${d.label}`).join(" · ") : "—"}</span></div><a class="btn ghost" href="#/">${tx("Today")}</a></div>
      <div class="list-row"><div class="title-block"><strong>${tx("Cafeteria")}</strong><span class="kicker">${cafe.length ? cafe.map((d) => d.special || d.main).join(" · ") : "—"}</span></div><a class="btn ghost" href="#/lunch">${tx("Cafeteria")}</a></div>
      <div class="list-row"><div class="title-block"><strong>${tx("Events")}</strong><span class="kicker">${events.length ? events.map((e) => e.title).join(" · ") : "—"}</span></div><a class="btn ghost" href="#/events">${tx("Events")}</a></div>
      <div class="list-row"><div class="title-block"><strong>${tx("Notes")}</strong><span class="kicker">${notes.length ? notes.map((n) => n.title || "Note").join(" · ") : "—"}</span></div><a class="btn ghost" href="#/inbox">${tx("Inbox")}</a></div>
    </article>`;
}

function adminGlanceView(panel) {
  if (!requireStaff()) return;
  if (state.role !== "admin") {
    state.notice = tx("Coup d’œil composer is an office tool.");
    location.hash = "#/";
    return;
  }
  const weekStart = mondayIso(state.glanceWeek || "2026-12-07");
  state.glanceWeek = weekStart;
  const pkg = ensureGlance(weekStart);
  const activePanel = panel || state.glancePanel || "compose";
  state.glancePanel = activePanel;
  const issues = glancePublishIssues(pkg);
  const weeks = glanceComposerWeeks();
  paintChrome("glance");
  setCrumbs([boardCrumb(), { label: "Coup d’œil", href: "#/glance" }]);
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Composer Coup d’œil")}</h1>
        <p class="lede">${tx("Build one structured week — themes, cafeteria, events with logistics, and notes — then publish to parent Today.")}</p>
      </div>
      <div class="actions" style="margin-top:0">
        ${glanceStatusPill(pkg)}
      </div>
    </div>
    <div class="event-filters glance-panels" role="tablist" aria-label="${tx("Composer Coup d’œil")}">
      <button type="button" data-glance-panel="compose" class="${activePanel === "compose" ? "is-on" : ""}">${tx("Compose")}</button>
      <button type="button" data-glance-panel="preview" class="${activePanel === "preview" ? "is-on" : ""}">${tx("Where it lands")}</button>
      <button type="button" data-glance-panel="email" class="${activePanel === "email" ? "is-on" : ""}">${tx("Email preview")}</button>
    </div>
    <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
      <div class="grid-2 glance-fields">
        <div class="field">
          <label for="glance-week">${tx("School week")}</label>
          <select id="glance-week">
            ${weeks
              .map((w) => {
                const label = formatGlanceRange(w, fridayFromMonday(w));
                return `<option value="${w}" ${w === weekStart ? "selected" : ""}>${label}${glanceByWeek(w)?.status === "published" ? " · " + tx("Published") : ""}</option>`;
              })
              .join("")}
          </select>
        </div>
        <div class="field" style="align-self:end">
          <button type="button" class="btn ghost" id="glance-new-week">${tx("New empty week")}</button>
        </div>
      </div>
    </section>
    ${
      activePanel === "email"
        ? glanceEmailPreviewHtml(pkg)
        : activePanel === "preview"
          ? glanceParentPreviewHtml(pkg)
          : `
    ${glanceChecklistHtml(pkg)}
    <form id="glance-form" class="glance-form">
      <input type="hidden" id="glance-event-count" value="${(pkg.events || []).length}" />
      <input type="hidden" id="glance-note-count" value="${(pkg.notes || []).length}" />
      <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
        <h2>${tx("Theme days")}</h2>
        <p class="lede" style="margin-bottom:12px">${tx("Short dress-up labels for Mon–Fri. Empty days block publish.")}</p>
        <div class="glance-theme-grid">
          ${(pkg.themeDays || [])
            .map((day, i) => {
              const meta = lunchDateMeta(day.date);
              return `<div class="field"><label for="theme-label-${i}">${tx(meta.dow)} ${meta.day}</label><input id="theme-label-${i}" value="${(day.label || "").replace(/"/g, "&quot;")}" placeholder="${tx("Theme label")}" /><input id="theme-note-${i}" value="${(day.optionalNote || "").replace(/"/g, "&quot;")}" placeholder="${tx("Optional note")}" style="margin-top:6px" /></div>`;
            })
            .join("")}
        </div>
      </section>
      <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
        <h2>${tx("Cafeteria")}</h2>
        <p class="lede" style="margin-bottom:12px">${tx("Bind or edit five mains. Order CTA always opens Harbor cafeteria.")}</p>
        <div class="glance-check-row" style="margin-bottom:12px">
          <label><input type="checkbox" id="cafe-bound" ${pkg.cafeteriaBound ? "checked" : ""} /> ${tx("Use posted cafeteria week")}</label>
          <label><input type="checkbox" id="cafe-none" ${pkg.noHotLunchWeek ? "checked" : ""} /> ${tx("No hot lunch this week")}</label>
        </div>
        <div class="glance-theme-grid">
          ${(pkg.cafeteriaDays || [])
            .map((day, i) => {
              const meta = lunchDateMeta(day.date);
              return `<div class="field"><label for="cafe-main-${i}">${tx(meta.dow)} ${meta.day}</label><input id="cafe-main-${i}" value="${(day.main || "").replace(/"/g, "&quot;")}" placeholder="${tx("Main")}" /><input id="cafe-sides-${i}" value="${(day.sides || "").replace(/"/g, "&quot;")}" placeholder="${tx("Sides")}" style="margin-top:6px" /><input id="cafe-special-${i}" value="${(day.special || "").replace(/"/g, "&quot;")}" placeholder="${tx("Special")}" style="margin-top:6px" /></div>`;
            })
            .join("")}
        </div>
        <p class="kicker" style="margin-top:10px"><a href="#/lunch">${tx("Open hot lunch menu")}</a> · ${tx("Commandez votre repas ici")} → <code>#/lunch</code></p>
      </section>
      <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
        <div class="widget-head"><h2>${tx("Events")}</h2><button type="button" class="btn ghost" id="glance-add-event">${tx("Add event")}</button></div>
        <p class="lede" style="margin-bottom:12px">${tx("Logistics fields (entry, pickup, livestream, donations) stay structured — not buried in prose.")}</p>
        ${(pkg.events || []).map((ev, i) => glanceEventEditorHtml(ev, i)).join("") || `<p class="doc-empty">${tx("No events yet.")}</p>`}
      </section>
      <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
        <div class="widget-head"><h2>${tx("Notes")}</h2><button type="button" class="btn ghost" id="glance-add-note">${tx("Add note")}</button></div>
        ${(pkg.notes || []).map((note, i) => glanceNoteEditorHtml(note, i)).join("") || `<p class="doc-empty">${tx("No notes yet.")}</p>`}
      </section>
      <section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
        <h2>${tx("Email overrides")}</h2>
        <div class="field"><label for="email-subject">${tx("Email subject")}</label><input id="email-subject" value="${(pkg.emailOverrides?.subject || "").replace(/"/g, "&quot;")}" /></div>
        <div class="field"><label for="email-intro">${tx("Email intro")}</label><textarea id="email-intro" rows="2">${pkg.emailOverrides?.intro || ""}</textarea></div>
      </section>
      <section class="card panel" style="padding-bottom:18px">
        <h2>${tx("Publish")}</h2>
        ${issues.length ? `<div class="field"><label for="glance-override">${tx("Emergency override reason")}</label><textarea id="glance-override" rows="2" placeholder="${tx("Short reason required to publish with incomplete fields")}">${state.glanceOverride || ""}</textarea></div>` : ""}
        <div class="actions">
          <button type="submit" class="btn ghost" id="glance-save" data-action="draft">${tx("Save draft")}</button>
          <button type="submit" class="btn" id="glance-publish" data-action="publish" ${issues.length ? "disabled" : ""}>${tx("Publish to Today")}</button>
        </div>
      </section>
    </form>`
    }
  `;

  const overrideField = document.getElementById("glance-override");
  const publishBtn = document.getElementById("glance-publish");
  overrideField?.addEventListener("input", () => {
    if (!publishBtn) return;
    publishBtn.disabled = issues.length > 0 && !overrideField.value.trim();
  });
  if (publishBtn && issues.length && overrideField?.value.trim()) publishBtn.disabled = false;

  view.querySelectorAll("[data-glance-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activePanel === "compose") {
        const current = glanceByWeek(weekStart);
        if (current) glanceReadForm(current);
        persistGlances();
      }
      state.glancePanel = btn.dataset.glancePanel;
      location.hash = btn.dataset.glancePanel === "compose" ? "#/glance" : `#/glance/${btn.dataset.glancePanel}`;
      adminGlanceView(btn.dataset.glancePanel);
    });
  });
  document.getElementById("glance-week")?.addEventListener("change", (e) => {
    if (activePanel === "compose") {
      const current = glanceByWeek(weekStart);
      if (current) glanceReadForm(current);
      persistGlances();
    }
    state.glanceWeek = e.target.value;
    adminGlanceView(activePanel);
  });
  document.getElementById("glance-new-week")?.addEventListener("click", () => {
    const next = prompt(tx("Monday date (YYYY-MM-DD)"), "2026-12-21");
    if (!next) return;
    const start = mondayIso(next);
    if (!glanceByWeek(start)) {
      state.weeklyGlances.push(emptyGlance(start));
      persistGlances();
    }
    state.glanceWeek = start;
    state.glancePanel = "compose";
    adminGlanceView("compose");
  });
  if (activePanel !== "compose") return;

  const syncAndRender = () => {
    glanceReadForm(pkg);
    persistGlances();
    adminGlanceView("compose");
  };
  document.getElementById("glance-add-event")?.addEventListener("click", () => {
    glanceReadForm(pkg);
    const id = `ge-${Date.now()}`;
    pkg.events.push({
      id,
      title: "",
      whenStart: `${weekStart}T09:00`,
      whenEnd: `${weekStart}T10:00`,
      place: "",
      audience: "K–8",
      entry: "",
      pickupRules: "",
      earlyDismissalNotice: "",
      livestreamUrl: "",
      cost: "",
      donations: "",
      rsvpNeeded: false,
      pinToGlance: true,
      body: "",
      eventId: "",
    });
    state.glanceExpandId = id;
    persistGlances();
    adminGlanceView("compose");
  });
  document.getElementById("glance-add-note")?.addEventListener("click", () => {
    glanceReadForm(pkg);
    pkg.notes.push({ id: `gn-${Date.now()}`, title: "", body: "", pinToGlance: true });
    persistGlances();
    adminGlanceView("compose");
  });
  view.querySelectorAll("[data-remove-event]").forEach((btn) => {
    btn.addEventListener("click", () => {
      glanceReadForm(pkg);
      pkg.events.splice(Number(btn.dataset.removeEvent), 1);
      persistGlances();
      adminGlanceView("compose");
    });
  });
  view.querySelectorAll("[data-remove-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      glanceReadForm(pkg);
      pkg.notes.splice(Number(btn.dataset.removeNote), 1);
      persistGlances();
      adminGlanceView("compose");
    });
  });
  document.getElementById("glance-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    glanceReadForm(pkg);
    const action = e.submitter?.dataset?.action || "draft";
    if (action === "draft") {
      saveGlanceDraft(pkg);
      state.notice = tx("Draft saved.");
      adminGlanceView("compose");
      return;
    }
    const override = document.getElementById("glance-override")?.value || "";
    state.glanceOverride = override;
    const result = publishGlance(pkg, override);
    if (!result.ok) {
      state.notice = tx("Publish blocked — fix the checklist or enter an override reason.");
      adminGlanceView("compose");
      return;
    }
    state.glanceOverride = "";
    state.notice = result.issues.length
      ? tx("Published with emergency override. Fan-out updated existing parent surfaces.")
      : tx("Published. Fan-out updated Cafeteria, Events, Inbox, and Today reminders.");
    adminGlanceView("compose");
  });
}

function sendHomeBtn(extraClass = "") {
  return `<a class="btn ${extraClass}" href="#/scan">${icon("scan", 16)}${tx("Send home")}</a>`;
}

function mvpParentHome() {
  parentFocusHome();
}

function mvpStaffHome() {
  if (!requireStaff()) return;
  const isTeacher = state.role === "teacher";
  paintChrome("home");
  setCrumbs([{ label: isTeacher ? "Class board" : "School board", href: "#/" }]);
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${isTeacher ? "Send it to families once." : "The school board families actually open."}</h1>
        <p class="lede">${
          isTeacher
            ? "Write in English. Families read it in their language; their replies come back to you in English."
            : "Bulletin, events, and forms sit beside Ms. Ellison’s class notes — translated per family."
        }</p>
      </div>
      <div class="actions" style="margin-top:0">
        ${isTeacher ? "" : setupBtn()}
        ${isTeacher ? "" : configureBtn()}
        ${sendHomeBtn()}
        ${isTeacher ? "" : glanceBtn()}
      </div>
    </div>
    <section class="metrics">
      <a class="card metric" href="${isTeacher ? "#/teach/attendance" : "#/admin/attendance"}"><div class="metric-label">Attendance</div><div class="metric-value">${isTeacher ? ((c) => `${c.present}/${c.total}`)(teacherTodayCounts()) : "96%"}</div><div class="metric-hint">${isTeacher ? "Room 12 today" : "Add an office entry"}</div></a>
      <a class="card metric" href="#/inbox"><div class="metric-label">Posted</div><div class="metric-value">${state.comms.filter((c) => (isTeacher ? c.source === "teacher" : c.source === "admin")).length}</div><div class="metric-hint">${isTeacher ? "From Room 12" : "From the office"}</div></a>
      <a class="card metric" href="#/events"><div class="metric-label">${tx("Events")}</div><div class="metric-value">${kidEvents().length}</div><div class="metric-hint">${tx("Dances, games, and fundraisers in one place")}</div></a>
      ${
        isTeacher
          ? `<a class="card metric" href="#/docs"><div class="metric-label">Documents</div><div class="metric-value">${state.docs.length}</div><div class="metric-hint">School · class · fundraisers</div></a>`
          : `<a class="card metric" href="#/admin/store"><div class="metric-label">${tx("Store")}</div><div class="metric-value">${waitingStorePickups().length}</div><div class="metric-hint">${tx("Waiting for pickup")}</div></a>`
      }
    </section>
    <div class="mvp-dash">
      <div class="mvp-stack">
        <section class="card panel panel-compose" style="padding-bottom:18px">
          <h2>${isTeacher ? "Class update" : "Office bulletin"}</h2>
          <form id="post-form">
            <div class="field">
              <label for="post-title">Title</label>
              <input id="post-title" required placeholder="${isTeacher ? "Field trip reminder" : "Early dismissal Friday"}" />
            </div>
            <div class="field">
              <label for="post-body">Note to families</label>
              <textarea id="post-body" rows="3" required></textarea>
            </div>
            <button class="btn" type="submit">Post to family board</button>
          </form>
        </section>
        ${reminderComposer()}
      </div>
      <div class="mvp-stack">
        ${widgetComms()}
        ${widgetEvents()}
      </div>
    </div>
  `;
  bindReminderComposer(() => mvpStaffHome());
  document.getElementById("post-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("post-title").value.trim();
    const body = document.getElementById("post-body").value.trim();
    const commId = "c" + Date.now();
    const audience = isTeacher ? "maya" : "all";
    state.comms.unshift({
      id: commId,
      source: isTeacher ? "teacher" : "admin",
      for: audience,
      from: isTeacher ? "Ms. Ellison" : "Front office",
      title,
      body,
      time: "Just now",
      unread: true,
      lang: "en",
      replies: [],
    });
    pushAlert({
      for: audience,
      section: "inbox",
      ref: commId,
      title,
      body: `${isTeacher ? "Ms. Ellison" : "The office"} posted a new update.`,
      href: `#/inbox/${commId}`,
    });
    state.notice = `Posted in English. The Bowser family will read it in ${LANGS[state.parentLang].native}.`;
    location.hash = "#/inbox";
    render();
  });
}

function replyThread(item, replyHash) {
  const replies = item.replies || [];
  return `
    <section class="card panel" style="margin-top:16px">
      <h2>${tx("Reply")}</h2>
      ${replies
        .map((r) => {
          const mine = (state.role === "parent") === (r.from === "parent");
          return `
            <div class="bubble ${mine ? "me" : ""}">
              <div class="kicker">${r.name} · ${r.time}</div>
              ${tx(r.text)}
              ${r.lang !== readLang() ? `<div class="kicker">AI · ${LANGS[r.lang].native} → ${LANGS[readLang()].native}</div>` : ""}
            </div>`;
        })
        .join("")}
      <form class="compose" id="reply-form">
        <input id="reply-text" required placeholder="${state.role === "parent" ? tx("Reply") + "…" : "Reply in English…"}" />
        <button class="btn" type="submit">${tx("Send")}</button>
      </form>
    </section>`;
}

function bindReply(item, renderAgain) {
  const form = document.getElementById("reply-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("reply-text").value.trim();
    if (!text) return;
    const lang = state.role === "parent" ? state.parentLang : "en";
    if (lang !== "en") remember(toEnglish(text) === text ? text : toEnglish(text), lang, text);
    item.replies = item.replies || [];
    item.replies.push({
      id: "r" + Date.now(),
      from: state.role === "parent" ? "parent" : "staff",
      name: people[state.role].name,
      lang,
      text,
      time: "Just now",
    });
    renderAgain();
  });
}

function mvpInbox(id) {
  const item = kidComms().find((c) => c.id === id);
  if (item) {
    item.unread = false;
    markAlertsFor(item.id);
  }
  paintChrome("messages");
  if (!item) {
    setCrumbs([
      boardCrumb(),
      { label: "Inbox", href: "#/inbox" },
    ]);
    const shown = filteredComms();
    view.innerHTML = `
      <div class="hero">
        <div>
          <h1>${state.role === "parent" ? tx("Teacher and office, one inbox.") : "What families see."}</h1>
          <p class="lede">${state.role === "parent" ? txf("Announcements arrive in {lang}. Replies go back in English.", { lang: LANGS[state.parentLang].native }) : "You write English. Each family reads their language."}</p>
        </div>
      </div>
      ${inboxFilterBar()}
      <section class="card panel">
        ${
          shown.length
            ? shown.map(commRow).join("")
            : `<p class="doc-empty">${
                state.role === "parent"
                  ? txf("Nothing in this pile for {name}.", { name: child().short })
                  : tx("Nothing in this pile.")
              }</p>`
        }
      </section>
    `;
    bindInboxFilters();
    return;
  }
  item.unread = false;
  markAlertsFor(item.id);
  const sourceLang = item.lang || "en";
  const titleShown = state.showOriginal[item.id] ? item.title : tx(item.title);
  const bodyShown = state.showOriginal[item.id] ? item.body : tx(item.body);
  setCrumbs([
    boardCrumb(),
    { label: "Inbox", href: "#/inbox" },
    { label: titleShown, href: `#/inbox/${item.id}` },
  ]);
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${titleShown}</h1>
        <p class="lede">${item.from} · ${item.time}</p>
      </div>
      ${sourcePill(item.source)}
    </div>
    ${aiBar(item.id, sourceLang, item.body)}
    <aside class="notes">
      <h3>Message</h3>
      ${bodyShown}
    </aside>
    ${replyThread(item)}
  `;
  bindOriginalToggles();
  bindReply(item, () => mvpInbox(id));
}

function mvpSchedule() {
  paintChrome("calendar");
  setCrumbs([
    boardCrumb(),
    { label: "Schedule", href: "#/schedule" },
  ]);
  const canPost = state.role !== "parent";
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${tx("The week, merged.")}</h1>
        <p class="lede">${tx("Office events and class holds on one calendar so pickup is not a scavenger hunt. Save it to Apple or Google, or print the week.")}</p>
      </div>
    </div>
    ${calendarExportBar()}
    ${
      canPost
        ? `<section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
        <h2>Add to family schedule</h2>
        <form id="sched-form" class="compose" style="grid-template-columns: 90px 90px 1fr auto">
          <input id="sched-day" placeholder="Fri" required />
          <input id="sched-time" placeholder="13:30" required />
          <input id="sched-title" placeholder="Title" required />
          <button class="btn" type="submit">Add</button>
        </form>
      </section>`
        : ""
    }
    ${weekBoardHtml()}
    ${yearCalendarHtml()}
  `;
  bindCalendarExport();
  bindYearCalendar();
  const form = document.getElementById("sched-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      state.scheduleItems.push({
        id: "s" + Date.now(),
        source: state.role === "teacher" ? "teacher" : "admin",
        for: state.role === "teacher" ? "maya" : "all",
        day: document.getElementById("sched-day").value,
        time: document.getElementById("sched-time").value,
        title: document.getElementById("sched-title").value,
        where: state.role === "teacher" ? "Room 12" : "School",
      });
      state.notice = "Added to the family schedule.";
      mvpSchedule();
    });
  }
}

function mvpDocs(id) {
  const doc = kidDocs().find((d) => d.id === id);
  if (doc) {
    doc.unread = false;
    markAlertsFor(doc.id);
  }
  paintChrome("docs");
  if (!doc) {
    setCrumbs([
      boardCrumb(),
      { label: "Documents", href: "#/docs" },
    ]);
    const canPost = state.role !== "parent";
    view.innerHTML = `
      <div class="hero">
        <div>
        <h1>${tx("The paper pile, digital.")}</h1>
        <p class="lede">${tx("School documents, classroom papers, and fundraisers — split so the backpack isn’t one stack.")}</p>
      </div>
      </div>
      ${
        canPost
          ? `<section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
          <h2>Send a document</h2>
          <form id="doc-form">
            <div class="field"><label for="doc-title">Title</label><input id="doc-title" required /></div>
            <div class="field"><label for="doc-bucket">Category</label>
              <select id="doc-bucket">${DOC_BUCKETS.map((b) => `<option value="${b.id}" ${b.id === (state.role === "teacher" ? "classroom" : "school") ? "selected" : ""}>${b.title}</option>`).join("")}</select>
            </div>
            <div class="field"><label for="doc-body">What families need to know</label><textarea id="doc-body" rows="3" required></textarea></div>
            <button class="btn" type="submit">Put on family board</button>
          </form>
        </section>`
          : ""
      }
      <div class="doc-stack">${docsList(docsByBucket())}</div>
    `;
    const form = document.getElementById("doc-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const docId = "d" + Date.now();
        const bucket = document.getElementById("doc-bucket").value;
        const audience = state.role === "teacher" ? "maya" : "all";
        const title = document.getElementById("doc-title").value;
        state.docs.unshift({
          id: docId,
          source: state.role === "teacher" ? "teacher" : "admin",
          bucket,
          for: audience,
          title,
          kind: "Note",
          unread: true,
          signed: false,
          lang: "en",
          body: document.getElementById("doc-body").value,
          replies: [],
        });
        pushAlert({
          for: audience,
          section: "docs",
          ref: docId,
          title: bucket === "fundraiser" ? "New fundraiser" : "New document",
          body: `${title} was added to ${bucketTitle(bucket)}.`,
          href: `#/docs/${docId}`,
        });
        state.notice = `On the family board in English and ${LANGS[state.parentLang].native}.`;
        location.hash = "#/docs";
        render();
      });
    }
    return;
  }
  setCrumbs([
    boardCrumb(),
    { label: "Documents", href: "#/docs" },
    { label: doc.title, href: `#/docs/${doc.id}` },
  ]);
  const titleShown = state.showOriginal[doc.id] ? doc.title : tx(doc.title);
  const bodyShown = state.showOriginal[doc.id] ? doc.body : tx(doc.body);
  view.innerHTML = `
    <article class="card doc-view">
      <div class="kicker">${tx(bucketTitle(docBucket(doc)))} · ${tx(doc.kind)}</div>
      <h1>${titleShown}</h1>
      ${sourcePill(doc.source)}
      ${aiBar(doc.id, doc.lang || "en", doc.body)}
      <div class="doc-sheet">${bodyShown}</div>
      ${
        state.role === "parent"
          ? `<button class="btn" id="sign-doc" ${doc.signed ? "disabled" : ""}>${tx(doc.signed ? "Signed" : "Sign and return")}</button>`
          : ""
      }
    </article>
    ${replyThread(doc)}
  `;
  bindOriginalToggles();
  bindReply(doc, () => mvpDocs(id));
  const sign = document.getElementById("sign-doc");
  if (sign) {
    sign.addEventListener("click", () => {
      doc.signed = true;
      state.notice = `${tx(doc.title)} signed. ${doc.source === "teacher" ? "Ms. Ellison" : "The office"} can see it.`;
      mvpDocs(id);
    });
  }
}

function eventsView(id) {
  const item = kidEvents().find((event) => event.id === id);
  if (item) {
    item.unread = false;
    markAlertsFor(item.id);
  }
  paintChrome("events");
  if (!item) {
    setCrumbs(crumbsWithHub("events", { label: "Events", href: "#/events" }));
    const canPost = state.role !== "parent";
    const shown = filteredEvents();
    view.innerHTML = `
      ${notice()}
      <div class="hero">
        <div>
          <h1>${tx("Events")}</h1>
          <p class="lede">${
            state.role === "parent"
              ? tx("Dances, sports, and fundraisers — one list instead of three flyers.")
              : tx("What Cedar Hill is hosting next. RSVP dances and games; fundraisers still live in Documents.")
          }</p>
        </div>
      </div>
      <div class="event-filters" role="tablist" aria-label="${tx("Events")}">
        <button type="button" data-event-kind="all" class="${state.eventFilter === "all" ? "is-on" : ""}">${tx("All events")}</button>
        ${EVENT_KINDS.map(
          (kind) => `
          <button type="button" data-event-kind="${kind.id}" class="${state.eventFilter === kind.id ? "is-on" : ""}">${tx(kind.title)}</button>`
        ).join("")}
      </div>
      ${
        canPost
          ? `<section class="card panel" style="padding-bottom:18px;margin-bottom:16px">
          <h2>${tx("Add an event")}</h2>
          <form id="event-form">
            <div class="field"><label for="event-kind">${tx("Category")}</label>
              <select id="event-kind">${EVENT_KINDS.map((k) => `<option value="${k.id}">${tx(k.singular)}</option>`).join("")}</select>
            </div>
            <div class="field"><label for="event-title">${tx("Title")}</label><input id="event-title" required /></div>
            <div class="field"><label for="event-when">${tx("When")}</label><input id="event-when" placeholder="Fri Oct 31 · 6:00 PM" required /></div>
            <div class="field"><label for="event-where">${tx("Where")}</label><input id="event-where" placeholder="${tx("Gym")}" required /></div>
            <div class="field"><label for="event-body">${tx("What families need to know")}</label><textarea id="event-body" rows="3" required></textarea></div>
            <button class="btn" type="submit">${tx("Put on the board")}</button>
          </form>
        </section>`
          : ""
      }
      <section class="card panel">
        ${
          shown.length
            ? shown.map(eventRow).join("")
            : `<p class="doc-empty">${
                state.role === "parent"
                  ? txf("Nothing in this pile for {name}.", { name: child().short })
                  : tx("No events in this pile.")
              }</p>`
        }
      </section>
    `;
    view.querySelectorAll("[data-event-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.eventFilter = btn.dataset.eventKind;
        eventsView();
      });
    });
    const form = document.getElementById("event-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const eventId = "e" + Date.now();
        const kind = document.getElementById("event-kind").value;
        const title = document.getElementById("event-title").value;
        const audience = state.role === "teacher" ? "maya" : "all";
        state.schoolEvents.unshift({
          id: eventId,
          kind,
          source: state.role === "teacher" ? "teacher" : "admin",
          for: audience,
          title,
          when: document.getElementById("event-when").value,
          where: document.getElementById("event-where").value,
          who: state.role === "teacher" ? child().room : "K–8",
          unread: true,
          going: false,
          lang: "en",
          body: document.getElementById("event-body").value,
        });
        pushAlert({
          for: audience,
          section: "events",
          ref: eventId,
          title: "New event",
          body: title,
          href: `#/events/${eventId}`,
        });
        state.notice = `${title} is on Events.`;
        location.hash = "#/events";
        render();
      });
    }
    return;
  }
  if (item.campaignId && state.edition === "dream") {
    location.hash = `#/fundraise/${item.campaignId}`;
    return fundraiseCampaignView(item.campaignId);
  }
  setCrumbs(crumbsWithHub("events", { label: "Events", href: "#/events" }, [{ label: item.title, href: `#/events/${item.id}` }]));
  const titleShown = state.showOriginal[item.id] ? item.title : tx(item.title);
  const bodyShown = state.showOriginal[item.id] ? item.body : tx(item.body);
  const formDoc = item.docId ? kidDocs().find((d) => d.id === item.docId) : null;
  view.innerHTML = `
    ${notice()}
    <article class="card doc-view">
      <div class="kicker">${tx(eventKindMeta(item.kind).title)} · ${tx(item.when)}</div>
      <h1>${titleShown}</h1>
      ${sourcePill(item.source)}
      ${aiBar(item.id, item.lang || "en", item.body)}
      <p class="event-meta">${tx(item.where)} · ${tx(item.who)}</p>
      ${
        item.glanceLogistics
          ? `<div class="glance-logistics">
              ${glanceLogisticsChips({
                entry: item.glanceLogistics.entry,
                pickupRules: item.glanceLogistics.pickupRules,
                earlyDismissalNotice: item.glanceLogistics.earlyDismissalNotice,
                livestreamUrl: item.glanceLogistics.livestreamUrl,
                donations: item.glanceLogistics.donations,
                cost: item.glanceLogistics.cost,
              })
                .map(
                  (c) =>
                    `<div class="glance-log-row"><span class="kicker">${tx(c.label)}</span>${
                      c.href
                        ? `<a href="${c.href}" target="_blank" rel="noopener">${c.value}</a>`
                        : `<strong>${c.value}</strong>`
                    }</div>`
                )
                .join("")}
            </div>`
          : ""
      }
      <div class="doc-sheet">${bodyShown}</div>
      ${
        state.role === "parent" && item.kind !== "fundraiser"
          ? `<div class="actions" style="padding-top:8px">
              <button class="btn ${item.going ? "" : "ghost"}" type="button" id="event-going">${tx(item.going ? "You’re going" : "Going")}</button>
              <button class="btn ghost" type="button" id="event-skip">${tx("Can’t go")}</button>
            </div>`
          : ""
      }
      ${
        formDoc
          ? `<div class="actions" style="padding-top:8px"><a class="btn" href="#/docs/${formDoc.id}">${tx("Open the form")}</a></div>`
          : ""
      }
      ${
        item.campaignId
          ? `<div class="actions" style="padding-top:8px"><a class="btn" href="#/fundraise/${item.campaignId}">${tx("Open campaign")}</a></div>`
          : ""
      }
    </article>
  `;
  bindOriginalToggles();
  document.getElementById("event-going")?.addEventListener("click", () => {
    item.going = true;
    state.notice = tx("You’re going");
    eventsView(id);
  });
  document.getElementById("event-skip")?.addEventListener("click", () => {
    item.going = false;
    state.notice = tx("Marked as can’t go");
    eventsView(id);
  });
}

function themePresetButtons() {
  return THEME_PRESETS.map((preset) => {
    const on = state.theme === preset.id ? "is-on" : "";
    return `
      <button type="button" class="theme-preset ${on}" data-theme-preset="${preset.id}" aria-pressed="${
        state.theme === preset.id ? "true" : "false"
      }">
        <span class="theme-preset-swatch" style="--swatch-rail:${preset.rail};--swatch-paper:${preset.paper};--swatch-accent:${preset.accent}">
          <span class="rail-chip"></span>
          <span class="paper-chip"></span>
        </span>
        <span>
          <strong>${preset.label}</strong>
          <span class="kicker">${preset.hint}</span>
        </span>
      </button>`;
  }).join("");
}

function schoolColourSwatches(kind, options, selected) {
  return `
    <div>
      <span class="colour-row-label">${kind === "primary" ? "Primary" : "Secondary"}</span>
      <div class="swatch-pickers" role="group" aria-label="${kind === "primary" ? "Primary school colour" : "Secondary school colour"}">
        ${options
          .map((opt) => {
            const on = selected === opt.id ? "is-on" : "";
            const auto = opt.id === "auto" ? "is-auto" : "";
            const style = opt.color ? `background:${opt.color}` : "";
            return `<button type="button" class="swatch-pick ${on} ${auto}" data-school-${kind}="${opt.id}" style="${style}" aria-label="${opt.label}" aria-pressed="${
              selected === opt.id ? "true" : "false"
            }"><span class="swatch-tip">${opt.label}</span></button>`;
          })
          .join("")}
      </div>
    </div>`;
}

function schoolPairButtons() {
  return SCHOOL_PAIRS.map((pair) => {
    const on = state.schoolPrimary === pair.primary && state.schoolSecondary === pair.secondary ? "is-on" : "";
    return `
      <button type="button" class="school-pair ${on}" data-school-pair="${pair.id}" aria-pressed="${on ? "true" : "false"}">
        <span class="school-pair-swatch" style="--pair-a:${pair.a};--pair-b:${pair.b}" aria-hidden="true"></span>
        <span>${pair.label}</span>
      </button>`;
  }).join("");
}

function adminThemePanel() {
  if (state.role !== "admin") return "";
  return `
    <section class="card panel" style="margin-top:16px;padding-bottom:18px">
      <h2>Colour scheme</h2>
      <p class="lede" style="margin-bottom:4px">Schoolwide look for parents, teachers, and admin. Stored on this device for the prototype.</p>
      <div class="theme-presets">
        ${themePresetButtons()}
      </div>
    </section>
    <section class="card panel" style="margin-top:16px;padding-bottom:18px">
      <h2>School colours</h2>
      <p class="lede" style="margin-bottom:4px">Pick from a curated list. Tones stay locked to Harbor’s contrast — only the hue changes. Auto keeps the preset’s own accents.</p>
      <div class="colour-row-label" style="margin-top:12px">Common school pairs</div>
      <div class="school-pairs" role="group" aria-label="Common school colour pairs">
        ${schoolPairButtons()}
      </div>
      <div class="colour-rows" style="margin-top:18px">
        ${schoolColourSwatches("primary", SCHOOL_PRIMARIES, state.schoolPrimary)}
        ${schoolColourSwatches("secondary", SCHOOL_SECONDARIES, state.schoolSecondary)}
      </div>
    </section>`;
}

function mvpConfigure() {
  paintChrome("config");
  setCrumbs([
    boardCrumb(),
    { label: "Configure", href: "#/configure" },
  ]);
  if (state.role === "admin") {
    const flags = loadSetupFlags();
    let dirty = false;
    if (!flags.themeLinked) {
      flags.themeLinked = true;
      dirty = true;
    }
    if (!flags.tilesLinked) {
      flags.tilesLinked = true;
      dirty = true;
    }
    if (dirty) saveSetupFlags(flags);
  }
  const rows = [
    ["comms", "From school", "Unified inbox from teachers and the office"],
    ["attendance", "Attendance", "Week, absences, and a note to the office"],
    ["schedule", "This week", "Class holds next to school events"],
    ["events", "Events", "Dances, games, and fundraisers in one place"],
    ["docs", "Documents", "School documents, classroom, and fundraisers"],
  ];
  view.innerHTML = `
    <div class="hero">
      <div>
        <h1>${state.role === "admin" ? "What families see." : tx("Tune the board.")}</h1>
        <p class="lede">${
          state.role === "admin"
            ? "Cedar Hill’s MVP is these tiles. Turn one off schoolwide. Colour scheme is schoolwide too."
            : tx("The school set the default. Hide a tile you don’t need this week.")
        }</p>
      </div>
      ${
        state.role === "admin"
          ? `<div class="actions" style="margin-top:0">${setupBtn()}<a class="btn ghost" href="#/setup/connect">${tx("Upload roster")}</a></div>`
          : ""
      }
    </div>
    <section class="card panel" style="padding-bottom:8px">
      ${rows
        .map(
          ([key, title, hint]) => `
        <div class="config-row">
          <label>
            <input type="checkbox" data-widget="${key}" ${state.widgets[key] ? "checked" : ""} />
            <span>
              <strong>${tx(title)}</strong>
              <span class="kicker" style="display:block">${tx(hint)}</span>
            </span>
          </label>
          ${state.widgets[key] ? pill("On") : pill("Hidden", "amber")}
        </div>`
        )
        .join("")}
    </section>
    ${adminThemePanel()}
    ${
      state.role === "parent"
        ? `<section class="card panel" style="margin-top:16px;padding-bottom:18px">
        <h2>${tx("Preferred language")}</h2>
        <p class="lede" style="margin-bottom:12px">${tx("Announcements, messages, and backpack documents arrive in this language. Staff still read English.")}</p>
      </section>`
        : state.role === "admin"
          ? ""
          : `<aside class="notes" style="margin-top:16px"><h3>Harbor AI</h3>Families pick a language. You keep writing English; replies come back translated.</aside>`
    }
  `;
  view.querySelectorAll("[data-widget]").forEach((box) => {
    box.addEventListener("change", () => {
      state.widgets[box.dataset.widget] = box.checked;
      mvpConfigure();
    });
  });
  view.querySelectorAll("[data-theme-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.themePreset;
      applySchoolTheme();
      mvpConfigure();
    });
  });
  view.querySelectorAll("[data-school-primary]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.schoolPrimary = btn.dataset.schoolPrimary;
      applySchoolTheme();
      mvpConfigure();
    });
  });
  view.querySelectorAll("[data-school-secondary]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.schoolSecondary = btn.dataset.schoolSecondary;
      applySchoolTheme();
      mvpConfigure();
    });
  });
  view.querySelectorAll("[data-school-pair]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pair = SCHOOL_PAIRS.find((p) => p.id === btn.dataset.schoolPair);
      if (!pair) return;
      state.schoolPrimary = pair.primary;
      state.schoolSecondary = pair.secondary;
      applySchoolTheme();
      mvpConfigure();
    });
  });
}

function storeSwatch(item, tall) {
  const kind = item.kind === "ipad" ? "is-ipad" : `is-${item.kind}`;
  const mark = item.kind === "hoodie" ? "CH" : "Cedar Hill";
  return `
    <div class="store-swatch ${kind} ${tall ? "is-tall" : ""}" style="--swatch:${item.swatch || "#d8dbe2"};--mark:${item.ink || "#152033"}" aria-hidden="true">
      ${item.kind === "ipad" ? `<span class="store-ipad-body"></span>` : `<span class="store-mark">${mark}</span>`}
    </div>`;
}

function storeLineLabel(line) {
  const item = storeProduct(line.productId);
  const name = tx(item?.name || line.name || "Item");
  const color = tx(item?.color || line.color || "");
  const size = line.size ? tx(STORE_SIZE_LABEL[line.size] || line.size) : "";
  return [name, color, size].filter(Boolean).join(" · ");
}

function storeDock() {
  const count = storeCartCount();
  return `
    <div class="lunch-dock store-dock">
      <div>
        <strong>${count ? tx("Your bag") : tx("Pickup at the office")}</strong>
        <span class="kicker">${count ? `${count} · ${money(storeCartTotal())}` : tx("Tue & Thu 3:15–3:45")}</span>
      </div>
      ${count ? `<a class="btn" href="#/store/cart">${tx("Check out")} · ${money(storeCartTotal())}</a>` : `<a class="btn ghost" href="#/store/cart">${tx("Your bag")}</a>`}
    </div>`;
}

function storeOrdersPanel(orders, { staff } = {}) {
  if (!orders.length) {
    return `<p class="empty-copy">${tx("No orders yet.")}</p>`;
  }
  return orders
    .map((order) => {
      const waiting = order.pickup === "waiting";
      return `
        <div class="list-row">
          <div class="title-block">
            <strong>${staff ? order.buyer : storePayLabel(order.method, order.last4)}</strong>
            <span class="kicker">${order.paidAt} · ${order.lines.map((line) => storeLineLabel(line)).join(", ")} · ${money(order.total)}</span>
          </div>
          ${waiting ? pill("Waiting for pickup", "amber") : pill("Picked up")}
          ${staff && waiting ? `<button type="button" class="btn ghost" data-pickup="${order.id}">${tx("Mark picked up")}</button>` : ""}
        </div>`;
    })
    .join("");
}

function bindStorePickups(rerender) {
  view.querySelectorAll("[data-pickup]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const order = state.storeOrders.find((row) => row.id === btn.dataset.pickup);
      if (order) order.pickup = "done";
      rerender();
    });
  });
}

function storeFrontView() {
  paintChrome("store");
  setCrumbs(storeCrumbs());
  const kind = state.storeFilter;
  const items = state.storeCatalog.filter((item) => item.listed && (kind === "all" || item.kind === kind));
  const orders = myStoreOrders();
  const lede =
    state.edition === "dream"
      ? tx("Spirit wear and retired classroom iPads. Pickup Tuesday and Thursday 3:15–3:45 at the office window.")
      : tx("Spirit wear and retired classroom iPads. Pickup at the office window.");
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("School store")}</h1>
        <p class="lede">${lede}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${storeCartCount() || "0"}</div><div class="kicker">${tx("In the bag")}</div></div>
      </div>
    </div>
    <div class="store-filters" role="tablist">
      ${STORE_FILTERS.map(
        ([id, label]) => `
        <button type="button" class="day-chip ${kind === id ? "is-on" : ""}" data-store-filter="${id}">${tx(label)}</button>`
      ).join("")}
    </div>
    ${
      items.length
        ? `<div class="store-grid">
        ${items
          .map((item) => {
            const n = storeOnHand(item);
            const out = n === 0;
            return `
          <a class="store-card ${out ? "is-out" : ""}" href="#/store/item/${item.id}">
            ${storeSwatch(item)}
            <div class="store-card-copy">
              <span class="kicker">${tx(storeKindLabel(item.kind))}${item.kind === "ipad" ? ` · ${tx(item.condition)}` : ""}</span>
              <strong>${tx(item.name)}</strong>
              <span class="kicker">${tx(item.color)}</span>
              <b>${money(item.price)}</b>
            </div>
            ${out ? `<span class="store-flag">${tx("Sold out")}</span>` : storeLow(item) ? `<span class="store-flag is-low">${tx("Low stock")}</span>` : ""}
          </a>`;
          })
          .join("")}
      </div>`
        : `<p class="empty-copy">${tx("Nothing in this aisle yet.")}</p>`
    }
    ${
      orders.length
        ? `<section class="card panel" style="margin-top:18px">
        <div class="widget-head"><h2>${tx("Your orders")}</h2><span class="kicker">${orders.length}</span></div>
        ${storeOrdersPanel(orders)}
      </section>`
        : ""
    }
    ${storeDock()}
  `;
  view.querySelectorAll("[data-store-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.storeFilter = btn.dataset.storeFilter;
      storeFrontView();
    });
  });
}

function storeItemView(id) {
  const item = storeProduct(id);
  if (!item || !item.listed) {
    location.hash = "#/store";
    return storeFrontView();
  }
  paintChrome("store");
  setCrumbs(storeCrumbs([{ label: item.name, href: `#/store/item/${item.id}` }]));
  const apparel = item.kind !== "ipad";
  const size = state.storeSize[item.id] || "";
  const remaining = apparel ? (size ? storeSizeStock(item, size) : storeOnHand(item)) : storeOnHand(item);
  const out = remaining === 0 || (apparel && size && !storeSizeStock(item, size));
  view.innerHTML = `
    ${notice()}
    <article class="card lunch-sheet store-item">
      ${storeSwatch(item, true)}
      <header class="lunch-sheet-head">
        <div>
          <div class="kicker">${tx(storeKindLabel(item.kind))}${item.kind === "ipad" ? ` · ${tx(item.condition)}` : ` · ${tx(item.color)}`}</div>
          <h2>${tx(item.name)}</h2>
        </div>
        <div class="lunch-day-total">${money(item.price)}</div>
      </header>
      <p class="lede">${tx(item.blurb)}</p>
      ${item.spec ? `<p class="kicker">${tx(item.spec)}</p>` : ""}
      ${
        apparel
          ? `<p class="lunch-section">${tx("Size")}</p>
        <div class="store-sizes">
          ${STORE_SIZES.map((code) => {
            const n = storeSizeStock(item, code);
            const on = size === code;
            return `
            <button type="button" class="store-size ${on ? "is-on" : ""}" data-size="${code}" ${n ? "" : "disabled"}>
              ${tx(STORE_SIZE_LABEL[code])}
              <span>${n ? n : tx("Sold out")}</span>
            </button>`;
          }).join("")}
        </div>`
          : `<p class="kicker">${remaining} ${tx("On hand")}</p>`
      }
      <div class="actions" style="margin-top:16px">
        <button type="button" class="btn" id="store-add" ${out || (apparel && !size) ? "disabled" : ""}>${tx("Add to bag")}</button>
        <a class="btn ghost" href="#/store">${tx("Keep shopping")}</a>
      </div>
    </article>
    ${storeDock()}
  `;
  view.querySelectorAll("[data-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.storeSize[item.id] = btn.dataset.size;
      state.notice = "";
      storeItemView(item.id);
    });
  });
  document.getElementById("store-add")?.addEventListener("click", () => {
    if (addStoreItem(item.id, apparel ? size : "")) storeItemView(item.id);
    else storeItemView(item.id);
  });
}

function storeCartView() {
  const lines = storeLines();
  paintChrome("store");
  setCrumbs(storeCrumbs([{ label: "Your bag", href: "#/store/cart" }]));
  if (!lines.length) {
    view.innerHTML = `
      ${notice()}
      <div class="hero">
        <div>
          <h1>${tx("Bag is empty")}</h1>
          <p class="lede">${tx("Spirit wear and retired classroom iPads. Pickup at the office window.")}</p>
        </div>
        <a class="btn" href="#/store">${tx("Keep shopping")}</a>
      </div>`;
    return;
  }
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Your bag")}</h1>
        <p class="lede">${tx("Pickup at the office")} · ${tx("Tue & Thu 3:15–3:45")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(storeCartTotal())}</div><div class="kicker">${tx("Due")}</div></div>
      </div>
    </div>
    <section class="card panel">
      ${lines
        .map((line) => {
          const item = storeProduct(line.productId);
          if (!item) return "";
          const cap = item.kind === "ipad" ? storeOnHand(item) : storeSizeStock(item, line.size);
          return `
        <div class="lunch-row">
          <div class="title-block">
            <strong>${storeLineLabel(line)}</strong>
            <span class="kicker">${money(item.price)} ${tx("each")}</span>
          </div>
          <span class="lunch-price">${money(item.price * line.qty)}</span>
          <div class="qty">
            <button type="button" class="qty-btn" data-store-qty="${line.productId}" data-size="${line.size || ""}" data-delta="-1">−</button>
            <span class="qty-n">${line.qty}</span>
            <button type="button" class="qty-btn add" data-store-qty="${line.productId}" data-size="${line.size || ""}" data-delta="1" ${line.qty >= cap ? "disabled" : ""}>+</button>
          </div>
        </div>`;
        })
        .join("")}
    </section>
    <div class="actions">
      <a class="btn ghost" href="#/store">${tx("Keep shopping")}</a>
      <a class="btn" href="#/store/pay">${tx("Check out")} · ${money(storeCartTotal())}</a>
    </div>
  `;
  view.querySelectorAll("[data-store-qty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.storeQty;
      const size = btn.dataset.size || "";
      setStoreQty(id, size, storeLineQty(id, size) + Number(btn.dataset.delta));
      storeCartView();
    });
  });
}

function storePayView() {
  if (!storeCartCount()) {
    location.hash = "#/store/cart";
    return storeCartView();
  }
  paintChrome("store");
  setCrumbs(
    storeCrumbs([
      { label: "Your bag", href: "#/store/cart" },
      { label: "Pay", href: "#/store/pay" },
    ])
  );
  const method = state.storePay || "card";
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Pay")}</h1>
        <p class="lede">${tx("Demo checkout — Harbor does not charge a real card. Pickup stays at the office.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(storeCartTotal())}</div><div class="kicker">${people[state.role].name}</div></div>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px">
      <h2>${tx("Payment method")}</h2>
      <div class="pay-methods">
        <button type="button" class="pay-choice ${method === "apple" ? "is-on" : ""}" data-pay="apple">${payChoiceLabel("apple", "Apple Pay")}</button>
        <button type="button" class="pay-choice ${method === "google" ? "is-on" : ""}" data-pay="google">${payChoiceLabel("google", "Google Pay")}</button>
        <button type="button" class="pay-choice ${method === "card" ? "is-on" : ""}" data-pay="card">${tx("Credit card")}</button>
        <button type="button" class="pay-choice ${method === "pickup" ? "is-on" : ""}" data-pay="pickup">${tx("Pay at pickup")}</button>
      </div>
      ${
        method === "card"
          ? `<form id="card-form" class="card-form">
              <div class="field"><label for="card-name">${tx("Name on card")}</label><input id="card-name" autocomplete="cc-name" value="${people[state.role].name}" required /></div>
              <div class="field"><label for="card-number">${tx("Card number")}</label><input id="card-number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required /></div>
              <div class="card-grid">
                <div class="field"><label for="card-exp">${tx("Expiry")}</label><input id="card-exp" placeholder="MM/YY" autocomplete="cc-exp" required /></div>
                <div class="field"><label for="card-cvc">${tx("CVC")}</label><input id="card-cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" required /></div>
              </div>
              <button class="btn" type="submit">${tx("Pay")} ${money(storeCartTotal())}</button>
            </form>`
          : method === "pickup"
            ? `<p class="lede" style="margin:12px 0">${tx("Pay cash or card at the office window. We’ll hold the bag under your name.")}</p>
               <button class="btn" type="button" id="pay-now">${tx("Reserve for pickup")}</button>`
            : `<p class="lede" style="margin:12px 0">${tx("Opens the wallet on a phone. In this demo it confirms without leaving Harbor.")}</p>
               <button class="btn pay-wallet ${method === "apple" ? "apple" : "google"}" type="button" id="pay-now">${payMark(method, 16)}${method === "apple" ? tx("Pay with Apple Pay") : tx("Pay with Google Pay")}</button>`
      }
    </section>
  `;
  view.querySelectorAll("[data-pay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.storePay = btn.dataset.pay;
      storePayView();
    });
  });
  document.getElementById("card-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const number = (document.getElementById("card-number").value || "").replace(/\D/g, "");
    const exp = (document.getElementById("card-exp").value || "").trim();
    const cvc = (document.getElementById("card-cvc").value || "").replace(/\D/g, "");
    if (number.length < 13 || number.length > 19 || !/^\d{2}\/\d{2}$/.test(exp) || cvc.length < 3) {
      state.notice = tx("Check the card number, expiry, and CVC. Demo cards like 4242 4242 4242 4242 work.");
      storePayView();
      return;
    }
    completeStorePay("card", number.slice(-4));
  });
  document.getElementById("pay-now")?.addEventListener("click", () => completeStorePay(method));
}

function completeStorePay(method, last4) {
  const lines = storeLines();
  for (const line of lines) {
    const item = storeProduct(line.productId);
    const cap = item?.kind === "ipad" ? storeOnHand(item) : storeSizeStock(item, line.size);
    if (!item || line.qty > cap) {
      state.notice = tx("That size is sold out.");
      storeCartView();
      return;
    }
  }
  const snapshot = lines.map((line) => {
    const item = storeProduct(line.productId);
    takeStoreStock(line.productId, line.size, line.qty);
    return {
      productId: line.productId,
      name: item.name,
      color: item.color,
      size: line.size || "",
      qty: line.qty,
      price: item.price,
    };
  });
  const order = {
    id: "so" + Date.now(),
    buyer: people[state.role].name,
    buyerRole: state.role,
    family: state.role === "parent" ? "bowser" : "",
    method,
    last4: last4 || "",
    total: snapshot.reduce((sum, line) => sum + line.price * line.qty, 0),
    paidAt: "Just now",
    pickup: "waiting",
    lines: snapshot,
  };
  state.storeOrders.unshift(order);
  state.storeCart[state.role] = [];
  state.storeReceipt = order.id;
  state.notice = "";
  location.hash = "#/store/receipt";
  render();
}

function storeReceiptView() {
  const order = state.storeOrders.find((row) => row.id === state.storeReceipt) || myStoreOrders()[0];
  paintChrome("store");
  setCrumbs(storeCrumbs([{ label: "Receipt", href: "#/store/receipt" }]));
  if (!order) {
    location.hash = "#/store";
    return storeFrontView();
  }
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("You’re on the pickup list.")}</h1>
        <p class="lede">${tx("Pickup at the office")} · ${tx("Tue & Thu 3:15–3:45")} · ${storePayLabel(order.method, order.last4)}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(order.total)}</div><div class="kicker">${order.paidAt}</div></div>
      </div>
    </div>
    <section class="card panel">
      ${order.lines
        .map(
          (line) => `
        <div class="lunch-row">
          <div class="title-block">
            <strong>${storeLineLabel(line)}</strong>
            <span class="kicker">${line.qty} × ${money(line.price)}</span>
          </div>
          <span class="lunch-price">${money(line.price * line.qty)}</span>
        </div>`
        )
        .join("")}
    </section>
    <div class="actions">
      <a class="btn" href="#/store">${tx("Keep shopping")}</a>
    </div>
  `;
}

function adminStore() {
  if (state.role !== "admin") {
    if (isParentRole()) return sendParentHome();
    location.hash = "#/store";
    return storeFrontView();
  }
  paintChrome("store");
  setCrumbs(crumbsWithHub("store", { label: "Store", href: "#/admin/store" }));
  const waiting = waitingStorePickups();
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("School store")}</h1>
        <p class="lede">${tx("Inventory lives with the office for now. Later, Grade 7–8 store captains will use a student account instead of this board.")}</p>
      </div>
      <a class="btn ghost" href="#/store">${tx("View shop")}</a>
    </div>
    <section class="metrics">
      <div class="card metric"><div class="metric-label">${tx("Waiting for pickup")}</div><div class="metric-value">${waiting.length}</div><div class="metric-hint">${tx("Office window")}</div></div>
      <div class="card metric"><div class="metric-label">${tx("On hand")}</div><div class="metric-value">${state.storeCatalog.reduce((sum, item) => sum + storeOnHand(item), 0)}</div><div class="metric-hint">${tx("Pieces and iPads")}</div></div>
      <div class="card metric"><div class="metric-label">${tx("Low stock")}</div><div class="metric-value">${state.storeCatalog.filter(storeLow).length}</div><div class="metric-hint">${tx("Needs a restock")}</div></div>
    </section>
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx("Inventory")}</h2>
        <span class="kicker">${state.storeCatalog.length}</span>
      </div>
      ${state.storeCatalog
        .map((item) => {
          const n = storeOnHand(item);
          return `
        <div class="store-admin">
          <div class="store-admin-head">
            ${storeSwatch(item)}
            <div class="title-block">
              <strong>${tx(item.name)} · ${tx(item.color)}</strong>
              <span class="kicker">${money(item.price)} · ${n} ${tx("On hand")}${storeLow(item) ? ` · ${tx("Low stock")}` : ""}</span>
            </div>
            ${item.listed ? pill("Listed") : pill("Hidden", "amber")}
            <button type="button" class="btn ghost" data-store-list="${item.id}">${item.listed ? tx("Hide from shop") : tx("Show in shop")}</button>
          </div>
          ${
            item.kind === "ipad"
              ? `<div class="qty">
                  <button type="button" class="qty-btn" data-ipad-qty="${item.id}" data-delta="-1">−</button>
                  <span class="qty-n">${item.qty}</span>
                  <button type="button" class="qty-btn add" data-ipad-qty="${item.id}" data-delta="1">+</button>
                </div>`
              : `<div class="store-sizes is-admin">
                  ${STORE_SIZES.map(
                    (code) => `
                    <label class="store-size-edit">
                      <span>${tx(STORE_SIZE_LABEL[code])}</span>
                      <input type="number" min="0" value="${item.stock[code] || 0}" data-stock="${item.id}" data-size="${code}" />
                    </label>`
                  ).join("")}
                </div>`
          }
        </div>`;
        })
        .join("")}
    </section>
    <section class="card panel">
      <div class="widget-head">
        <h2>${tx("Orders")}</h2>
        <span class="kicker">${state.storeOrders.length}</span>
      </div>
      ${storeOrdersPanel(state.storeOrders, { staff: true })}
    </section>
    <aside class="notes">
      <h3>Harbor AI</h3>
      ${tx("A student-manager login is the next step — older students run stock and pickup without seeing attendance or family messages.")}
    </aside>
  `;
  view.querySelectorAll("[data-store-list]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = storeProduct(btn.dataset.storeList);
      if (item) item.listed = !item.listed;
      adminStore();
    });
  });
  view.querySelectorAll("[data-ipad-qty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = storeProduct(btn.dataset.ipadQty);
      if (!item) return;
      item.qty = Math.max(0, (item.qty || 0) + Number(btn.dataset.delta));
      adminStore();
    });
  });
  view.querySelectorAll("[data-stock]").forEach((input) => {
    input.addEventListener("change", () => {
      const item = storeProduct(input.dataset.stock);
      if (!item.stock) item.stock = {};
      item.stock[input.dataset.size] = Math.max(0, Number(input.value) || 0);
      adminStore();
    });
  });
  bindStorePickups(adminStore);
}

function storeRoute(parts) {
  if (parts[0] === "admin" && parts[1] === "store") return adminStore();
  if (parts[1] === "item") return storeItemView(parts[2]);
  if (parts[1] === "cart") return storeCartView();
  if (parts[1] === "pay") return storePayView();
  if (parts[1] === "receipt") return storeReceiptView();
  return storeFrontView();
}

function parentKids() {
  return state.role === "parent" ? students.filter((s) => ["maya", "noah", "samira"].includes(s.id)) : [];
}

function ensureFundSheetDraft(campaign) {
  const left = fundTicketsLeft(campaign);
  const hint = parentKids()[0] ? `${parentKids()[0].short} · ${parentKids()[0].grade}` : child()?.short || "";
  if (!state.fundDraft || state.fundDraft.campaignId !== campaign.id || state.fundDraft.kind !== "sheet") {
    state.fundDraft = {
      kind: "sheet",
      campaignId: campaign.id,
      sellerName: people[state.role].name,
      ageOk: false,
      rows: [emptyFundRow(hint)],
    };
  }
  if (!Array.isArray(state.fundDraft.rows) || !state.fundDraft.rows.length) {
    state.fundDraft.rows = [emptyFundRow(hint)];
  }
  if (state.fundDraft.rows.length > left && left > 0) {
    state.fundDraft.rows = state.fundDraft.rows.slice(0, left);
  }
  return state.fundDraft;
}

function ensureFundBuyDraft(campaign) {
  const left = fundTicketsLeft(campaign);
  const hint = parentKids()[0] ? `${parentKids()[0].short} · ${parentKids()[0].grade}` : child()?.short || "";
  if (!state.fundBuyDraft || state.fundBuyDraft.campaignId !== campaign.id) {
    state.fundBuyDraft = {
      kind: "self-buy",
      campaignId: campaign.id,
      buyerName: people[state.role].name,
      studentClass: hint,
      phone: "",
      ageOk: false,
      qty: Math.min(1, left),
    };
  }
  state.fundBuyDraft.qty = left ? Math.min(Math.max(1, Number(state.fundBuyDraft.qty) || 1), left) : 0;
  return state.fundBuyDraft;
}

function readFundSheetRowsFromDom() {
  return [...view.querySelectorAll(".fund-order-row")].map((row) => ({
    buyerName: (row.querySelector("[data-field='buyerName']")?.value || "").trim(),
    studentClass: (row.querySelector("[data-field='studentClass']")?.value || "").trim(),
    phone: (row.querySelector("[data-field='phone']")?.value || "").trim(),
  }));
}

function fundraiseListView() {
  paintChrome("fundraise");
  setCrumbs(fundCrumbs());
  const campaigns = state.fundCampaigns;
  const orders = myFundOrders();
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Fundraise")}</h1>
        <p class="lede">${tx("Collect ticket orders for school campaigns — digitize the paper order form, then pay online or drop off cash or cheques.")}</p>
      </div>
      ${
        state.role === "admin"
          ? `<a class="btn ghost" href="#/fundraise/banking">${tx("Payment accounts")}</a>`
          : ""
      }
    </div>
    <section class="card panel">
      ${
        campaigns.length
          ? campaigns
              .map((c) => {
                const left = fundTicketsLeft(c);
                const dest = fundPayDestination(c);
                return `
            <a class="list-row ${c.unread ? "is-new" : ""}" href="#/fundraise/${c.id}">
              <div class="title-block">
                <span class="kicker">${tx(c.organizer)} · ${tx(c.season || "")}</span>
                <strong>${tx(c.title)}</strong>
                <span class="kicker">${money(c.ticketPrice)} ${tx("per ticket")} · ${left} ${tx("left of")} ${c.ticketCap}</span>
              </div>
              ${pill(fundAccountLabel(dest))}
              ${c.unread ? pill("New", "risk") : left === 0 ? pill("Sold out", "amber") : ""}
            </a>`;
              })
              .join("")
          : `<p class="doc-empty">${tx("No open campaigns right now.")}</p>`
      }
    </section>
    ${
      orders.length
        ? `<section class="card panel" style="margin-top:16px">
        <div class="widget-head"><h2>${tx("Your submitted forms")}</h2><span class="kicker">${orders.length}</span></div>
        ${orders
          .map((order) => {
            const dest = fundBankAccount(order.payDestination) || fundPayDestination({ payDestination: order.payDestination });
            const qty = order.rows?.length || order.qty || 0;
            return `
          <a class="list-row" href="#/fundraise/${order.campaignId}/receipt">
            <div class="title-block">
              <span class="kicker">${tx(order.campaignTitle)} · ${order.paidAt}</span>
              <strong>${qty} ${tx("tickets")} · ${money(order.total)}</strong>
              <span class="kicker">${order.kind === "self-buy" ? tx("Self purchase") : tx("Order form")} · ${tx("To")} ${tx(fundAccountLabel(dest))} · ${storePayLabel(order.method, order.last4)}</span>
            </div>
            ${pill(order.kind === "self-buy" ? tx("Secondary") : tx("Submitted"))}
          </a>`;
          })
          .join("")}
      </section>`
        : ""
    }
  `;
}

function fundraiseCampaignView(id) {
  const campaign = fundCampaign(id);
  if (!campaign) {
    location.hash = "#/fundraise";
    return fundraiseListView();
  }
  campaign.unread = false;
  markAlertsFor(campaign.id);
  paintChrome("fundraise");
  setCrumbs(fundCrumbs([{ label: campaign.title, href: `#/fundraise/${campaign.id}` }]));
  const left = fundTicketsLeft(campaign);
  const dest = fundPayDestination(campaign);
  const soldPct = Math.min(100, Math.round(((campaign.ticketsSold || 0) / campaign.ticketCap) * 100));
  const canOrganize = state.role === "admin";
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx(campaign.title)}</h1>
        <p class="lede">${tx(campaign.body)}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(campaign.ticketPrice)}</div><div class="kicker">${tx("Per ticket")}</div></div>
        <div><div class="num">${left}</div><div class="kicker">${tx("Tickets left")}</div></div>
      </div>
    </div>
    <section class="card panel fund-panel">
      <div class="fund-meter" aria-hidden="true"><span style="width:${soldPct}%"></span></div>
      <p class="kicker fund-meter-label">${campaign.ticketsSold} ${tx("sold")} · ${campaign.ticketCap} ${tx("cap")} · ${tx("Must be")} ${campaign.ageMin}+</p>
      <div class="fund-facts">
        <div class="fund-fact"><span class="kicker">${tx("Organizer")}</span><strong>${tx(campaign.organizer)}</strong></div>
        <div class="fund-fact"><span class="kicker">${tx("Sales window")}</span><strong>${tx(campaign.sellBy)}</strong></div>
        <div class="fund-fact"><span class="kicker">${tx("Draws")}</span><strong>${tx(campaign.draws)}</strong></div>
        <div class="fund-fact"><span class="kicker">${tx("Sheets go to")}</span><strong>${tx(dest.label)}</strong></div>
      </div>
      ${campaign.license ? `<p class="kicker" style="margin-top:12px">${tx("License")} · ${campaign.license}</p>` : ""}
      <p class="lede" style="margin-top:12px">${tx(campaign.drawNote)}</p>
      <p class="lede">${tx(campaign.studentPerk)}</p>
      <p class="lede">${tx(campaign.dropOffNote || "")}</p>
      <h2 style="margin-top:18px">${tx("Where the money goes")}</h2>
      <ul class="fund-goals">
        ${campaign.goals.map((g) => `<li>${tx(g)}</li>`).join("")}
      </ul>
      ${
        canOrganize
          ? `<div class="fund-organize">
              <h2>${tx("Organizer setting")}</h2>
              <p class="lede">${tx("Choose which school payment account receives online payments and drop-offs for this campaign.")}</p>
              <div class="pay-methods" role="group" aria-label="${tx("Payment destination")}">
                ${fundBankAccounts()
                  .map(
                    (d) => `
                  <button type="button" class="pay-choice ${campaign.payDestination === d.id ? "is-on" : ""}" data-fund-dest="${d.id}">${tx(d.label)}</button>`
                  )
                  .join("")}
              </div>
              <p class="kicker">${tx(dest.hint || "")}${dest.bankName ? ` · ${dest.bankName} ${dest.accountNumber || ""}` : ""}</p>
              <p class="fund-secondary"><a href="#/fundraise/banking">${tx("Manage payment accounts")}</a></p>
            </div>`
          : `<p class="kicker" style="margin-top:12px">${tx("Payments go to")} ${tx(fundAccountLabel(dest))}. ${tx(dest.hint || "")}</p>`
      }
      <div class="actions" style="margin-top:16px">
        ${
          left
            ? `<a class="btn" href="#/fundraise/${campaign.id}/orders">${tx("Enter order form")}</a>`
            : `<button class="btn" type="button" disabled>${tx("Sold out")}</button>`
        }
        <a class="btn ghost" href="#/fundraise">${tx("All campaigns")}</a>
      </div>
      ${
        left
          ? `<p class="fund-secondary">
              <a href="#/fundraise/${campaign.id}/buy">${tx("Someone buying from you? Enter a single ticket purchase")}</a>
            </p>`
          : ""
      }
    </section>
  `;
  view.querySelectorAll("[data-fund-dest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      campaign.payDestination = btn.dataset.fundDest;
      state.notice = txf("Destination set to {name}.", { name: tx(fundAccountLabel(fundPayDestination(campaign))) });
      fundraiseCampaignView(campaign.id);
    });
  });
}

function fundOrderRowHtml(row, index, canRemove) {
  return `
    <div class="fund-order-row" data-row="${index}">
      <div class="fund-order-row-head">
        <strong>${tx("Ticket")} ${index + 1}</strong>
        ${canRemove ? `<button type="button" class="btn ghost fund-row-remove" data-remove-row="${index}">${tx("Remove")}</button>` : ""}
      </div>
      <div class="field">
        <label for="fund-buyer-${index}">${tx("Name")}</label>
        <input id="fund-buyer-${index}" data-field="buyerName" value="${row.buyerName || ""}" autocomplete="name" placeholder="${tx("Participant full name")}" required />
      </div>
      <div class="field">
        <label for="fund-student-${index}">${tx("Student name and class / grade")}</label>
        <input id="fund-student-${index}" data-field="studentClass" value="${row.studentClass || ""}" list="fund-student-suggestions" placeholder="${tx("e.g. Maya · Grade 4")}" required />
      </div>
      <div class="field">
        <label for="fund-phone-${index}">${tx("Phone number")}</label>
        <input id="fund-phone-${index}" data-field="phone" value="${row.phone || ""}" inputmode="tel" autocomplete="tel" placeholder="${tx("Mobile or home")}" required />
      </div>
    </div>`;
}

function fundraiseOrdersView(id) {
  const campaign = fundCampaign(id);
  if (!campaign) {
    location.hash = "#/fundraise";
    return fundraiseListView();
  }
  const left = fundTicketsLeft(campaign);
  if (!left) {
    state.notice = tx("This campaign is sold out.");
    location.hash = `#/fundraise/${campaign.id}`;
    return fundraiseCampaignView(campaign.id);
  }
  const draft = ensureFundSheetDraft(campaign);
  const kids = parentKids();
  const dest = fundPayDestination(campaign);
  const total = fundSheetTotal(draft, campaign);
  paintChrome("fundraise");
  setCrumbs(
    fundCrumbs([
      { label: campaign.title, href: `#/fundraise/${campaign.id}` },
      { label: "Order form", href: `#/fundraise/${campaign.id}/orders` },
    ])
  );
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Bon de commande")}</h1>
        <p class="lede">${tx(campaign.title)} · ${tx("Order form for ticket sales")} · ${money(campaign.ticketPrice)} ${tx("each")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${draft.rows.length}</div><div class="kicker">${tx("Tickets on this sheet")}</div></div>
        <div><div class="num">${money(total)}</div><div class="kicker">${tx("Amount due")}</div></div>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px">
      <form id="fund-orders-form">
        <div class="field">
          <label for="fund-seller">${tx("Seller parent")}</label>
          <input id="fund-seller" value="${draft.sellerName || ""}" required autocomplete="name" />
        </div>
        <label class="fund-check">
          <input type="checkbox" id="fund-age" ${draft.ageOk ? "checked" : ""} />
          <span>${txf("I confirm every participant listed is {age} or older.", { age: String(campaign.ageMin) })}</span>
        </label>
        <p class="kicker">${tx("Add one row per ticket — same fields as the paper form.")} · ${left} ${tx("left schoolwide")}</p>
        <div id="fund-order-rows">
          ${draft.rows.map((row, i) => fundOrderRowHtml(row, i, draft.rows.length > 1)).join("")}
        </div>
        ${
          kids.length
            ? `<datalist id="fund-student-suggestions">${kids
                .map((s) => `<option value="${s.short} · ${s.grade}"></option>`)
                .join("")}</datalist>`
            : ""
        }
        <div class="actions" style="margin-top:8px">
          <button type="button" class="btn ghost" id="fund-add-row" ${draft.rows.length >= left ? "disabled" : ""}>${tx("Add ticket row")}</button>
        </div>
        <div class="fund-dest-banner" style="margin-top:16px">
          <span class="kicker">${tx("Next step")}</span>
          <strong>${tx("Pay online or drop off")} · ${tx(fundAccountLabel(dest))}</strong>
          <span class="kicker">${tx(campaign.dropOffNote)}</span>
        </div>
        <div class="actions" style="margin-top:16px">
          <button class="btn" type="submit">${tx("Continue to pay")} · ${draft.rows.length} ${tx("tickets")}</button>
          <a class="btn ghost" href="#/fundraise/${campaign.id}">${tx("Back")}</a>
        </div>
      </form>
    </section>
  `;

  const persistDom = () => {
    draft.sellerName = (document.getElementById("fund-seller")?.value || draft.sellerName || "").trim();
    draft.ageOk = Boolean(document.getElementById("fund-age")?.checked);
    draft.rows = readFundSheetRowsFromDom();
  };
  document.getElementById("fund-age")?.addEventListener("change", (e) => {
    draft.ageOk = e.target.checked;
  });
  document.getElementById("fund-add-row")?.addEventListener("click", () => {
    persistDom();
    if (draft.rows.length >= left) return;
    const hint = kids[0] ? `${kids[0].short} · ${kids[0].grade}` : "";
    draft.rows.push(emptyFundRow(hint));
    fundraiseOrdersView(campaign.id);
  });
  view.querySelectorAll("[data-remove-row]").forEach((btn) => {
    btn.addEventListener("click", () => {
      persistDom();
      const idx = Number(btn.dataset.removeRow);
      if (draft.rows.length <= 1) return;
      draft.rows.splice(idx, 1);
      fundraiseOrdersView(campaign.id);
    });
  });
  document.getElementById("fund-orders-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    persistDom();
    const sellerName = draft.sellerName;
    if (!sellerName) {
      state.notice = tx("Add the seller parent’s name.");
      fundraiseOrdersView(campaign.id);
      return;
    }
    if (!draft.ageOk) {
      state.notice = txf("Confirm every participant is {age} or older.", { age: String(campaign.ageMin) });
      fundraiseOrdersView(campaign.id);
      return;
    }
    if (!draft.rows.length) {
      state.notice = tx("Add at least one ticket row.");
      fundraiseOrdersView(campaign.id);
      return;
    }
    if (draft.rows.some((row) => !row.buyerName || !row.studentClass || !row.phone)) {
      state.notice = tx("Each ticket needs a name, student + class/grade, and phone.");
      fundraiseOrdersView(campaign.id);
      return;
    }
    if (draft.rows.length > fundTicketsLeft(campaign)) {
      state.notice = tx("Not enough tickets left.");
      fundraiseOrdersView(campaign.id);
      return;
    }
    state.fundPendingPay = {
      kind: "sheet",
      campaignId: campaign.id,
      sellerName: draft.sellerName,
      rows: draft.rows.map((row) => ({ ...row })),
    };
    state.notice = "";
    location.hash = `#/fundraise/${campaign.id}/pay`;
    render();
  });
}

function completeFundPending(campaign, method, last4) {
  const pending = state.fundPendingPay;
  if (!pending || pending.campaignId !== campaign.id) {
    location.hash = `#/fundraise/${campaign.id}/orders`;
    return fundraiseOrdersView(campaign.id);
  }
  const rows = (pending.rows || []).map((row) => ({ ...row }));
  if (!rows.length || rows.length > fundTicketsLeft(campaign)) {
    state.notice = tx("Not enough tickets left.");
    fundraiseOrdersView(campaign.id);
    return;
  }
  campaign.ticketsSold += rows.length;
  const dest = fundPayDestination(campaign);
  const order = {
    id: "fo" + Date.now(),
    kind: pending.kind || "sheet",
    campaignId: campaign.id,
    campaignTitle: campaign.title,
    sellerName: pending.sellerName || people[state.role].name,
    sellerRole: state.role,
    family: state.role === "parent" ? "bowser" : "",
    rows,
    qty: rows.length,
    ticketPrice: campaign.ticketPrice,
    total: rows.length * campaign.ticketPrice,
    method,
    last4: last4 || "",
    payDestination: dest.id,
    paidAt: "Just now",
  };
  state.fundOrders.unshift(order);
  state.fundDraft = null;
  state.fundBuyDraft = null;
  state.fundPendingPay = null;
  state.fundReceipt = order.id;
  state.notice = "";
  location.hash = `#/fundraise/${campaign.id}/receipt`;
  render();
}

function fundraiseBuyView(id) {
  // Secondary path: someone buying a ticket through a parent (not the main seller sheet).
  const campaign = fundCampaign(id);
  if (!campaign) {
    location.hash = "#/fundraise";
    return fundraiseListView();
  }
  const left = fundTicketsLeft(campaign);
  if (!left) {
    state.notice = tx("This campaign is sold out.");
    location.hash = `#/fundraise/${campaign.id}`;
    return fundraiseCampaignView(campaign.id);
  }
  const draft = ensureFundBuyDraft(campaign);
  const kids = parentKids();
  const dest = fundPayDestination(campaign);
  paintChrome("fundraise");
  setCrumbs(
    fundCrumbs([
      { label: campaign.title, href: `#/fundraise/${campaign.id}` },
      { label: "Single purchase", href: `#/fundraise/${campaign.id}/buy` },
    ])
  );
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Single ticket purchase")}</h1>
        <p class="lede">${tx("Secondary path — for someone buying through you. Most families should use the order form instead.")}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(campaign.ticketPrice * draft.qty)}</div><div class="kicker">${tx("Amount due")}</div></div>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px">
      <form id="fund-buy-form">
        <div class="field">
          <label for="fund-buyer">${tx("Name")}</label>
          <input id="fund-buyer" value="${draft.buyerName || ""}" required autocomplete="name" />
        </div>
        <div class="field">
          <label for="fund-student">${tx("Student name and class / grade")}</label>
          <input id="fund-student" value="${draft.studentClass || ""}" list="fund-student-suggestions" required />
        </div>
        <div class="field">
          <label for="fund-phone">${tx("Phone number")}</label>
          <input id="fund-phone" value="${draft.phone || ""}" inputmode="tel" autocomplete="tel" required />
        </div>
        <label class="fund-check">
          <input type="checkbox" id="fund-age" ${draft.ageOk ? "checked" : ""} />
          <span>${txf("I confirm I am {age} or older.", { age: String(campaign.ageMin) })}</span>
        </label>
        <div class="field">
          <label>${tx("Number of tickets")}</label>
          <div class="qty" style="justify-content:flex-start">
            <button type="button" class="qty-btn" id="fund-qty-minus" ${draft.qty <= 1 ? "disabled" : ""}>−</button>
            <span class="qty-n">${draft.qty}</span>
            <button type="button" class="qty-btn add" id="fund-qty-plus" ${draft.qty >= left ? "disabled" : ""}>+</button>
          </div>
        </div>
        ${
          kids.length
            ? `<datalist id="fund-student-suggestions">${kids
                .map((s) => `<option value="${s.short} · ${s.grade}"></option>`)
                .join("")}</datalist>`
            : ""
        }
        <div class="fund-dest-banner" style="margin-top:12px">
          <span class="kicker">${tx("Next step")}</span>
          <strong>${tx("Pay online or drop off")} · ${tx(fundAccountLabel(dest))}</strong>
          <span class="kicker">${tx(campaign.dropOffNote)}</span>
        </div>
        <div class="actions" style="margin-top:16px">
          <button class="btn" type="submit">${tx("Continue to pay")} · ${money(campaign.ticketPrice * draft.qty)}</button>
          <a class="btn ghost" href="#/fundraise/${campaign.id}/orders">${tx("Use full order form")}</a>
        </div>
      </form>
    </section>
  `;
  document.getElementById("fund-qty-minus")?.addEventListener("click", () => {
    draft.buyerName = document.getElementById("fund-buyer").value;
    draft.studentClass = document.getElementById("fund-student").value;
    draft.phone = document.getElementById("fund-phone").value;
    draft.ageOk = document.getElementById("fund-age").checked;
    draft.qty = Math.max(1, draft.qty - 1);
    fundraiseBuyView(campaign.id);
  });
  document.getElementById("fund-qty-plus")?.addEventListener("click", () => {
    draft.buyerName = document.getElementById("fund-buyer").value;
    draft.studentClass = document.getElementById("fund-student").value;
    draft.phone = document.getElementById("fund-phone").value;
    draft.ageOk = document.getElementById("fund-age").checked;
    draft.qty = Math.min(left, draft.qty + 1);
    fundraiseBuyView(campaign.id);
  });
  document.getElementById("fund-buy-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const buyerName = (document.getElementById("fund-buyer").value || "").trim();
    const studentClass = (document.getElementById("fund-student").value || "").trim();
    const phone = (document.getElementById("fund-phone").value || "").trim();
    const ageOk = document.getElementById("fund-age").checked;
    if (!buyerName || !studentClass || !phone) {
      state.notice = tx("Each ticket needs a name, student + class/grade, and phone.");
      fundraiseBuyView(campaign.id);
      return;
    }
    if (!ageOk) {
      state.notice = txf("You must confirm you are {age} or older.", { age: String(campaign.ageMin) });
      fundraiseBuyView(campaign.id);
      return;
    }
    if (draft.qty > fundTicketsLeft(campaign)) {
      state.notice = tx("Not enough tickets left.");
      fundraiseBuyView(campaign.id);
      return;
    }
    const rows = Array.from({ length: draft.qty }, () => ({ buyerName, studentClass, phone }));
    state.fundPendingPay = {
      kind: "self-buy",
      campaignId: campaign.id,
      sellerName: people[state.role].name,
      rows,
    };
    state.notice = "";
    location.hash = `#/fundraise/${campaign.id}/pay`;
    render();
  });
}

function fundraisePayView(id) {
  const campaign = fundCampaign(id);
  const pending = state.fundPendingPay;
  if (!campaign || !pending || pending.campaignId !== campaign.id || !pending.rows?.length) {
    location.hash = `#/fundraise/${id || "loto500"}/orders`;
    return fundraiseOrdersView(id || "loto500");
  }
  if (pending.rows.length > fundTicketsLeft(campaign)) {
    state.notice = tx("Not enough tickets left.");
    location.hash = `#/fundraise/${campaign.id}/orders`;
    return fundraiseOrdersView(campaign.id);
  }
  const dest = fundPayDestination(campaign);
  const total = pending.rows.length * campaign.ticketPrice;
  const method = state.fundPay || "card";
  const backHref =
    pending.kind === "self-buy" ? `#/fundraise/${campaign.id}/buy` : `#/fundraise/${campaign.id}/orders`;
  paintChrome("fundraise");
  setCrumbs(
    fundCrumbs([
      { label: campaign.title, href: `#/fundraise/${campaign.id}` },
      {
        label: pending.kind === "self-buy" ? "Single purchase" : "Order form",
        href: backHref,
      },
      { label: "Pay", href: `#/fundraise/${campaign.id}/pay` },
    ])
  );
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("Pay")}</h1>
        <p class="lede">${txf("Demo checkout — Harbor does not charge a real card. Online pay and drop-off both credit {dest}.", { dest: tx(fundAccountLabel(dest)) })}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(total)}</div><div class="kicker">${pending.rows.length} ${tx("tickets")}</div></div>
      </div>
    </div>
    <section class="card panel" style="padding-bottom:18px">
      <div class="fund-dest-banner">
        <span class="kicker">${tx("Payment destination")}</span>
        <strong>${tx(fundAccountLabel(dest))}</strong>
        <span class="kicker">${[dest.bankName, dest.accountNumber, dest.hint].filter(Boolean).map((x) => tx(x)).join(" · ")}</span>
      </div>
      <div class="lunch-row" style="margin-top:8px">
        <div class="title-block">
          <strong>${tx(campaign.title)}</strong>
          <span class="kicker">${pending.sellerName} · ${pending.rows.map((r) => r.buyerName).join(", ")}</span>
        </div>
        <span class="lunch-price">${money(total)}</span>
      </div>
      <h2 style="margin-top:16px">${tx("Payment method")}</h2>
      <div class="pay-methods">
        <button type="button" class="pay-choice ${method === "apple" ? "is-on" : ""}" data-fund-pay="apple">${payChoiceLabel("apple", "Apple Pay")}</button>
        <button type="button" class="pay-choice ${method === "google" ? "is-on" : ""}" data-fund-pay="google">${payChoiceLabel("google", "Google Pay")}</button>
        <button type="button" class="pay-choice ${method === "card" ? "is-on" : ""}" data-fund-pay="card">${tx("Credit card")}</button>
        <button type="button" class="pay-choice ${method === "dropoff" ? "is-on" : ""}" data-fund-pay="dropoff">${tx("Cash / cheque drop-off")}</button>
      </div>
      ${
        method === "card"
          ? `<form id="fund-card-form" class="card-form">
              <div class="field"><label for="fund-card-name">${tx("Name on card")}</label><input id="fund-card-name" autocomplete="cc-name" value="${pending.sellerName || people[state.role].name}" required /></div>
              <div class="field"><label for="fund-card-number">${tx("Card number")}</label><input id="fund-card-number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required /></div>
              <div class="card-grid">
                <div class="field"><label for="fund-card-exp">${tx("Expiry")}</label><input id="fund-card-exp" placeholder="MM/YY" autocomplete="cc-exp" required /></div>
                <div class="field"><label for="fund-card-cvc">${tx("CVC")}</label><input id="fund-card-cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" required /></div>
              </div>
              <button class="btn" type="submit">${tx("Pay")} ${money(total)} ${tx("to")} ${tx(fundAccountLabel(dest))}</button>
            </form>`
          : method === "dropoff"
            ? `<p class="lede" style="margin:12px 0">${tx(campaign.dropOffNote)}</p>
               <button class="btn" type="button" id="fund-pay-now">${tx("Confirm cash / cheque drop-off")}</button>`
            : `<p class="lede" style="margin:12px 0">${tx("Opens the wallet on a phone. In this demo it confirms without leaving Harbor.")}</p>
               <button class="btn pay-wallet ${method === "apple" ? "apple" : "google"}" type="button" id="fund-pay-now">${payMark(method, 16)}${method === "apple" ? tx("Pay with Apple Pay") : tx("Pay with Google Pay")}</button>`
      }
      <div class="actions" style="margin-top:12px">
        <a class="btn ghost" href="${backHref}">${tx("Back")}</a>
      </div>
    </section>
  `;
  view.querySelectorAll("[data-fund-pay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fundPay = btn.dataset.fundPay;
      fundraisePayView(campaign.id);
    });
  });
  document.getElementById("fund-card-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const number = (document.getElementById("fund-card-number").value || "").replace(/\D/g, "");
    const exp = (document.getElementById("fund-card-exp").value || "").trim();
    const cvc = (document.getElementById("fund-card-cvc").value || "").replace(/\D/g, "");
    if (number.length < 13 || number.length > 19 || !/^\d{2}\/\d{2}$/.test(exp) || cvc.length < 3) {
      state.notice = tx("Check the card number, expiry, and CVC. Demo cards like 4242 4242 4242 4242 work.");
      fundraisePayView(campaign.id);
      return;
    }
    completeFundPending(campaign, "card", number.slice(-4));
  });
  document.getElementById("fund-pay-now")?.addEventListener("click", () => completeFundPending(campaign, method));
}

function fundraiseReceiptView(id) {
  const campaign = fundCampaign(id);
  const order =
    state.fundOrders.find((row) => row.id === state.fundReceipt && (!id || row.campaignId === id)) ||
    myFundOrders().find((row) => row.campaignId === id) ||
    myFundOrders()[0];
  if (!order) {
    location.hash = id ? `#/fundraise/${id}` : "#/fundraise";
    return id ? fundraiseCampaignView(id) : fundraiseListView();
  }
  const dest = fundBankAccount(order.payDestination) || fundPayDestination({ payDestination: order.payDestination });
  const rows = order.rows || [];
  const paidOnline = order.method && order.method !== "dropoff";
  paintChrome("fundraise");
  setCrumbs(
    fundCrumbs([
      { label: order.campaignTitle, href: `#/fundraise/${order.campaignId}` },
      { label: "Receipt", href: `#/fundraise/${order.campaignId}/receipt` },
    ])
  );
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${paidOnline ? tx("Payment received.") : tx("Order recorded — drop off cash or cheque.")}</h1>
        <p class="lede">${txf("{pay} · {dest}", { pay: storePayLabel(order.method, order.last4), dest: tx(fundAccountLabel(dest)) })}</p>
      </div>
      <div class="stat-row">
        <div><div class="num">${money(order.total)}</div><div class="kicker">${order.paidAt}</div></div>
      </div>
    </div>
    <section class="card panel">
      <div class="lunch-row">
        <div class="title-block">
          <strong>${tx(order.campaignTitle)}</strong>
          <span class="kicker">${order.sellerName} · ${rows.length || order.qty} × ${money(order.ticketPrice)}</span>
        </div>
        <span class="lunch-price">${money(order.total)}</span>
      </div>
      <h2 style="margin-top:16px">${tx("Tickets on this sheet")}</h2>
      ${rows
        .map(
          (row, i) => `
        <div class="list-row">
          <div class="title-block">
            <span class="kicker">${tx("Ticket")} ${i + 1} · ${row.phone || ""}</span>
            <strong>${row.buyerName}</strong>
            <span class="kicker">${row.studentClass}</span>
          </div>
        </div>`
        )
        .join("")}
      <p class="kicker" style="margin-top:12px">${tx(campaign?.drawNote || "Weekly draws are posted on the school Facebook page.")}</p>
    </section>
    <div class="actions">
      <a class="btn" href="#/fundraise/${order.campaignId}/orders">${tx("Enter another form")}</a>
      <a class="btn ghost" href="#/fundraise/${order.campaignId}">${tx("Back to campaign")}</a>
    </div>
  `;
}

function fundraiseBankingView() {
  if (state.role !== "admin") {
    state.notice = tx("Only the office can manage school payment accounts.");
    location.hash = "#/";
    return state.edition === "mvp" ? mvpStaffHome() : adminHome();
  }
  paintChrome("banking");
  setCrumbs([
    boardCrumb(),
    { label: "Banking", href: "#/fundraise/banking" },
  ]);
  const accounts = fundBankAccounts();
  view.innerHTML = `
    ${notice()}
    <div class="hero">
      <div>
        <h1>${tx("School payment accounts")}</h1>
        <p class="lede">${tx("Bank accounts for cafeteria, store, fundraise, and other school expenses. Each feature can send money to one of these destinations.")}</p>
      </div>
    </div>
    <section class="card panel">
      ${
        accounts.length
          ? accounts
              .map(
                (a) => `
        <div class="list-row fund-bank-row">
          <div class="title-block">
            <span class="kicker">${tx(a.purpose || a.hint || "")}</span>
            <strong>${tx(a.label)}</strong>
            <span class="kicker">${[a.bankName, a.accountName, a.accountNumber].filter(Boolean).join(" · ")}</span>
            <span class="kicker">${tx("Transit")} ${a.transit || "—"} · ${tx("Institution")} ${a.institution || "—"}</span>
          </div>
          <div class="actions">
            <button type="button" class="btn ghost" data-edit-bank="${a.id}">${tx("Edit")}</button>
            <button type="button" class="btn ghost" data-remove-bank="${a.id}">${tx("Remove")}</button>
          </div>
        </div>`
              )
              .join("")
          : `<p class="doc-empty">${tx("No payment accounts yet. Add one for cafeteria, store, fundraise, or other expenses.")}</p>`
      }
    </section>
    <section class="card panel" style="margin-top:16px;padding-bottom:18px">
      <h2 id="fund-bank-form-title">${tx("Add payment account")}</h2>
      <form id="fund-bank-form">
        <input type="hidden" id="fund-bank-id" value="" />
        <div class="field"><label for="fund-bank-label">${tx("Display name")}</label><input id="fund-bank-label" required placeholder="${tx("Parents' Committee")}" /></div>
        <div class="field"><label for="fund-bank-purpose">${tx("Purpose / acquisition")}</label><input id="fund-bank-purpose" placeholder="${tx("Cafeteria, store, playground…")}" /></div>
        <div class="field"><label for="fund-bank-hint">${tx("Family-facing hint")}</label><input id="fund-bank-hint" placeholder="${tx("Where this payment goes")}" /></div>
        <div class="field"><label for="fund-bank-name">${tx("Bank")}</label><input id="fund-bank-name" placeholder="Scotiabank" /></div>
        <div class="field"><label for="fund-bank-account-name">${tx("Account name")}</label><input id="fund-bank-account-name" /></div>
        <div class="card-grid">
          <div class="field"><label for="fund-bank-transit">${tx("Transit")}</label><input id="fund-bank-transit" inputmode="numeric" /></div>
          <div class="field"><label for="fund-bank-institution">${tx("Institution")}</label><input id="fund-bank-institution" inputmode="numeric" /></div>
        </div>
        <div class="field"><label for="fund-bank-number">${tx("Account number")}</label><input id="fund-bank-number" placeholder="•••• 4412" /></div>
        <div class="actions">
          <button class="btn" type="submit" id="fund-bank-save">${tx("Save account")}</button>
          <button class="btn ghost" type="button" id="fund-bank-reset" hidden>${tx("Cancel edit")}</button>
        </div>
      </form>
    </section>
  `;

  const fillForm = (account) => {
    document.getElementById("fund-bank-id").value = account?.id || "";
    document.getElementById("fund-bank-label").value = account?.label || "";
    document.getElementById("fund-bank-purpose").value = account?.purpose || "";
    document.getElementById("fund-bank-hint").value = account?.hint || "";
    document.getElementById("fund-bank-name").value = account?.bankName || "";
    document.getElementById("fund-bank-account-name").value = account?.accountName || "";
    document.getElementById("fund-bank-transit").value = account?.transit || "";
    document.getElementById("fund-bank-institution").value = account?.institution || "";
    document.getElementById("fund-bank-number").value = account?.accountNumber || "";
    document.getElementById("fund-bank-form-title").textContent = account ? tx("Edit payment account") : tx("Add payment account");
    document.getElementById("fund-bank-reset").hidden = !account;
  };

  view.querySelectorAll("[data-edit-bank]").forEach((btn) => {
    btn.addEventListener("click", () => fillForm(fundBankAccount(btn.dataset.editBank)));
  });
  view.querySelectorAll("[data-remove-bank]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.removeBank;
      if (fundBankAccounts().length <= 1) {
        state.notice = tx("Keep at least one payment account.");
        fundraiseBankingView();
        return;
      }
      state.fundBankAccounts = fundBankAccounts().filter((a) => a.id !== id);
      state.fundCampaigns.forEach((c) => {
        if (c.payDestination === id) c.payDestination = state.fundBankAccounts[0].id;
      });
      state.notice = tx("Payment account removed.");
      fundraiseBankingView();
    });
  });
  document.getElementById("fund-bank-reset")?.addEventListener("click", () => fillForm(null));
  document.getElementById("fund-bank-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const existingId = document.getElementById("fund-bank-id").value;
    const label = (document.getElementById("fund-bank-label").value || "").trim();
    if (!label) {
      state.notice = tx("Add a display name for the account.");
      fundraiseBankingView();
      return;
    }
    const payload = {
      id: existingId || `bank${Date.now()}`,
      label,
      purpose: (document.getElementById("fund-bank-purpose").value || "").trim(),
      hint: (document.getElementById("fund-bank-hint").value || "").trim(),
      bankName: (document.getElementById("fund-bank-name").value || "").trim(),
      accountName: (document.getElementById("fund-bank-account-name").value || "").trim(),
      transit: (document.getElementById("fund-bank-transit").value || "").trim(),
      institution: (document.getElementById("fund-bank-institution").value || "").trim(),
      accountNumber: (document.getElementById("fund-bank-number").value || "").trim(),
    };
    const idx = state.fundBankAccounts.findIndex((a) => a.id === payload.id);
    if (idx >= 0) state.fundBankAccounts[idx] = payload;
    else state.fundBankAccounts.push(payload);
    state.notice = existingId ? tx("Payment account updated.") : tx("Payment account added.");
    fundraiseBankingView();
  });
}

function fundraiseRoute(parts) {
  const id = parts[1];
  const step = parts[2];
  if (id === "banking") return fundraiseBankingView();
  if (!id) return fundraiseListView();
  if (step === "orders") return fundraiseOrdersView(id);
  if (step === "buy") return fundraiseBuyView(id);
  if (step === "pay") return fundraisePayView(id);
  if (step === "receipt" || step === "submitted") return fundraiseReceiptView(id);
  return fundraiseCampaignView(id);
}

function setNavOpen(open) {
  document.body.classList.toggle("nav-open", open);
  const btn = document.getElementById("menu-btn");
  const scrim = document.getElementById("nav-scrim");
  if (btn) {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? tx("Close menu") : tx("Menu"));
  }
  if (scrim) {
    scrim.hidden = !open;
    scrim.setAttribute("aria-label", tx("Close menu"));
  }
}

function render() {
  setNavOpen(false);
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  if (parts[0] !== "bus") teardownBusMap();
  document.querySelector("[data-home]").setAttribute("href", homeHref());

  if (parts[0] === "ask") {
    return askView(decodeURIComponent(parts.slice(1).join("/") || ""));
  }
  if (isParentRole() && parentBlockedPath(parts)) {
    return sendParentHome();
  }
  if (parts[0] === "alerts") return alertsView();
  if (parts[0] === "scan") return scanView(parts[1]);
  if (parts[0] === "store" || (parts[0] === "admin" && parts[1] === "store")) return storeRoute(parts);
  if (parts[0] === "fundraise") {
    // Fundraise / Loto 500 is a Dream surface — deep links should land there, not bounce to MVP Events.
    if (state.edition !== "dream") {
      state.edition = "dream";
      localStorage.setItem("harborEdition", "dream");
      state.notice = tx("Opened Fundraise in Dream (Temp toggle → Dream).");
    }
    railUserForcedOpenId = state.role === "admin" ? "ops" : "buy";
    railUserCollapsedHubId = null;
    return fundraiseRoute(parts);
  }

  if (parts[0] === "configure") return mvpConfigure();
  if (parts[0] === "setup") {
    if (parts[1] === "connect") return setupConnectView();
    if (parts[1] === "roster" || parts[1] === "upload") return setupRosterWizard();
    if (parts[1] === "invites") return setupInvitesView();
    return setupView();
  }
  if (parts[0] === "claim") return claimView(parts[1] || "demo-jordan");
  if (parts[0] === "glance") {
    if (parts[1] === "preview" || parts[1] === "email") return adminGlanceView(parts[1]);
    if (parts[1] && /^\d{4}-\d{2}-\d{2}$/.test(parts[1])) {
      state.glanceWeek = parts[1];
      return adminGlanceView(parts[2] || "compose");
    }
    return adminGlanceView("compose");
  }
  if (parts[0] === "this-week") {
    // Legacy deep link: admin preview only — no parent glance page.
    if (state.role === "admin") {
      state.glancePanel = "preview";
      location.hash = "#/glance/preview";
      return adminGlanceView("preview");
    }
    state.notice = tx("Open Cafeteria, Events, or Today — Coup d’œil lands there.");
    return sendParentHome();
  }

  if (state.edition === "mvp") {
    if (parts[0] === "inbox") return mvpInbox(parts[1]);
    if (parts[0] === "schedule") return mvpSchedule();
    if (parts[0] === "events") return eventsView(parts[1]);
    if (parts[0] === "docs") return mvpDocs(parts[1]);
    if (parts[0] === "attendance" && parts[1] === "report") return attendanceReport();
    if (parts[0] === "attendance") return attendance();
    if (parts[0] === "teach" && parts[1] === "attendance") return teacherAttendance();
    if (parts[0] === "admin" && parts[1] === "attendance" && parts[2] === "trends") return attendanceTrends();
    if (parts[0] === "admin" && parts[1] === "attendance") return adminAttendance();
    if (parts[0] === "bus") return bus();
    if (parts[0] === "lunch") return lunch(parts[1]);
    if (state.role === "parent") return mvpParentHome();
    return mvpStaffHome();
  }

  // Old hub landing hashes — expand that hub in the rail and land on Today/home.
  if (DREAM_HUB_PATHS.has(parts[0])) {
    railUserForcedOpenId = parts[0];
    railUserCollapsedHubId = null;
    history.replaceState(null, "", `${location.pathname}${location.search}#/`);
    if (state.role === "teacher") return teacherHome();
    if (state.role === "admin") return adminHome();
    return parentHome();
  }

  if (state.role === "teacher") {
    if (parts[0] === "teach" && parts[1] === "attendance") return teacherAttendance();
    if (parts[0] === "calendar") return calendar();
    if (parts[0] === "events") return eventsView(parts[1]);
    if (parts[0] === "lunch") return lunch(parts[1]);
    if (parts[0] === "dismiss") return dismissView();
    if (parts[0] === "messages") return messages(parts[1]);
    if (parts[0] === "class") return classroom(parts[1]);
    return teacherHome();
  }
  if (state.role === "admin") {
    if (parts[0] === "admin" && parts[1] === "attendance" && parts[2] === "trends") return attendanceTrends();
    if (parts[0] === "admin" && parts[1] === "attendance") return adminAttendance();
    if (parts[0] === "bus") return bus();
    if (parts[0] === "dismiss") return dismissView();
    if (parts[0] === "lunch") return lunch(parts[1]);
    if (parts[0] === "calendar") return calendar();
    if (parts[0] === "events") return eventsView(parts[1]);
    return adminHome();
  }

  if (parts[0] === "attendance" && parts[1] === "report") return attendanceReport();
  if (parts[0] === "attendance") return attendance();
  if (parts[0] === "reports") return reports();
  if (parts[0] === "calendar") return calendar();
  if (parts[0] === "events") return eventsView(parts[1]);
  if (parts[0] === "lunch") return lunch(parts[1]);
  if (parts[0] === "dismiss") return dismissView();
  if (parts[0] === "bus") return bus();
  if (parts[0] === "class") return classroom(parts[1]);
  if (parts[0] === "messages") return messages(parts[1]);
  if (parts[0] === "fundraise") return fundraiseRoute(parts);
  parentHome();
}

document.getElementById("child-switch")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-child]");
  if (!btn) return;
  state.childId = btn.dataset.child;
  localStorage.setItem("harborChild", state.childId);
  state.notice = "";
  render();
});

document.querySelectorAll("[data-role]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.role = btn.dataset.role;
    state.notice = "";
    railUserForcedOpenId = null;
    railUserCollapsedHubId = null;
    railOpenHubId = null;
    location.hash = "#/";
    render();
  });
});

document.querySelectorAll("[data-edition]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.edition = btn.dataset.edition;
    localStorage.setItem("harborEdition", state.edition);
    state.notice = "";
    railUserForcedOpenId = null;
    railUserCollapsedHubId = null;
    railOpenHubId = null;
    location.hash = "#/";
    render();
  });
});

document.getElementById("menu-btn")?.addEventListener("click", () => {
  setNavOpen(!document.body.classList.contains("nav-open"));
});
document.getElementById("nav-scrim")?.addEventListener("click", () => setNavOpen(false));
document.getElementById("rail")?.addEventListener("click", (e) => {
  const hubLink = e.target.closest("#rail-nav a.rail-link.has-kids");
  if (hubLink) {
    e.preventDefault();
    const group = hubLink.closest(".rail-group");
    const hubId = group?.dataset.hub;
    if (group?.classList.contains("is-open")) {
      collapseRailHub(group);
    } else if (hubId) {
      railUserCollapsedHubId = null;
      railUserForcedOpenId = hubId;
      paintChrome(lastRailActive);
    }
    // Keep the mobile drawer open until a real destination (submenu item) is chosen.
    return;
  }
  if (e.target.closest("a, [data-role], [data-child]")) setNavOpen(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setNavOpen(false);
});
window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => {
  if (e.matches) setNavOpen(false);
});

window.addEventListener("hashchange", render);
applySchoolTheme();
// Seeded published glance should already fan out cafeteria + events for the demo.
(state.weeklyGlances || [])
  .filter((g) => g.status === "published")
  .forEach((g) => {
    fanOutGlanceCafeteria(g);
    fanOutGlanceEvents(g);
    fanOutGlanceNotes(g);
  });
render();
