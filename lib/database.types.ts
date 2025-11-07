export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: 'student' | 'lecturer' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role: 'student' | 'lecturer' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: 'student' | 'lecturer' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      complaints: {
        Row: {
          id: string
          student_id: string | null
          title: string
          description: string
          category: string | null
          is_anonymous: boolean
          status: 'pending' | 'in_progress' | 'resolved' | 'closed'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          student_id?: string | null
          title: string
          description: string
          category?: string | null
          is_anonymous?: boolean
          status?: 'pending' | 'in_progress' | 'resolved' | 'closed'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string | null
          title?: string
          description?: string
          category?: string | null
          is_anonymous?: boolean
          status?: 'pending' | 'in_progress' | 'resolved' | 'closed'
          created_at?: string
          updated_at?: string
        }
      }
      feedback: {
        Row: {
          id: string
          complaint_id: string
          lecturer_id: string
          message: string
          created_at: string
        }
        Insert: {
          id?: string
          complaint_id: string
          lecturer_id: string
          message: string
          created_at?: string
        }
        Update: {
          id?: string
          complaint_id?: string
          lecturer_id?: string
          message?: string
          created_at?: string
        }
      }
      votes: {
        Row: {
          id: string
          title: string
          description: string | null
          created_by: string
          options: Json
          ends_at: string | null
          created_at: string
          is_active: boolean
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          created_by: string
          options?: Json
          ends_at?: string | null
          created_at?: string
          is_active?: boolean
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          created_by?: string
          options?: Json
          ends_at?: string | null
          created_at?: string
          is_active?: boolean
        }
      }
      vote_responses: {
        Row: {
          id: string
          vote_id: string
          student_id: string
          option_id: string
          created_at: string
        }
        Insert: {
          id?: string
          vote_id: string
          student_id: string
          option_id: string
          created_at?: string
        }
        Update: {
          id?: string
          vote_id?: string
          student_id?: string
          option_id?: string
          created_at?: string
        }
      }
      announcements: {
        Row: {
          id: string
          title: string
          content: string
          created_by: string
          created_at: string
          is_active: boolean
        }
        Insert: {
          id?: string
          title: string
          content: string
          created_by: string
          created_at?: string
          is_active?: boolean
        }
        Update: {
          id?: string
          title?: string
          content?: string
          created_by?: string
          created_at?: string
          is_active?: boolean
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: 'complaint_opened' | 'feedback_received' | 'new_vote' | 'new_announcement'
          related_id: string | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type: 'complaint_opened' | 'feedback_received' | 'new_vote' | 'new_announcement'
          related_id?: string | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          message?: string
          type?: 'complaint_opened' | 'feedback_received' | 'new_vote' | 'new_announcement'
          related_id?: string | null
          is_read?: boolean
          created_at?: string
        }
      }
    }
  }
}
