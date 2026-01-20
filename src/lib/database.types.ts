export interface Database {
  public: {
    Tables: {
      students: {
        Row: {
          id: string;
          name: string;
          roll_number: string;
          branch: string;
          year: number;
          cgpa: number;
          email: string;
          phone_number: string;
          resume_link: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          roll_number: string;
          branch: string;
          year: number;
          cgpa: number;
          email: string;
          phone_number: string;
          resume_link?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          roll_number?: string;
          branch?: string;
          year?: number;
          cgpa?: number;
          email?: string;
          phone_number?: string;
          resume_link?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      companies: {
        Row: {
          id: string;
          company_name: string;
          location: string;
          industry_type: string;
          hr_name: string;
          hr_contact: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_name: string;
          location: string;
          industry_type: string;
          hr_name: string;
          hr_contact: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          location?: string;
          industry_type?: string;
          hr_name?: string;
          hr_contact?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      job_profiles: {
        Row: {
          id: string;
          company_id: string;
          role: string;
          package: number;
          job_type: string;
          eligibility_cgpa: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          role: string;
          package: number;
          job_type: string;
          eligibility_cgpa: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          role?: string;
          package?: number;
          job_type?: string;
          eligibility_cgpa?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      applications: {
        Row: {
          id: string;
          student_id: string;
          job_id: string;
          application_date: string;
          application_status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          job_id: string;
          application_date?: string;
          application_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          job_id?: string;
          application_date?: string;
          application_status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      training_programs: {
        Row: {
          id: string;
          title: string;
          trainer_name: string;
          start_date: string;
          end_date: string;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          trainer_name: string;
          start_date: string;
          end_date: string;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          trainer_name?: string;
          start_date?: string;
          end_date?: string;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      training_enrollments: {
        Row: {
          id: string;
          student_id: string;
          training_id: string;
          attendance_percentage: number;
          completion_status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          training_id: string;
          attendance_percentage?: number;
          completion_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          training_id?: string;
          attendance_percentage?: number;
          completion_status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
