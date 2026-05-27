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
      projects: {
        Row: {
          id: string
          organization_id: string
          client_name: string
          project_name: string
          total_budget: number
          amount_spent: number
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          client_name: string
          project_name: string
          total_budget: number
          amount_spent?: number
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          organization_id?: string
          client_name?: string
          project_name?: string
          total_budget?: number
          amount_spent?: number
          status?: string
          created_at?: string
        }
      }
      customers: {
        Row: {
          id: string
          organization_id: string
          name: string
          email: string | null
          phone: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          name: string
          email?: string | null
          phone?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          organization_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          status?: string
          created_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: string
          organization_id: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role: string
          organization_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: string
          organization_id?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
