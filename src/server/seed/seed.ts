import User from '../models/User.js';
import Department from '../models/Department.js';
import Course from '../models/Course.js';
import Subject from '../models/Subject.js';
import Student from '../models/Student.js';
import Attendance from '../models/Attendance.js';
import Result from '../models/Result.js';
import Exam from '../models/Exam.js';
import Notification from '../models/Notification.js';
import Settings from '../models/Settings.js';
import { calculateGradeAndPoint } from '../controllers/resultController.js';

export async function seedDatabaseIfNeeded() {
  try {
    const userCount = await (User as any).countDocuments();
    if (userCount > 0) {
      console.log('Database already populated. Skipping seeder.');
      return;
    }

    console.log('Seeding initial data into database...');

    // 1. Users
    const admin = await User.create({
      name: 'Dr. Arthur Vance',
      email: 'admin@apexuniversity.edu',
      password: 'Admin@123',
      role: 'admin',
      phone: '+1 (555) 019-2831',
      department: 'Computer Science',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    });

    const faculty = await User.create({
      name: 'Prof. Sarah Jenkins',
      email: 'faculty@apexuniversity.edu',
      password: 'Faculty@123',
      role: 'faculty',
      phone: '+1 (555) 019-9482',
      department: 'Computer Science',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    });

    const studentUser = await User.create({
      name: 'Alex Johnson',
      email: 'student@apexuniversity.edu',
      password: 'Student@123',
      role: 'student',
      phone: '+1 (555) 019-4820',
      department: 'Computer Science',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    });

    // 2. Departments
    const depts = [
      { name: 'Computer Science & Engineering', code: 'CS', description: 'Department of Computing, AI & Software Engineering', headOfDepartment: 'Dr. Arthur Vance' },
      { name: 'Electrical Engineering', code: 'EE', description: 'Department of Electronics, Embedded Systems & Power', headOfDepartment: 'Dr. Marcus Brody' },
      { name: 'Mechanical Engineering', code: 'ME', description: 'Department of Industrial Design & Applied Mechanics', headOfDepartment: 'Dr. Helena Shaw' },
      { name: 'Business Administration', code: 'MBA', description: 'School of Global Business, Finance & Analytics', headOfDepartment: 'Prof. David Sterling' },
    ];
    await (Department as any).insertMany(depts);

    // 3. Courses
    const courses = [
      { name: 'B.Tech Computer Science', code: 'BTECH-CS', department: 'Computer Science & Engineering', durationYears: 4, totalSemesters: 8 },
      { name: 'B.Tech Electrical Engineering', code: 'BTECH-EE', department: 'Electrical Engineering', durationYears: 4, totalSemesters: 8 },
      { name: 'B.Tech Mechanical Engineering', code: 'BTECH-ME', department: 'Mechanical Engineering', durationYears: 4, totalSemesters: 8 },
      { name: 'Master of Business Administration', code: 'MBA', department: 'Business Administration', durationYears: 2, totalSemesters: 4 },
    ];
    await (Course as any).insertMany(courses);

    // 4. Subjects
    const subjects = [
      { name: 'Data Structures & Algorithms', code: 'CS101', course: 'B.Tech Computer Science', department: 'Computer Science & Engineering', semester: 3, credits: 4 },
      { name: 'Database Management Systems', code: 'CS102', course: 'B.Tech Computer Science', department: 'Computer Science & Engineering', semester: 3, credits: 4 },
      { name: 'Web Application Development', code: 'CS103', course: 'B.Tech Computer Science', department: 'Computer Science & Engineering', semester: 3, credits: 3 },
      { name: 'Operating Systems & Architecture', code: 'CS104', course: 'B.Tech Computer Science', department: 'Computer Science & Engineering', semester: 4, credits: 4 },
      { name: 'Circuit Analysis & Theory', code: 'EE101', course: 'B.Tech Electrical Engineering', department: 'Electrical Engineering', semester: 1, credits: 4 },
      { name: 'Thermodynamics & Heat Transfer', code: 'ME101', course: 'B.Tech Mechanical Engineering', department: 'Mechanical Engineering', semester: 2, credits: 4 },
      { name: 'Corporate Financial Management', code: 'MBA101', course: 'Master of Business Administration', department: 'Business Administration', semester: 1, credits: 3 },
    ];
    await (Subject as any).insertMany(subjects);

    // 5. Exams
    const exams = [
      {
        title: 'Mid-Term Examination 2026',
        name: 'Mid-Term Examination 2026',
        type: 'Midterm',
        date: '2026-09-15',
        startDate: '2026-09-15',
        endDate: '2026-09-25',
        course: 'B.Tech Computer Science',
        semester: 3,
        year: 2026,
        subjects: ['Data Structures & Algorithms', 'Database Management Systems'],
        status: 'Upcoming',
      },
      {
        title: 'Final Semester Examination 2026',
        name: 'Final Semester Examination 2026',
        type: 'Final',
        date: '2026-11-20',
        startDate: '2026-11-20',
        endDate: '2026-12-05',
        course: 'B.Tech Computer Science',
        semester: 3,
        year: 2026,
        subjects: ['Data Structures & Algorithms', 'Web Application Development'],
        status: 'Upcoming',
      },
      {
        title: 'Practical Lab Evaluation',
        name: 'Practical Lab Evaluation',
        type: 'Practical',
        date: '2026-08-05',
        startDate: '2026-08-05',
        endDate: '2026-08-06',
        course: 'B.Tech Computer Science',
        semester: 3,
        year: 2026,
        subjects: ['Web Application Development'],
        status: 'Upcoming',
      },
    ];
    await (Exam as any).insertMany(exams);

    // 6. Students (25 realistic students)
    const rawStudents = [
      { student_id: 'STU2026001', first_name: 'Alex', last_name: 'Johnson', email: 'student@apexuniversity.edu', phone: '+1 555-0101', gender: 'Male', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2004-03-12', status: 'Active' },
      { student_id: 'STU2026002', first_name: 'Emily', last_name: 'Chen', email: 'emily.chen@apexuniversity.edu', phone: '+1 555-0102', gender: 'Female', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2004-07-22', status: 'Active' },
      { student_id: 'STU2026003', first_name: 'Michael', last_name: 'Brown', email: 'm.brown@apexuniversity.edu', phone: '+1 555-0103', gender: 'Male', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2003-11-05', status: 'Active' },
      { student_id: 'STU2026004', first_name: 'Sophia', last_name: 'Martinez', email: 'sophia.m@apexuniversity.edu', phone: '+1 555-0104', gender: 'Female', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2004-01-18', status: 'Active' },
      { student_id: 'STU2026005', first_name: 'Daniel', last_name: 'Kim', email: 'd.kim@apexuniversity.edu', phone: '+1 555-0105', gender: 'Male', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2004-09-30', status: 'Active' },
      { student_id: 'STU2026006', first_name: 'Olivia', last_name: 'Taylor', email: 'o.taylor@apexuniversity.edu', phone: '+1 555-0106', gender: 'Female', department: 'Electrical Engineering', course: 'B.Tech Electrical Engineering', semester: 1, year: 1, date_of_birth: '2005-02-14', status: 'Active' },
      { student_id: 'STU2026007', first_name: 'James', last_name: 'Wilson', email: 'j.wilson@apexuniversity.edu', phone: '+1 555-0107', gender: 'Male', department: 'Electrical Engineering', course: 'B.Tech Electrical Engineering', semester: 1, year: 1, date_of_birth: '2005-06-08', status: 'Active' },
      { student_id: 'STU2026008', first_name: 'Ava', last_name: 'Anderson', email: 'a.anderson@apexuniversity.edu', phone: '+1 555-0108', gender: 'Female', department: 'Mechanical Engineering', course: 'B.Tech Mechanical Engineering', semester: 2, year: 1, date_of_birth: '2004-12-10', status: 'Active' },
      { student_id: 'STU2026009', first_name: 'William', last_name: 'Thomas', email: 'w.thomas@apexuniversity.edu', phone: '+1 555-0109', gender: 'Male', department: 'Mechanical Engineering', course: 'B.Tech Mechanical Engineering', semester: 2, year: 1, date_of_birth: '2004-04-25', status: 'Active' },
      { student_id: 'STU2026010', first_name: 'Isabella', last_name: 'Jackson', email: 'i.jackson@apexuniversity.edu', phone: '+1 555-0110', gender: 'Female', department: 'Business Administration', course: 'Master of Business Administration', semester: 1, year: 1, date_of_birth: '2001-08-19', status: 'Active' },
      { student_id: 'STU2026011', first_name: 'Ethan', last_name: 'White', email: 'e.white@apexuniversity.edu', phone: '+1 555-0111', gender: 'Male', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 4, year: 2, date_of_birth: '2003-10-12', status: 'Active' },
      { student_id: 'STU2026012', first_name: 'Mia', last_name: 'Harris', email: 'm.harris@apexuniversity.edu', phone: '+1 555-0112', gender: 'Female', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 4, year: 2, date_of_birth: '2003-05-29', status: 'Active' },
      { student_id: 'STU2026013', first_name: 'Lucas', last_name: 'Martin', email: 'l.martin@apexuniversity.edu', phone: '+1 555-0113', gender: 'Male', department: 'Electrical Engineering', course: 'B.Tech Electrical Engineering', semester: 3, year: 2, date_of_birth: '2004-02-03', status: 'Active' },
      { student_id: 'STU2026014', first_name: 'Charlotte', last_name: 'Thompson', email: 'c.thompson@apexuniversity.edu', phone: '+1 555-0114', gender: 'Female', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2004-11-21', status: 'Inactive' },
      { student_id: 'STU2026015', first_name: 'Henry', last_name: 'Garcia', email: 'h.garcia@apexuniversity.edu', phone: '+1 555-0115', gender: 'Male', department: 'Computer Science & Engineering', course: 'B.Tech Computer Science', semester: 3, year: 2, date_of_birth: '2004-01-09', status: 'Active' },
    ];

    const createdStudents = [];
    for (const s of rawStudents) {
      const studentDoc = await Student.create({
        ...s,
        admission_date: '2025-08-15',
        address: '123 Campus Residence Drive, Metropolis, CA 90210',
        city: 'Metropolis',
        state: 'CA',
        postal_code: '90210',
        guardian_name: 'Robert ' + s.last_name,
        guardian_phone: '+1 555-9000',
        profile_photo: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150`,
      });
      createdStudents.push(studentDoc);
    }

    // 7. Attendance
    const dates = ['2026-08-01', '2026-08-02', '2026-08-03', '2026-08-04', '2026-08-05', '2026-08-08', '2026-08-09', '2026-08-10', '2026-08-11', '2026-08-12'];
    const attendanceRecords = [];

    const firstSubject = await (Subject as any).findOne({ code: 'CS101' });

    for (const studentDoc of createdStudents.slice(0, 10)) {
      for (const d of dates) {
        const rand = Math.random();
        const status = rand > 0.15 ? 'present' : rand > 0.05 ? 'late' : 'absent';
        attendanceRecords.push({
          student: studentDoc._id,
          subject: firstSubject ? firstSubject.name : 'Data Structures & Algorithms',
          date: d,
          status,
          markedBy: 'Prof. Sarah Jenkins',
        });
      }
    }
    await (Attendance as any).insertMany(attendanceRecords);

    // 8. Results
    const resultsData = [];
    const firstExam = await (Exam as any).findOne();

    for (const studentDoc of createdStudents.slice(0, 10)) {
      const marks = Math.floor(Math.random() * 35) + 65; // 65 - 100
      const { grade, gradePoint } = calculateGradeAndPoint(marks, 100);
      resultsData.push({
        student: studentDoc._id,
        subject: firstSubject ? firstSubject.name : 'Data Structures & Algorithms',
        exam: firstExam ? firstExam.name || firstExam.title : 'Mid-Term Examination 2026',
        marks,
        maxMarks: 100,
        grade,
        gradePoint,
        semester: 3,
        published: true,
        enteredBy: 'Prof. Sarah Jenkins',
      });
    }
    await (Result as any).insertMany(resultsData);

    // 9. Notifications & Settings
    await (Notification as any).create([
      { title: 'Welcome to Apex Campus Platform', message: 'The new student management portal is live for Fall semester.', type: 'system', read: false },
      { title: 'Mid-Term Exam Schedule Out', message: 'Mid-term examinations for Computer Science department begin September 15th.', type: 'exam_reminder', read: false },
      { title: 'New Admission Records Uploaded', message: '15 new student profiles have been verified and activated for 2026.', type: 'admission', read: true },
    ]);

    await (Settings as any).create({});

    console.log('Database seeded successfully!');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
}
