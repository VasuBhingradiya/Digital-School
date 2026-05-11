/* =========================================
   MOCK DATABASE (js/data.js)
   ========================================= */

// --- 1. FULL COURSES DATA  ---
const coursesData = [
    {
        id: 1,
        name: "Mathematics",
        grade: "Class 10",
        category: "secondary",
        icon: "📐",
        teacher: "Dr. Meera Singh",
        duration: "1 Year",
        topics: ["Algebra", "Geometry", "Trigonometry", "Statistics", "Probability"]
    },
    {
        id: 2,
        name: "Science",
        grade: "Class 10",
        category: "secondary",
        icon: "🔬",
        teacher: "Mr. Vijay Kumar",
        duration: "1 Year",
        topics: ["Physics", "Chemistry", "Biology", "Experiments", "Practicals"]
    },
    {
        id: 3,
        name: "English",
        grade: "Class 10",
        category: "secondary",
        icon: "📖",
        teacher: "Mrs. Priya Sharma",
        duration: "1 Year",
        topics: ["Grammar", "Literature", "Writing", "Comprehension", "Speaking"]
    },
    {
        id: 4,
        name: "Social Studies",
        grade: "Class 10",
        category: "secondary",
        icon: "🌍",
        teacher: "Mr. Rahul Patel",
        duration: "1 Year",
        topics: ["History", "Geography", "Civics", "Economics", "Map Work"]
    },
    {
        id: 5,
        name: "Hindi",
        grade: "Class 10",
        category: "secondary",
        icon: "📝",
        teacher: "Mrs. Sunita Desai",
        duration: "1 Year",
        topics: ["Grammar", "Literature", "Poetry", "Essays", "Comprehension"]
    },
    {
        id: 6,
        name: "Physics",
        grade: "Class 11",
        category: "senior",
        icon: "⚛️",
        teacher: "Dr. Anil Verma",
        duration: "1 Year",
        topics: ["Mechanics", "Thermodynamics", "Optics", "Electricity", "Waves"]
    },
    {
        id: 7,
        name: "Chemistry",
        grade: "Class 11",
        category: "senior",
        icon: "🧪",
        teacher: "Dr. Kavita Joshi",
        duration: "1 Year",
        topics: ["Organic", "Inorganic", "Physical", "Reactions", "Equations"]
    },
    {
        id: 8,
        name: "Biology",
        grade: "Class 11",
        category: "senior",
        icon: "🧬",
        teacher: "Mrs. Neha Reddy",
        duration: "1 Year",
        topics: ["Botany", "Zoology", "Genetics", "Ecology", "Evolution"]
    },
    {
        id: 9,
        name: "Mathematics",
        grade: "Class 5",
        category: "primary",
        icon: "🔢",
        teacher: "Mrs. Anjali Gupta",
        duration: "1 Year",
        topics: ["Numbers", "Addition", "Subtraction", "Multiplication", "Division"]
    },
    {
        id: 10,
        name: "Environmental Science",
        grade: "Class 5",
        category: "primary",
        icon: "🌱",
        teacher: "Mr. Suresh Kumar",
        duration: "1 Year",
        topics: ["Nature", "Plants", "Animals", "Weather", "Conservation"]
    },
    {
        id: 11,
        name: "English",
        grade: "Class 5",
        category: "primary",
        icon: "📚",
        teacher: "Mrs. Rita Sinha",
        duration: "1 Year",
        topics: ["Reading", "Writing", "Grammar", "Vocabulary", "Stories"]
    },
    {
        id: 12,
        name: "Mathematics",
        grade: "Class 8",
        category: "middle",
        icon: "📊",
        teacher: "Mr. Deepak Sharma",
        duration: "1 Year",
        topics: ["Algebra", "Geometry", "Mensuration", "Graphs", "Equations"]
    },
    {
        id: 13,
        name: "Science",
        grade: "Class 8",
        category: "middle",
        icon: "🔭",
        teacher: "Mrs. Pooja Mehta",
        duration: "1 Year",
        topics: ["Force", "Energy", "Light", "Sound", "Electricity"]
    },
    {
        id: 14,
        name: "Computer Science",
        grade: "Class 11",
        category: "senior",
        icon: "💻",
        teacher: "Mr. Amit Singh",
        duration: "1 Year",
        topics: ["Programming", "Python", "Data Structures", "Algorithms", "Database"]
    },
    {
        id: 15,
        name: "Physical Education",
        grade: "Class 10",
        category: "secondary",
        icon: "⚽",
        teacher: "Mr. Rajesh Yadav",
        duration: "1 Year",
        topics: ["Fitness", "Sports", "Yoga", "Athletics", "Health"]
    }
];

// --- 2. TEACHERS DATA ---
const teachersData = [
    {
        id: 1,
        name: "Dr. Meera Singh",
        subject: "Mathematics",
        department: "Mathematics",
        avatar: "👩‍🏫",
        qualification: "M.Sc., Ph.D. in Mathematics",
        experience: "12 Years",
        email: "meera.singh@digitalschool.edu",
        phone: "+91 98765 43211",
        bio: "Dr. Meera Singh is a passionate mathematics educator specializing in algebra and calculus.",
        skills: ["Algebra", "Calculus", "Geometry", "Statistics"]
    },

    {
        id: 2,
        name: "Mr. Vijay Kumar",
        subject: "Physics",
        department: "Science",
        avatar: "👨‍🔬",
        qualification: "M.Sc. Physics, B.Ed.",
        experience: "10 Years",
        email: "vijay.kumar@digitalschool.edu",
        phone: "+91 98765 43212",
        bio: "Mr. Vijay Kumar brings physics to life through practical demonstrations.",
        skills: ["Mechanics", "Thermodynamics", "Optics", "Lab Work"]
    },
    {
        id: 3,
        name: "Mrs. Priya Sharma",
        subject: "English",
        department: "Languages",
        avatar: "👩‍💼",
        qualification: "M.A. English, B.Ed.",
        experience: "8 Years",
        email: "priya.sharma@digitalschool.edu",
        phone: "+91 98765 43213",
        bio: "Mrs. Priya Sharma focuses on literature and communication skills.",
        skills: ["Literature", "Grammar", "Creative Writing", "Public Speaking"]
    },
    {
        id: 4,
        name: "Dr. Kavita Joshi",
        subject: "Chemistry",
        department: "Science",
        avatar: "👩‍🔬",
        qualification: "M.Sc., Ph.D. in Chemistry",
        experience: "15 Years",
        email: "kavita.joshi@digitalschool.edu",
        phone: "+91 98765 43214",
        bio: "Dr. Kavita Joshi has extensive experience in chemical education and research.",
        skills: ["Organic Chemistry", "Inorganic Chemistry", "Lab Safety", "Research"]
    },
    {
        id: 5,
        name: "Mr. Rahul Patel",
        subject: "History",
        department: "Social Studies",
        avatar: "👨‍💼",
        qualification: "M.A. History, B.Ed.",
        experience: "9 Years",
        email: "rahul.patel@digitalschool.edu",
        phone: "+91 98765 43215",
        bio: "Mr. Rahul Patel makes history come alive by connecting past events with current affairs.",
        skills: ["World History", "Indian History", "Archaeology", "Critical Analysis"]
    },
    {
        id: 6,
        name: "Mrs. Neha Reddy",
        subject: "Biology",
        department: "Science",
        avatar: "👩‍⚕️",
        qualification: "M.Sc. Biology, B.Ed.",
        experience: "11 Years",
        email: "neha.reddy@digitalschool.edu",
        phone: "+91 98765 43216",
        bio: "Mrs. Neha Reddy inspires students with her knowledge of living organisms and ecosystems.",
        skills: ["Botany", "Zoology", "Genetics", "Ecology"]
    },
    {
        id: 7,
        name: "Mr. Amit Singh",
        subject: "Computer Science",
        department: "Computer Science",
        avatar: "👨‍💻",
        qualification: "MCA, B.Tech",
        experience: "6 Years",
        email: "amit.singh@digitalschool.edu",
        phone: "+91 98765 43217",
        bio: "Mr. Amit teaches programming, web development, and emerging technologies.",
        skills: ["Java", "Python", "Web Dev", "Database", "AI/ML"]
    },
    {
        id: 8,
        name: "Mrs. Sunita Desai",
        subject: "Hindi",
        department: "Languages",
        avatar: "👩‍🏫",
        qualification: "M.A. Hindi, B.Ed.",
        experience: "13 Years",
        email: "sunita.desai@digitalschool.edu",
        phone: "+91 98765 43218",
        bio: "Mrs. Sunita Desai is dedicated to preserving and promoting Hindi language and literature.",
        skills: ["Hindi Literature", "Grammar", "Poetry", "Essay Writing"]
    },
    {
        id: 9,
        name: "Mr. Rajesh Yadav",
        subject: "Physical Education",
        department: "Arts",
        avatar: "🏃‍♂️",
        qualification: "B.P.Ed., M.P.Ed.",
        experience: "10 Years",
        email: "rajesh.yadav@digitalschool.edu",
        phone: "+91 98765 43219",
        bio: "Mr. Rajesh promotes physical fitness and sportsmanship among students.",
        skills: ["Athletics", "Football", "Cricket", "Yoga", "Fitness"]
    },
    {
        id: 10,
        name: "Ms. Anjali Gupta",
        subject: "Art & Craft",
        department: "Arts",
        avatar: "👩‍🎨",
        qualification: "B.F.A., Diploma in Art Education",
        experience: "6 Years",
        email: "anjali.gupta@digitalschool.edu",
        phone: "+91 98765 43220",
        bio: "Ms. Anjali Gupta nurtures creativity in students through various art forms.",
        skills: ["Painting", "Sketching", "Sculpture", "Digital Art"]
    },
    {
        id: 11,
        name: "Dr. Anil Verma",
        subject: "Economics",
        department: "Social Studies",
        avatar: "👨‍💼",
        qualification: "M.A., Ph.D. in Economics",
        experience: "14 Years",
        email: "anil.verma@digitalschool.edu",
        phone: "+91 98765 43221",
        bio: "Dr. Anil Verma simplifies complex economic concepts and helps students understand policies.",
        skills: ["Microeconomics", "Macroeconomics", "Statistics", "Financial Literacy"]
    },
    {
        id: 12,
        name: "Mrs. Pooja Mehta",
        subject: "Geography",
        department: "Social Studies",
        avatar: "👩‍🏫",
        qualification: "M.Sc. Geography, B.Ed.",
        experience: "9 Years",
        email: "pooja.mehta@digitalschool.edu",
        phone: "+91 98765 43222",
        bio: "Mrs. Pooja Mehta uses maps and technology to teach students about earth's features.",
        skills: ["Physical Geography", "Human Geography", "GIS", "Map Reading"]
    }
];

// --- 3. STUDENTS DATA ---
const studentsData = [
    {
        rollNumber: "2024001",
        password: "student123",
        name: "Aarav Gupta",
        class: "Class 10-A",
        email: "aarav.gupta@school.edu",
        phone: "+91 98765 11111",
        bloodGroup: "O+",
        avatar: "👨‍🎓",
        attendance: { present: 23, absent: 2, percentage: 92 },
        rank: "5th",
        grades: [
            { subject: "Mathematics", marks: 85, grade: "A", teacher: "Dr. Meera Singh" },
            { subject: "Science", marks: 90, grade: "A", teacher: "Mr. Vijay Kumar" },
            { subject: "English", marks: 88, grade: "A", teacher: "Mrs. Priya Sharma" },
            { subject: "Computer", marks: 92, grade: "A", teacher: "Mr. Amit Singh" }
        ],
        timetable: [
            { time: "8:00 AM", subject: "Mathematics", teacher: "Dr. Meera Singh" },
            { time: "9:00 AM", subject: "English", teacher: "Mrs. Priya Sharma" },
            { time: "10:00 AM", subject: "Science", teacher: "Mr. Vijay Kumar" }
        ]
    }
];