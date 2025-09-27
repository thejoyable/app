// Development mock data with expanded entries
export const mockTeachers = [
  {
    id: 'T001',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@school.com',
    password: 'password',
    batches: ['B001', 'B002']
  },
  {
    id: 'T002', 
    name: 'Prof. Michael Chen',
    email: 'michael.chen@school.com',
    password: 'password',
    batches: ['B003', 'B004']
  },
  {
    id: 'T003',
    name: 'Mrs. Emily Davis',
    email: 'emily.davis@school.com', 
    password: 'password',
    batches: ['B005']
  },
  {
    id: 'T004',
    name: 'Dr. James Wilson',
    email: 'james.wilson@school.com',
    password: 'password',
    batches: ['B006', 'B007']
  },
  {
    id: 'T005',
    name: 'Ms. Lisa Brown',
    email: 'lisa.brown@school.com',
    password: 'password',
    batches: ['B008']
  }
];

export const mockStudents = [
  {
    id: 'S001',
    name: 'Alex Martinez',
    email: 'alex.martinez@student.com',
    password: 'password',
    phone: '+1-555-0101',
    enrolledBatches: ['B001', 'B003'],
    paymentStatus: 'paid'
  },
  {
    id: 'S002',
    name: 'Emma Thompson',
    email: 'emma.thompson@student.com',
    password: 'password',
    phone: '+1-555-0102', 
    enrolledBatches: ['B001', 'B002'],
    paymentStatus: 'pending'
  },
  {
    id: 'S003',
    name: 'Ryan Garcia',
    email: 'ryan.garcia@student.com',
    password: 'password',
    phone: '+1-555-0103',
    enrolledBatches: ['B002', 'B004'],
    paymentStatus: 'overdue'
  },
  {
    id: 'S004',
    name: 'Sophia Lee',
    email: 'sophia.lee@student.com', 
    password: 'password',
    phone: '+1-555-0104',
    enrolledBatches: ['B003'],
    paymentStatus: 'paid'
  },
  {
    id: 'S005',
    name: 'Noah Anderson',
    email: 'noah.anderson@student.com',
    password: 'password',
    phone: '+1-555-0105',
    enrolledBatches: ['B001', 'B005'],
    paymentStatus: 'pending'
  },
  {
    id: 'S006',
    name: 'Isabella Clark',
    email: 'isabella.clark@student.com',
    password: 'password', 
    phone: '+1-555-0106',
    enrolledBatches: ['B004', 'B006'],
    paymentStatus: 'paid'
  },
  {
    id: 'S007',
    name: 'Ethan Rodriguez',
    email: 'ethan.rodriguez@student.com',
    password: 'password',
    phone: '+1-555-0107',
    enrolledBatches: ['B005', 'B007'], 
    paymentStatus: 'overdue'
  },
  {
    id: 'S008',
    name: 'Mia Taylor',
    email: 'mia.taylor@student.com',
    password: 'password',
    phone: '+1-555-0108',
    enrolledBatches: ['B006'],
    paymentStatus: 'pending'
  },
  {
    id: 'S009',
    name: 'Lucas White',
    email: 'lucas.white@student.com',
    password: 'password',
    phone: '+1-555-0109',
    enrolledBatches: ['B007', 'B008'],
    paymentStatus: 'paid'
  },
  {
    id: 'S010',
    name: 'Ava Johnson',
    email: 'ava.johnson@student.com',
    password: 'password',
    phone: '+1-555-0110',
    enrolledBatches: ['B008'],
    paymentStatus: 'overdue'
  }
];

export const mockBatches = [
  {
    id: 'B001',
    name: 'Advanced Mathematics',
    subject: 'Mathematics',
    schedule: 'Mon, Wed 10:00 AM',
    startDate: '2025-01-15',
    endDate: '2025-06-15',
    teacherId: 'T001',
    students: ['S001', 'S002', 'S005']
  },
  {
    id: 'B002', 
    name: 'Calculus Fundamentals',
    subject: 'Mathematics',
    schedule: 'Tue, Thu 2:00 PM',
    startDate: '2025-01-16',
    endDate: '2025-06-16',
    teacherId: 'T001',
    students: ['S002', 'S003']
  },
  {
    id: 'B003',
    name: 'Organic Chemistry',
    subject: 'Chemistry', 
    schedule: 'Mon, Wed, Fri 9:00 AM',
    startDate: '2025-01-15',
    endDate: '2025-06-15',
    teacherId: 'T002',
    students: ['S001', 'S004']
  },
  {
    id: 'B004',
    name: 'Physics Mechanics',
    subject: 'Physics',
    schedule: 'Tue, Thu 11:00 AM',
    startDate: '2025-01-16',
    endDate: '2025-06-16', 
    teacherId: 'T002',
    students: ['S003', 'S006']
  },
  {
    id: 'B005',
    name: 'English Literature',
    subject: 'English',
    schedule: 'Mon, Wed 1:00 PM',
    startDate: '2025-01-15',
    endDate: '2025-06-15',
    teacherId: 'T003',
    students: ['S005', 'S007']
  },
  {
    id: 'B006',
    name: 'World History',
    subject: 'History',
    schedule: 'Tue, Thu 10:00 AM',
    startDate: '2025-01-16',
    endDate: '2025-06-16',
    teacherId: 'T004', 
    students: ['S006', 'S008']
  },
  {
    id: 'B007',
    name: 'Computer Science',
    subject: 'Programming',
    schedule: 'Mon, Wed, Fri 3:00 PM', 
    startDate: '2025-01-15',
    endDate: '2025-06-15',
    teacherId: 'T004',
    students: ['S007', 'S009']
  },
  {
    id: 'B008',
    name: 'Biology Lab',
    subject: 'Biology',
    schedule: 'Fri 2:00 PM',
    startDate: '2025-01-17',
    endDate: '2025-06-17',
    teacherId: 'T005',
    students: ['S009', 'S010']
  }
];

export const mockMaterials = [
  {
    id: 'M001',
    batchId: 'B001', 
    title: 'Linear Algebra Textbook',
    description: 'Comprehensive guide to linear algebra',
    type: 'PDF',
    uploadDate: '2025-01-20',
    fileUrl: '#'
  },
  {
    id: 'M002',
    batchId: 'B001',
    title: 'Calculus Problem Sets',
    description: 'Practice problems with solutions',
    type: 'PDF', 
    uploadDate: '2025-01-22',
    fileUrl: '#'
  },
  {
    id: 'M003',
    batchId: 'B002',
    title: 'Derivative Rules Video',
    description: 'Step-by-step derivative calculations',
    type: 'Video',
    uploadDate: '2025-01-21',
    fileUrl: '#'
  },
  {
    id: 'M004',
    batchId: 'B003',
    title: 'Organic Reactions Guide',
    description: 'Common organic chemistry reactions',
    type: 'PDF',
    uploadDate: '2025-01-23',
    fileUrl: '#'
  },
  {
    id: 'M005', 
    batchId: 'B003',
    title: 'Lab Safety Presentation',
    description: 'Essential lab safety protocols',
    type: 'Presentation',
    uploadDate: '2025-01-19',
    fileUrl: '#'
  },
  {
    id: 'M006',
    batchId: 'B004',
    title: 'Newton\'s Laws Explanation', 
    description: 'Interactive physics demonstrations',
    type: 'Video',
    uploadDate: '2025-01-24',
    fileUrl: '#'
  },
  {
    id: 'M007',
    batchId: 'B005',
    title: 'Shakespeare Analysis',
    description: 'Character analysis and themes',
    type: 'PDF',
    uploadDate: '2025-01-25',
    fileUrl: '#'
  },
  {
    id: 'M008',
    batchId: 'B006',
    title: 'World War II Timeline',
    description: 'Comprehensive historical timeline', 
    type: 'PDF',
    uploadDate: '2025-01-26',
    fileUrl: '#'
  },
  {
    id: 'M009',
    batchId: 'B007',
    title: 'Python Basics Tutorial',
    description: 'Introduction to Python programming',
    type: 'Video',
    uploadDate: '2025-01-27',
    fileUrl: '#'
  },
  {
    id: 'M010',
    batchId: 'B008',
    title: 'Cell Biology Slides',
    description: 'Microscopy and cell structure',
    type: 'Presentation', 
    uploadDate: '2025-01-28',
    fileUrl: '#'
  }
];

export const mockAttendance = [
  { id: 'A001', batchId: 'B001', studentId: 'S001', date: '2025-01-20', status: 'present' },
  { id: 'A002', batchId: 'B001', studentId: 'S002', date: '2025-01-20', status: 'present' },
  { id: 'A003', batchId: 'B001', studentId: 'S005', date: '2025-01-20', status: 'absent' },
  { id: 'A004', batchId: 'B001', studentId: 'S001', date: '2025-01-22', status: 'present' },
  { id: 'A005', batchId: 'B001', studentId: 'S002', date: '2025-01-22', status: 'absent' },
  { id: 'A006', batchId: 'B002', studentId: 'S002', date: '2025-01-21', status: 'present' },
  { id: 'A007', batchId: 'B002', studentId: 'S003', date: '2025-01-21', status: 'present' },
  { id: 'A008', batchId: 'B003', studentId: 'S001', date: '2025-01-20', status: 'present' },
  { id: 'A009', batchId: 'B003', studentId: 'S004', date: '2025-01-20', status: 'present' },
  { id: 'A010', batchId: 'B004', studentId: 'S003', date: '2025-01-21', status: 'absent' },
  { id: 'A011', batchId: 'B004', studentId: 'S006', date: '2025-01-21', status: 'present' },
  { id: 'A012', batchId: 'B005', studentId: 'S005', date: '2025-01-20', status: 'present' },
  { id: 'A013', batchId: 'B005', studentId: 'S007', date: '2025-01-20', status: 'absent' },
  { id: 'A014', batchId: 'B006', studentId: 'S006', date: '2025-01-21', status: 'present' },
  { id: 'A015', batchId: 'B006', studentId: 'S008', date: '2025-01-21', status: 'present' }
];

export const mockNotifications = [
  {
    id: 'N001',
    userId: 'S001',
    batchId: 'B001',
    title: 'Assignment Due Soon',
    message: 'Your mathematics assignment is due in 2 days.',
    type: 'assignment',
    date: '2025-01-25',
    timestamp: new Date().toISOString(),
    read: false
  },
  {
    id: 'N002', 
    userId: 'S002',
    batchId: 'B001',
    title: 'Payment Reminder',
    message: 'Please submit your monthly fees by January 30th.',
    type: 'payment',
    date: '2025-01-23',
    timestamp: new Date().toISOString(),
    read: true
  },
  {
    id: 'N003',
    userId: 'S003',
    batchId: 'B002',
    title: 'Class Cancelled',
    message: 'Tomorrow\'s calculus class is cancelled due to teacher absence.',
    type: 'announcement',
    date: '2025-01-24',
    timestamp: new Date().toISOString(),
    read: false
  },
  {
    id: 'N004',
    userId: 'S004',
    batchId: 'B003', 
    title: 'Lab Schedule Update',
    message: 'Chemistry lab moved to Friday 3:00 PM this week.',
    type: 'schedule',
    date: '2025-01-22',
    timestamp: new Date().toISOString(),
    read: true
  },
  {
    id: 'N005',
    userId: 'S005',
    batchId: 'B005',
    title: 'New Study Material',
    message: 'Shakespeare analysis notes have been uploaded.',
    type: 'material',
    date: '2025-01-26',
    timestamp: new Date().toISOString(),
    read: false
  }
];

export const mockPayments = [
  { 
    id: 'P001', 
    studentId: 'S001', 
    batchId: 'B001', 
    amount: 500, 
    dueDate: '2025-01-30', 
    status: 'paid', 
    paidDate: '2025-01-25',
    date: '2025-01-25' 
  },
  { 
    id: 'P002', 
    studentId: 'S002', 
    batchId: 'B001', 
    amount: 500, 
    dueDate: '2025-01-30', 
    status: 'pending', 
    paidDate: null,
    date: '2025-01-15' 
  },
  { 
    id: 'P003', 
    studentId: 'S003', 
    batchId: 'B002', 
    amount: 450, 
    dueDate: '2025-01-25', 
    status: 'overdue', 
    paidDate: null,
    date: '2025-01-10' 
  },
  { 
    id: 'P004', 
    studentId: 'S004', 
    batchId: 'B003', 
    amount: 600, 
    dueDate: '2025-02-05', 
    status: 'paid', 
    paidDate: '2025-01-28',
    date: '2025-01-28' 
  },
  { 
    id: 'P005', 
    studentId: 'S005', 
    batchId: 'B005', 
    amount: 400, 
    dueDate: '2025-02-10', 
    status: 'pending', 
    paidDate: null,
    date: '2025-01-20' 
  },
  { 
    id: 'P006', 
    studentId: 'S006', 
    batchId: 'B004', 
    amount: 550, 
    dueDate: '2025-02-01', 
    status: 'paid', 
    paidDate: '2025-01-30',
    date: '2025-01-30' 
  },
  { 
    id: 'P007', 
    studentId: 'S007', 
    batchId: 'B005', 
    amount: 400, 
    dueDate: '2025-01-28', 
    status: 'overdue', 
    paidDate: null,
    date: '2025-01-12' 
  },
  { 
    id: 'P008', 
    studentId: 'S008', 
    batchId: 'B006', 
    amount: 350, 
    dueDate: '2025-02-15', 
    status: 'pending', 
    paidDate: null,
    date: '2025-01-25' 
  },
  { 
    id: 'P009', 
    studentId: 'S009', 
    batchId: 'B007', 
    amount: 700, 
    dueDate: '2025-02-08', 
    status: 'paid', 
    paidDate: '2025-02-01',
    date: '2025-02-01' 
  },
  { 
    id: 'P010', 
    studentId: 'S010', 
    batchId: 'B008', 
    amount: 300, 
    dueDate: '2025-01-31', 
    status: 'overdue', 
    paidDate: null,
    date: '2025-01-15' 
  }
];

export const mockAssignments = [
  {
    id: 'AS001',
    batchId: 'B001',
    title: 'Linear Systems Problem Set',
    description: 'Solve the given system of linear equations using matrix methods',
    dueDate: '2025-02-05',
    maxScore: 100
  },
  {
    id: 'AS002', 
    batchId: 'B001',
    title: 'Calculus Integration Quiz',
    description: 'Complete integration problems covering u-substitution and parts',
    dueDate: '2025-02-10',
    maxScore: 50
  },
  {
    id: 'AS003',
    batchId: 'B002',
    title: 'Derivative Applications',
    description: 'Apply derivatives to real-world optimization problems',
    dueDate: '2025-02-07',
    maxScore: 75
  },
  {
    id: 'AS004',
    batchId: 'B003', 
    title: 'Organic Synthesis Lab Report',
    description: 'Write detailed lab report on benzene synthesis experiment',
    dueDate: '2025-02-12',
    maxScore: 100
  },
  {
    id: 'AS005',
    batchId: 'B004',
    title: 'Physics Problem Set - Forces',
    description: 'Calculate forces and accelerations in various scenarios',
    dueDate: '2025-02-08',
    maxScore: 80
  },
  {
    id: 'AS006',
    batchId: 'B005',
    title: 'Shakespeare Character Analysis',
    description: 'Analyze the character development in Hamlet Act III',
    dueDate: '2025-02-15',
    maxScore: 100
  },
  {
    id: 'AS007',
    batchId: 'B006',
    title: 'World War II Essay',
    description: 'Write 1500-word essay on the causes of World War II',
    dueDate: '2025-02-18',
    maxScore: 100
  },
  {
    id: 'AS008',
    batchId: 'B007', 
    title: 'Python Programming Project',
    description: 'Create a calculator app using Python and Tkinter',
    dueDate: '2025-02-20',
    maxScore: 150
  },
  {
    id: 'AS009',
    batchId: 'B008',
    title: 'Cell Biology Lab Quiz',
    description: 'Online quiz covering cell structure and organelles',
    dueDate: '2025-02-06',
    maxScore: 60
  },
  {
    id: 'AS010',
    batchId: 'B001',
    title: 'Matrix Operations Test',
    description: 'Comprehensive test on matrix multiplication and determinants',
    dueDate: '2025-02-22',
    maxScore: 120
  }
];

export const mockSubmissions = [
  { id: 'SU001', assignmentId: 'AS001', studentId: 'S001', submissionDate: '2025-02-03', score: 95, status: 'graded' },
  { id: 'SU002', assignmentId: 'AS001', studentId: 'S002', submissionDate: '2025-02-04', score: null, status: 'submitted' },
  { id: 'SU003', assignmentId: 'AS002', studentId: 'S001', submissionDate: null, score: null, status: 'not_submitted' },
  { id: 'SU004', assignmentId: 'AS003', studentId: 'S002', submissionDate: '2025-02-06', score: 68, status: 'graded' },
  { id: 'SU005', assignmentId: 'AS003', studentId: 'S003', submissionDate: '2025-02-07', score: null, status: 'submitted' },
  { id: 'SU006', assignmentId: 'AS004', studentId: 'S001', submissionDate: '2025-02-10', score: 88, status: 'graded' },
  { id: 'SU007', assignmentId: 'AS004', studentId: 'S004', submissionDate: '2025-02-11', score: null, status: 'submitted' },
  { id: 'SU008', assignmentId: 'AS005', studentId: 'S003', submissionDate: null, score: null, status: 'not_submitted' },
  { id: 'SU009', assignmentId: 'AS005', studentId: 'S006', submissionDate: '2025-02-08', score: 76, status: 'graded' },
  { id: 'SU010', assignmentId: 'AS006', studentId: 'S005', submissionDate: '2025-02-14', score: 92, status: 'graded' }
];