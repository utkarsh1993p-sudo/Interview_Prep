export type UserRole = 'candidate' | 'coach' | 'admin'
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          full_name: string | null
          role: UserRole
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          role?: UserRole
          created_at?: string
        }
        Update: {
          full_name?: string | null
          role?: UserRole
        }
      }
      sessions: {
        Row: {
          id: string
          user_id: string
          job_description: string | null
          questions: unknown[]
          answers: unknown[]
          feedback: Record<string, unknown>
          scores: Record<string, unknown>
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          job_description?: string | null
          questions?: unknown[]
          answers?: unknown[]
          feedback?: Record<string, unknown>
          scores?: Record<string, unknown>
          created_at?: string
        }
        Update: {
          job_description?: string | null
          questions?: unknown[]
          answers?: unknown[]
          feedback?: Record<string, unknown>
          scores?: Record<string, unknown>
        }
      }
      coaches: {
        Row: {
          id: string
          user_id: string
          bio: string | null
          specialities: string[]
          hourly_rate: number | null
          company_history: string[]
          is_verified: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bio?: string | null
          specialities?: string[]
          hourly_rate?: number | null
          company_history?: string[]
          is_verified?: boolean
          created_at?: string
        }
        Update: {
          bio?: string | null
          specialities?: string[]
          hourly_rate?: number | null
          company_history?: string[]
          is_verified?: boolean
        }
      }
      bookings: {
        Row: {
          id: string
          candidate_id: string
          coach_id: string
          session_datetime: string
          duration_minutes: number
          stripe_payment_intent_id: string | null
          status: BookingStatus
          video_room_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          candidate_id: string
          coach_id: string
          session_datetime: string
          duration_minutes?: number
          stripe_payment_intent_id?: string | null
          status?: BookingStatus
          video_room_url?: string | null
          created_at?: string
        }
        Update: {
          session_datetime?: string
          duration_minutes?: number
          stripe_payment_intent_id?: string | null
          status?: BookingStatus
          video_room_url?: string | null
        }
      }
      reviews: {
        Row: {
          id: string
          booking_id: string
          reviewer_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          booking_id: string
          reviewer_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          rating?: number
          comment?: string | null
        }
      }
    }
  }
}
