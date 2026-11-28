export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      access_requests: {
        Row: {
          created_at: string
          email: string
          expertise: string
          id: string
          message: string
          name: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["membership_status"]
          tier: string
        }
        Insert: {
          created_at?: string
          email: string
          expertise: string
          id?: string
          message: string
          name: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["membership_status"]
          tier: string
        }
        Update: {
          created_at?: string
          email?: string
          expertise?: string
          id?: string
          message?: string
          name?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["membership_status"]
          tier?: string
        }
        Relationships: []
      }
      admin_actions: {
        Row: {
          action_type: string
          admin_user_id: string
          created_at: string
          details: Json | null
          id: string
          target_user_id: string | null
        }
        Insert: {
          action_type: string
          admin_user_id: string
          created_at?: string
          details?: Json | null
          id?: string
          target_user_id?: string | null
        }
        Update: {
          action_type?: string
          admin_user_id?: string
          created_at?: string
          details?: Json | null
          id?: string
          target_user_id?: string | null
        }
        Relationships: []
      }
      api_services: {
        Row: {
          created_at: string
          description: string | null
          display_name: string
          id: string
          is_configured: boolean
          last_configured_at: string | null
          last_configured_by: string | null
          secret_key_name: string
          service_name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          display_name: string
          id?: string
          is_configured?: boolean
          last_configured_at?: string | null
          last_configured_by?: string | null
          secret_key_name: string
          service_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_name?: string
          id?: string
          is_configured?: boolean
          last_configured_at?: string | null
          last_configured_by?: string | null
          secret_key_name?: string
          service_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      application_committee_reviews: {
        Row: {
          application_stage_id: string
          committee_notes: string | null
          created_at: string
          id: string
          internal_score: number | null
          reviewed_at: string | null
          reviewed_by: string | null
          updated_at: string
        }
        Insert: {
          application_stage_id: string
          committee_notes?: string | null
          created_at?: string
          id?: string
          internal_score?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          updated_at?: string
        }
        Update: {
          application_stage_id?: string
          committee_notes?: string | null
          created_at?: string
          id?: string
          internal_score?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_committee_reviews_application_stage_id_fkey"
            columns: ["application_stage_id"]
            isOneToOne: false
            referencedRelation: "application_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      application_stages: {
        Row: {
          access_request_id: string | null
          committee_notes: string | null
          committee_review_status: string | null
          created_at: string
          current_stage: number
          estimated_review_date: string | null
          id: string
          payment_intent_id: string | null
          payment_status: string | null
          portfolio_documents: Json | null
          stage_1_completed: boolean
          stage_2_completed: boolean
          stage_3_completed: boolean
          stage_4_completed: boolean
          updated_at: string
          user_id: string
          video_intro_url: string | null
        }
        Insert: {
          access_request_id?: string | null
          committee_notes?: string | null
          committee_review_status?: string | null
          created_at?: string
          current_stage?: number
          estimated_review_date?: string | null
          id?: string
          payment_intent_id?: string | null
          payment_status?: string | null
          portfolio_documents?: Json | null
          stage_1_completed?: boolean
          stage_2_completed?: boolean
          stage_3_completed?: boolean
          stage_4_completed?: boolean
          updated_at?: string
          user_id: string
          video_intro_url?: string | null
        }
        Update: {
          access_request_id?: string | null
          committee_notes?: string | null
          committee_review_status?: string | null
          created_at?: string
          current_stage?: number
          estimated_review_date?: string | null
          id?: string
          payment_intent_id?: string | null
          payment_status?: string | null
          portfolio_documents?: Json | null
          stage_1_completed?: boolean
          stage_2_completed?: boolean
          stage_3_completed?: boolean
          stage_4_completed?: boolean
          updated_at?: string
          user_id?: string
          video_intro_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "application_stages_access_request_id_fkey"
            columns: ["access_request_id"]
            isOneToOne: false
            referencedRelation: "access_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      blockchain_verifications: {
        Row: {
          created_at: string
          id: string
          message: string
          signature: string
          user_id: string
          verified: boolean
          verified_at: string | null
          wallet_address: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          signature: string
          user_id: string
          verified?: boolean
          verified_at?: string | null
          wallet_address: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          signature?: string
          user_id?: string
          verified?: boolean
          verified_at?: string | null
          wallet_address?: string
        }
        Relationships: []
      }
      bot_trades: {
        Row: {
          amount_in: number
          amount_out: number
          bot_id: string
          executed_at: string
          id: string
          price: number
          profit_loss: number | null
          token_address: string
          trade_type: string
          transaction_hash: string | null
          user_id: string
        }
        Insert: {
          amount_in: number
          amount_out: number
          bot_id: string
          executed_at?: string
          id?: string
          price: number
          profit_loss?: number | null
          token_address: string
          trade_type: string
          transaction_hash?: string | null
          user_id: string
        }
        Update: {
          amount_in?: number
          amount_out?: number
          bot_id?: string
          executed_at?: string
          id?: string
          price?: number
          profit_loss?: number | null
          token_address?: string
          trade_type?: string
          transaction_hash?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bot_trades_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "trading_bots"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_badges: {
        Row: {
          badge_name: string
          badge_type: string
          created_at: string
          description: string | null
          display_order: number
          icon_url: string | null
          id: string
          is_active: boolean
          verification_url: string | null
        }
        Insert: {
          badge_name: string
          badge_type: string
          created_at?: string
          description?: string | null
          display_order?: number
          icon_url?: string | null
          id?: string
          is_active?: boolean
          verification_url?: string | null
        }
        Update: {
          badge_name?: string
          badge_type?: string
          created_at?: string
          description?: string | null
          display_order?: number
          icon_url?: string | null
          id?: string
          is_active?: boolean
          verification_url?: string | null
        }
        Relationships: []
      }
      connected_apps: {
        Row: {
          app_icon: string | null
          app_name: string
          app_url: string
          category: string | null
          connected_at: string
          description: string | null
          id: string
          is_active: boolean
          last_used_at: string | null
          permissions: string[] | null
          user_id: string
        }
        Insert: {
          app_icon?: string | null
          app_name: string
          app_url: string
          category?: string | null
          connected_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          permissions?: string[] | null
          user_id: string
        }
        Update: {
          app_icon?: string | null
          app_name?: string
          app_url?: string
          category?: string | null
          connected_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          permissions?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      deal_ticker: {
        Row: {
          amount: number
          created_at: string
          deal_type: string
          exit_date: string | null
          id: string
          is_active: boolean
          roi_percentage: number | null
          token_symbol: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          deal_type: string
          exit_date?: string | null
          id?: string
          is_active?: boolean
          roi_percentage?: number | null
          token_symbol?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          deal_type?: string
          exit_date?: string | null
          id?: string
          is_active?: boolean
          roi_percentage?: number | null
          token_symbol?: string | null
        }
        Relationships: []
      }
      library_documents: {
        Row: {
          author: string | null
          category: string
          created_at: string
          description: string | null
          document_type: string
          file_url: string | null
          id: string
          is_featured: boolean
          title: string
          updated_at: string
          views: number | null
        }
        Insert: {
          author?: string | null
          category: string
          created_at?: string
          description?: string | null
          document_type: string
          file_url?: string | null
          id?: string
          is_featured?: boolean
          title: string
          updated_at?: string
          views?: number | null
        }
        Update: {
          author?: string | null
          category?: string
          created_at?: string
          description?: string | null
          document_type?: string
          file_url?: string | null
          id?: string
          is_featured?: boolean
          title?: string
          updated_at?: string
          views?: number | null
        }
        Relationships: []
      }
      live_metrics: {
        Row: {
          display_order: number
          id: string
          metric_name: string
          metric_value: string
          updated_at: string
        }
        Insert: {
          display_order?: number
          id?: string
          metric_name: string
          metric_value: string
          updated_at?: string
        }
        Update: {
          display_order?: number
          id?: string
          metric_name?: string
          metric_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      member_locations: {
        Row: {
          city: string | null
          country: string
          created_at: string
          id: string
          is_public: boolean
          latitude: number | null
          longitude: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          city?: string | null
          country: string
          created_at?: string
          id?: string
          is_public?: boolean
          latitude?: number | null
          longitude?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          country?: string
          created_at?: string
          id?: string
          is_public?: boolean
          latitude?: number | null
          longitude?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      membership_availability: {
        Row: {
          filled_slots: number
          id: string
          tier: string
          total_slots: number
          updated_at: string
          waitlist_count: number
        }
        Insert: {
          filled_slots?: number
          id?: string
          tier: string
          total_slots: number
          updated_at?: string
          waitlist_count?: number
        }
        Update: {
          filled_slots?: number
          id?: string
          tier?: string
          total_slots?: number
          updated_at?: string
          waitlist_count?: number
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          interests: Json | null
          is_active: boolean
          name: string | null
          referral_source: string | null
          subscribed_at: string
        }
        Insert: {
          email: string
          id?: string
          interests?: Json | null
          is_active?: boolean
          name?: string | null
          referral_source?: string | null
          subscribed_at?: string
        }
        Update: {
          email?: string
          id?: string
          interests?: Json | null
          is_active?: boolean
          name?: string | null
          referral_source?: string | null
          subscribed_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          id: string
          is_public: boolean | null
          updated_at: string
          user_id: string
          wallet_address: string | null
          x_handle: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_public?: boolean | null
          updated_at?: string
          user_id: string
          wallet_address?: string | null
          x_handle?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_public?: boolean | null
          updated_at?: string
          user_id?: string
          wallet_address?: string | null
          x_handle?: string | null
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referred_id: string
          referrer_id: string
          reward_amount: number | null
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          referred_id: string
          referrer_id: string
          reward_amount?: number | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referred_id?: string
          referrer_id?: string
          reward_amount?: number | null
          status?: string
        }
        Relationships: []
      }
      sample_downloads: {
        Row: {
          downloaded_at: string
          email: string
          id: string
          ip_address: string | null
          report_type: string
        }
        Insert: {
          downloaded_at?: string
          email: string
          id?: string
          ip_address?: string | null
          report_type: string
        }
        Update: {
          downloaded_at?: string
          email?: string
          id?: string
          ip_address?: string | null
          report_type?: string
        }
        Relationships: []
      }
      swap_transactions: {
        Row: {
          amount_in: number
          amount_out: number
          chain: string
          executed_at: string
          id: string
          price_impact: number | null
          status: string
          token_in: string
          token_out: string
          transaction_hash: string | null
          user_id: string
        }
        Insert: {
          amount_in: number
          amount_out: number
          chain: string
          executed_at?: string
          id?: string
          price_impact?: number | null
          status?: string
          token_in: string
          token_out: string
          transaction_hash?: string | null
          user_id: string
        }
        Update: {
          amount_in?: number
          amount_out?: number
          chain?: string
          executed_at?: string
          id?: string
          price_impact?: number | null
          status?: string
          token_in?: string
          token_out?: string
          transaction_hash?: string | null
          user_id?: string
        }
        Relationships: []
      }
      token_launches: {
        Row: {
          chain: string
          created_at: string
          description: string | null
          id: string
          initial_price: number | null
          launch_date: string | null
          liquidity_amount: number | null
          logo_url: string | null
          status: Database["public"]["Enums"]["launch_status"]
          telegram_url: string | null
          token_address: string | null
          token_name: string
          token_symbol: string
          total_supply: number
          twitter_url: string | null
          updated_at: string
          user_id: string
          website_url: string | null
        }
        Insert: {
          chain: string
          created_at?: string
          description?: string | null
          id?: string
          initial_price?: number | null
          launch_date?: string | null
          liquidity_amount?: number | null
          logo_url?: string | null
          status?: Database["public"]["Enums"]["launch_status"]
          telegram_url?: string | null
          token_address?: string | null
          token_name: string
          token_symbol: string
          total_supply: number
          twitter_url?: string | null
          updated_at?: string
          user_id: string
          website_url?: string | null
        }
        Update: {
          chain?: string
          created_at?: string
          description?: string | null
          id?: string
          initial_price?: number | null
          launch_date?: string | null
          liquidity_amount?: number | null
          logo_url?: string | null
          status?: Database["public"]["Enums"]["launch_status"]
          telegram_url?: string | null
          token_address?: string | null
          token_name?: string
          token_symbol?: string
          total_supply?: number
          twitter_url?: string | null
          updated_at?: string
          user_id?: string
          website_url?: string | null
        }
        Relationships: []
      }
      trading_bots: {
        Row: {
          ai_config: Json | null
          created_at: string
          id: string
          max_investment: number
          name: string
          status: Database["public"]["Enums"]["bot_status"]
          stop_loss_percentage: number | null
          strategy: string
          successful_trades: number | null
          take_profit_percentage: number | null
          target_tokens: string[]
          total_profit: number | null
          total_trades: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_config?: Json | null
          created_at?: string
          id?: string
          max_investment: number
          name: string
          status?: Database["public"]["Enums"]["bot_status"]
          stop_loss_percentage?: number | null
          strategy: string
          successful_trades?: number | null
          take_profit_percentage?: number | null
          target_tokens: string[]
          total_profit?: number | null
          total_trades?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_config?: Json | null
          created_at?: string
          id?: string
          max_investment?: number
          name?: string
          status?: Database["public"]["Enums"]["bot_status"]
          stop_loss_percentage?: number | null
          strategy?: string
          successful_trades?: number | null
          take_profit_percentage?: number | null
          target_tokens?: string[]
          total_profit?: number | null
          total_trades?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      upcoming_deals: {
        Row: {
          category: string
          created_at: string
          deal_name: string
          description: string | null
          expected_close_date: string | null
          highlights: Json | null
          id: string
          is_active: boolean
          is_featured: boolean
          min_investment: number | null
          stage: string
          target_raise: number | null
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          deal_name: string
          description?: string | null
          expected_close_date?: string | null
          highlights?: Json | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          min_investment?: number | null
          stage: string
          target_raise?: number | null
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          deal_name?: string
          description?: string | null
          expected_close_date?: string | null
          highlights?: Json | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          min_investment?: number | null
          stage?: string
          target_raise?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      user_rewards: {
        Row: {
          created_at: string
          id: string
          level: number
          points: number
          referral_code: string
          referral_count: number | null
          total_earned: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          level?: number
          points?: number
          referral_code: string
          referral_count?: number | null
          total_earned?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: number
          points?: number
          referral_code?: string
          referral_count?: number | null
          total_earned?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number
          chain: string
          created_at: string
          fee: number | null
          from_address: string | null
          id: string
          metadata: Json | null
          status: string
          to_address: string | null
          token_address: string | null
          token_symbol: string | null
          transaction_hash: string | null
          transaction_type: Database["public"]["Enums"]["transaction_type"]
          user_id: string
        }
        Insert: {
          amount: number
          chain: string
          created_at?: string
          fee?: number | null
          from_address?: string | null
          id?: string
          metadata?: Json | null
          status?: string
          to_address?: string | null
          token_address?: string | null
          token_symbol?: string | null
          transaction_hash?: string | null
          transaction_type: Database["public"]["Enums"]["transaction_type"]
          user_id: string
        }
        Update: {
          amount?: number
          chain?: string
          created_at?: string
          fee?: number | null
          from_address?: string | null
          id?: string
          metadata?: Json | null
          status?: string
          to_address?: string | null
          token_address?: string | null
          token_symbol?: string | null
          transaction_hash?: string | null
          transaction_type?: Database["public"]["Enums"]["transaction_type"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_referral_code: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      promote_user_to_admin: {
        Args: { user_email: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "architect" | "pioneer" | "initiate"
      bot_status: "active" | "paused" | "stopped"
      launch_status: "draft" | "pending" | "live" | "completed" | "cancelled"
      membership_status: "pending" | "approved" | "rejected" | "suspended"
      transaction_type:
        | "send"
        | "receive"
        | "swap"
        | "launch"
        | "bot_trade"
        | "reward"
        | "referral"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "architect", "pioneer", "initiate"],
      bot_status: ["active", "paused", "stopped"],
      launch_status: ["draft", "pending", "live", "completed", "cancelled"],
      membership_status: ["pending", "approved", "rejected", "suspended"],
      transaction_type: [
        "send",
        "receive",
        "swap",
        "launch",
        "bot_trade",
        "reward",
        "referral",
      ],
    },
  },
} as const
