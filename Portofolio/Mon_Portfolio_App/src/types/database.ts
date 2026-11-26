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
      admin_profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          slug: string
          tag: string
          description: string
          specs: {
            donnees?: string
            outils?: string
            methode?: string
            objectif?: string
            contexte?: string
            statut?: string
            [key: string]: string | undefined
          }
          technologies: string[]
          github_url: string | null
          demo_url: string | null
          image_url: string | null
          is_active: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          tag: string
          description: string
          specs?: Record<string, string>
          technologies?: string[]
          github_url?: string | null
          demo_url?: string | null
          image_url?: string | null
          is_active?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          tag?: string
          description?: string
          specs?: Record<string, string>
          technologies?: string[]
          github_url?: string | null
          demo_url?: string | null
          image_url?: string | null
          is_active?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          name: string
          email: string
          subject: string | null
          message: string
          status: 'unread' | 'read' | 'archived'
          is_important: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          subject?: string | null
          message: string
          status?: 'unread' | 'read' | 'archived'
          is_important?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          subject?: string | null
          message?: string
          status?: 'unread' | 'read' | 'archived'
          is_important?: boolean
          created_at?: string
        }
      }
      page_views: {
        Row: {
          id: string
          visitor_hash: string
          path: string
          referrer: string | null
          device_type: string | null
          browser: string | null
          country_code: string | null
          created_at: string
        }
        Insert: {
          id?: string
          visitor_hash: string
          path?: string
          referrer?: string | null
          device_type?: string | null
          browser?: string | null
          country_code?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          visitor_hash?: string
          path?: string
          referrer?: string | null
          device_type?: string | null
          browser?: string | null
          country_code?: string | null
          created_at?: string
        }
      }
      analytics_events: {
        Row: {
          id: string
          project_id: string | null
          visitor_hash: string
          event_type: 'github_click' | 'demo_click' | 'contact_intent' | 'view_project'
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          project_id?: string | null
          visitor_hash: string
          event_type: 'github_click' | 'demo_click' | 'contact_intent' | 'view_project'
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string | null
          visitor_hash?: string
          event_type?: 'github_click' | 'demo_click' | 'contact_intent' | 'view_project'
          metadata?: Json
          created_at?: string
        }
      }
      portfolio_settings: {
        Row: {
          key: string
          value: Json
          updated_at: string
        }
        Insert: {
          key: string
          value: Json
          updated_at?: string
        }
        Update: {
          key?: string
          value?: Json
          updated_at?: string
        }
      }
    }
  }
}

export type Project = Database['public']['Tables']['projects']['Row']
export type ProjectInsert = Database['public']['Tables']['projects']['Insert']
export type Message = Database['public']['Tables']['messages']['Row']
export type PageView = Database['public']['Tables']['page_views']['Row']
export type AnalyticsEvent = Database['public']['Tables']['analytics_events']['Row']
