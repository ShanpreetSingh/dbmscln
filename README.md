# Training and Placement Cell Management System

A comprehensive database-driven web application designed to manage and organize the activities of a college Training and Placement Cell. This project demonstrates the complete implementation of a Database Management System (DBMS) with a modern, user-friendly interface.

## Project Overview

This system provides a centralized platform for managing:
- **Student Records**: Academic and placement-related information
- **Company Database**: Details of recruiting companies and HR contacts
- **Job Profiles**: Job openings with eligibility criteria
- **Applications**: Student applications and placement tracking
- **Training Programs**: Skill development programs and enrollments
- **Analytics Dashboard**: Real-time statistics and placement reports

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** as build tool

### Backend & Database
- **Supabase** (PostgreSQL)
  - Real-time database
  - Row Level Security (RLS)
  - Auto-generated REST APIs
  - Database triggers and functions

### Architecture
- Single Page Application (SPA)
- Client-side routing with tab-based navigation
- Real-time data synchronization
- Responsive design for all devices

## Database Schema

### Entity Relationship Model

The system implements 6 main entities with properly normalized relationships:

#### 1. Students
- Stores student personal and academic information
- Attributes: ID, Name, Roll Number, Branch, Year, CGPA, Email, Phone, Resume Link
- Primary Key: `id` (UUID)
- Unique constraints on `roll_number` and `email`

#### 2. Companies
- Manages company information and HR contacts
- Attributes: ID, Company Name, Location, Industry Type, HR Name, HR Contact
- Primary Key: `id` (UUID)

#### 3. Job Profiles
- Stores job openings from companies
- Attributes: ID, Company ID, Role, Package, Job Type, Eligibility CGPA
- Primary Key: `id` (UUID)
- Foreign Key: `company_id` references Companies

#### 4. Applications
- Tracks student applications to job profiles
- Attributes: ID, Student ID, Job ID, Application Date, Status
- Primary Key: `id` (UUID)
- Foreign Keys: `student_id` references Students, `job_id` references Job Profiles
- Status: Applied, Shortlisted, Selected, Rejected
- Unique constraint: (student_id, job_id) to prevent duplicate applications

#### 5. Training Programs
- Manages training programs offered by the placement cell
- Attributes: ID, Title, Trainer Name, Start Date, End Date, Description
- Primary Key: `id` (UUID)

#### 6. Training Enrollments
- Resolves many-to-many relationship between Students and Training Programs
- Attributes: ID, Student ID, Training ID, Attendance %, Completion Status
- Primary Key: `id` (UUID)
- Foreign Keys: `student_id` references Students, `training_id` references Training Programs
- Unique constraint: (student_id, training_id) to prevent duplicate enrollments

### Key Relationships

1. **Company → Job Profiles** (One-to-Many)
   - A company can offer multiple job profiles
   - Each job profile belongs to one company

2. **Student ↔ Job Profiles** (Many-to-Many via Applications)
   - Students can apply to multiple job profiles
   - Job profiles can receive applications from multiple students
   - Resolved through the Applications associative entity

3. **Student ↔ Training Programs** (Many-to-Many via Training Enrollments)
   - Students can enroll in multiple training programs
   - Training programs can have multiple enrolled students
   - Resolved through the Training Enrollments associative entity

## Features

### 1. Dashboard
- **Real-time Statistics**
  - Total students, companies, job profiles
  - Application counts by status
  - Training program statistics
  - Placed student count
- **Placement Analytics**
  - Placement rate calculation
  - Average package offered
  - Top performing branch
  - Application status breakdown with percentages
- **Quick Actions**
  - Refresh data
  - Export reports
  - Send notifications
  - View detailed analytics

### 2. Student Management
- Add, view, edit, and delete student records
- Branch-wise filtering
- CGPA tracking
- Resume link management
- Comprehensive form validation
- Unique roll number and email enforcement

### 3. Company Management
- Manage company database
- Industry-wise categorization
- HR contact information
- Location tracking
- Search and filter capabilities

### 4. Job Profile Management
- Create job openings linked to companies
- Package and role information
- Job type classification (Full-Time, Internship, Contract)
- Eligibility criteria (minimum CGPA)
- Visual job type indicators
- Relationship display with company information

### 5. Application Tracking
- Submit applications with student-job mapping
- Status management (Applied, Shortlisted, Selected, Rejected)
- Application date tracking
- Prevent duplicate applications (database constraint)
- Visual status indicators with color coding
- Comprehensive application history

### 6. Training Program Management
- Create and manage training programs
- Student enrollment system
- Attendance percentage tracking
- Completion status monitoring
- Program duration and description
- Trainer information
- View enrolled students per program

## Database Features

### Data Integrity
- **Primary Keys**: UUID-based unique identifiers for all entities
- **Foreign Keys**: Enforced referential integrity with CASCADE delete
- **Unique Constraints**: Prevent duplicate entries (roll numbers, emails, applications)
- **Check Constraints**: Data validation (CGPA range, year limits, percentage ranges)

### Normalization
- Database normalized to Third Normal Form (3NF)
- No redundant data
- Minimal data duplication
- Efficient storage and query performance

### Security
- **Row Level Security (RLS)** enabled on all tables
- Public access policies (for demonstration - customize for production)
- Secure data access patterns
- Environment variable protection for credentials

### Performance Optimization
- **Indexes** on frequently queried columns:
  - Foreign keys (company_id, student_id, job_id, training_id)
  - Search fields (application_status, student CGPA, branch)
- Auto-updating timestamps with database triggers
- Efficient JOIN operations with proper indexing

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Modern web browser

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd training-placement-system
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Configuration
The Supabase database is already configured in the `.env` file:
```
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

### Step 4: Database Setup
The database schema is automatically created when the project is initialized. The migration includes:
- All 6 tables with proper relationships
- Indexes for performance
- RLS policies for security
- Triggers for auto-updating timestamps

### Step 5: Run the Application
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## Usage Guide

### Getting Started

1. **Dashboard View**
   - Start at the Dashboard to see an overview of the system
   - View real-time statistics and placement metrics
   - Monitor application status distribution

2. **Add Students**
   - Navigate to the Students tab
   - Click "Add Student" button
   - Fill in all required information
   - Submit to create student record

3. **Register Companies**
   - Go to the Companies tab
   - Click "Add Company"
   - Enter company and HR details
   - Save the company record

4. **Create Job Profiles**
   - Navigate to Job Profiles tab
   - Click "Add Job Profile"
   - Select company from dropdown
   - Enter job details (role, package, eligibility)
   - Submit to create job opening

5. **Manage Applications**
   - Go to Applications tab
   - Click "New Application"
   - Select student and job profile
   - System prevents duplicate applications automatically
   - Update status as recruitment progresses

6. **Training Programs**
   - Navigate to Training tab
   - Click "Add Program" to create training programs
   - Use "Enroll Student" to add students to programs
   - Click user icon on programs to view enrollments
   - Track attendance and completion status

### Data Operations

#### Create (Insert)
- Use the "Add" buttons in each section
- Fill required fields (marked with *)
- Submit forms to insert data

#### Read (View)
- Tables display all records
- Auto-refresh on data changes
- Relationships shown via JOIN operations

#### Update (Edit)
- Click edit icon (pencil) on any record
- Modify fields in the form
- Save changes to update database

#### Delete (Remove)
- Click delete icon (trash) on any record
- Confirm deletion in popup
- CASCADE delete removes related records

## Database Queries Examples

The application implements various SQL operations through Supabase:

### Complex Queries Demonstrated

1. **Dashboard Statistics**
   ```sql
   -- Count placed students
   SELECT COUNT(DISTINCT student_id)
   FROM applications
   WHERE application_status = 'Selected'

   -- Calculate average package
   SELECT AVG(package)
   FROM job_profiles

   -- Application status breakdown
   SELECT application_status, COUNT(*)
   FROM applications
   GROUP BY application_status
   ```

2. **JOIN Operations**
   ```sql
   -- Applications with student and job details
   SELECT a.*, s.name, s.roll_number,
          jp.role, jp.package, c.company_name
   FROM applications a
   JOIN students s ON a.student_id = s.id
   JOIN job_profiles jp ON a.job_id = jp.id
   JOIN companies c ON jp.company_id = c.id
   ```

3. **Enrollment Statistics**
   ```sql
   -- Students enrolled in each program
   SELECT tp.title, COUNT(te.student_id) as enrolled
   FROM training_programs tp
   LEFT JOIN training_enrollments te ON tp.id = te.training_id
   GROUP BY tp.id, tp.title
   ```

## Project Structure

```
training-placement-system/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Analytics and statistics
│   │   ├── Students.tsx            # Student management
│   │   ├── Companies.tsx           # Company management
│   │   ├── JobProfiles.tsx         # Job profile management
│   │   ├── Applications.tsx        # Application tracking
│   │   └── TrainingPrograms.tsx    # Training management
│   ├── lib/
│   │   ├── supabase.ts            # Supabase client configuration
│   │   └── database.types.ts       # TypeScript type definitions
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles
├── public/                         # Static assets
├── .env                           # Environment variables
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── vite.config.ts                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS configuration
└── README.md                       # This file
```

## Key Concepts Demonstrated

### DBMS Concepts
- **Entity-Relationship Modeling**: Proper ER design with entities and relationships
- **Normalization**: Database normalized to 3NF
- **Referential Integrity**: Foreign key constraints
- **ACID Properties**: Transaction consistency maintained
- **Constraints**: Primary keys, foreign keys, unique, check constraints
- **Indexes**: Performance optimization through indexing
- **Triggers**: Automated timestamp updates
- **Views**: Complex queries through relationship joins

### Database Operations
- **CRUD Operations**: Complete Create, Read, Update, Delete functionality
- **Complex Queries**: Multi-table joins, aggregations, grouping
- **Data Validation**: Client and server-side validation
- **Relationship Management**: Handling one-to-many and many-to-many relationships
- **Cascading Operations**: CASCADE delete for maintaining referential integrity

### Software Engineering
- **Component-Based Architecture**: Modular, reusable React components
- **Type Safety**: TypeScript for type checking
- **State Management**: React hooks for local state
- **Responsive Design**: Mobile-first, responsive layouts
- **User Experience**: Intuitive navigation and clear feedback
- **Error Handling**: Proper error messages and validation

## Testing the System

### Sample Data Flow
1. Add 5-10 students with varying CGPAs and branches
2. Register 3-5 companies from different industries
3. Create 5-10 job profiles with different eligibility criteria
4. Submit applications (some students to multiple jobs)
5. Update application statuses to see metrics change
6. Create 2-3 training programs
7. Enroll students in training programs
8. View Dashboard to see all statistics update in real-time

### Test Cases
- Try to add duplicate roll numbers (should fail)
- Try to add duplicate email addresses (should fail)
- Apply same student to same job twice (should fail)
- Delete a company (all job profiles should be deleted - CASCADE)
- Update application status and watch dashboard metrics change
- Filter and search functionality in all sections

## Future Enhancements

### Planned Features
- **Authentication**: User login and role-based access control
- **Advanced Reports**: PDF export of placement reports
- **Email Notifications**: Automated emails for application updates
- **Document Upload**: Resume and certificate upload functionality
- **Search & Filter**: Advanced search across all modules
- **Analytics**: Detailed charts and graphs for placement trends
- **Interview Scheduling**: Calendar integration for interview management
- **Performance Tracking**: Student performance metrics over time

### Database Improvements
- **Views**: Create database views for complex reports
- **Stored Procedures**: Implement business logic in database
- **Full-Text Search**: PostgreSQL full-text search for student/job search
- **Audit Logs**: Track all database changes
- **Backup & Recovery**: Automated backup strategies

## Troubleshooting

### Common Issues

**Issue**: Application not loading
- **Solution**: Check if Supabase URL and key are correct in .env file

**Issue**: Data not showing up
- **Solution**: Open browser console to check for errors, verify database connection

**Issue**: Cannot add duplicate entries
- **Solution**: This is expected behavior due to unique constraints

**Issue**: Application crashes on delete
- **Solution**: Check cascade relationships, ensure no orphaned records

## Contributing

This is an academic project for DBMS course. For any improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is created for educational purposes as part of a DBMS semester project.

## Acknowledgments

- **Database Design**: Based on real-world placement cell requirements
- **UI/UX**: Modern, intuitive interface for easy navigation
- **Technology**: Leveraging latest web technologies and best practices

## Contact & Support

For queries related to this project:
- Review the code and database schema
- Check the implementation of CRUD operations
- Examine the relationship handling between entities
- Study the normalization and constraint implementation

## Conclusion

This Training and Placement Cell Management System demonstrates:
- Complete DBMS implementation with proper database design
- Real-world application of database concepts
- Modern web development practices
- User-friendly interface for complex data management
- Scalable and maintainable codebase

The project successfully implements all core DBMS concepts including entity-relationship modeling, normalization, integrity constraints, complex queries, and transaction management, while providing a production-ready web application.
