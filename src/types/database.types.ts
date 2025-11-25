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
      users: {
        Row: {
          id: string
          auth_id: string | null
          name: string
          email: string
          role: 'SUPER_ADMIN' | 'ADMIN' | 'SELLER' | 'VIEWER'
          is_active: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          auth_id?: string | null
          name: string
          email: string
          role?: 'SUPER_ADMIN' | 'ADMIN' | 'SELLER' | 'VIEWER'
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          auth_id?: string | null
          name?: string
          email?: string
          role?: 'SUPER_ADMIN' | 'ADMIN' | 'SELLER' | 'VIEWER'
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      agencies: {
        Row: {
          id: string
          name: string
          city: string | null
          timezone: string | null
        }
        Insert: {
          id?: string
          name: string
          city?: string | null
          timezone?: string | null
        }
        Update: {
          id?: string
          name?: string
          city?: string | null
          timezone?: string | null
        }
      }
      leads: {
        Row: {
          id: string
          agency_id: string | null
          source: string | null
          external_id: string | null
          trello_url: string | null
          status: 'NEW' | 'IN_PROGRESS' | 'QUOTED' | 'WON' | 'LOST' | null
          region: 'ARGENTINA' | 'CARIBE' | 'BRASIL' | 'EUROPA' | 'EEUU' | 'OTROS' | 'CRUCEROS' | null
          destination: string | null
          contact_name: string | null
          contact_phone: string | null
          contact_email: string | null
          contact_instagram: string | null
          assigned_seller_id: string | null
          notes: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          agency_id?: string | null
          source?: string | null
          external_id?: string | null
          trello_url?: string | null
          status?: 'NEW' | 'IN_PROGRESS' | 'QUOTED' | 'WON' | 'LOST' | null
          region?: 'ARGENTINA' | 'CARIBE' | 'BRASIL' | 'EUROPA' | 'EEUU' | 'OTROS' | 'CRUCEROS' | null
          destination?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          contact_instagram?: string | null
          assigned_seller_id?: string | null
          notes?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          agency_id?: string | null
          source?: string | null
          external_id?: string | null
          trello_url?: string | null
          status?: 'NEW' | 'IN_PROGRESS' | 'QUOTED' | 'WON' | 'LOST' | null
          region?: 'ARGENTINA' | 'CARIBE' | 'BRASIL' | 'EUROPA' | 'EEUU' | 'OTROS' | 'CRUCEROS' | null
          destination?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          contact_instagram?: string | null
          assigned_seller_id?: string | null
          notes?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      customers: {
        Row: {
          id: string
          first_name: string
          last_name: string
          phone: string | null
          email: string | null
          instagram_handle: string | null
          document_type: string | null
          document_number: string | null
          date_of_birth: string | null
          nationality: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          first_name: string
          last_name: string
          phone?: string | null
          email?: string | null
          instagram_handle?: string | null
          document_type?: string | null
          document_number?: string | null
          date_of_birth?: string | null
          nationality?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          first_name?: string
          last_name?: string
          phone?: string | null
          email?: string | null
          instagram_handle?: string | null
          document_type?: string | null
          document_number?: string | null
          date_of_birth?: string | null
          nationality?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      operations: {
        Row: {
          id: string
          agency_id: string | null
          lead_id: string | null
          seller_id: string | null
          operator_id: string | null
          type: 'FLIGHT' | 'HOTEL' | 'PACKAGE' | 'CRUISE' | 'TRANSFER' | 'MIXED'
          origin: string | null
          destination: string | null
          departure_date: string | null
          return_date: string | null
          adults: number | null
          children: number | null
          infants: number | null
          status: 'PRE_RESERVATION' | 'RESERVED' | 'CONFIRMED' | 'CANCELLED' | 'TRAVELLED' | 'CLOSED' | null
          sale_amount_total: number | null
          operator_cost: number | null
          currency: string | null
          margin_amount: number | null
          margin_percentage: number | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          agency_id?: string | null
          lead_id?: string | null
          seller_id?: string | null
          operator_id?: string | null
          type: 'FLIGHT' | 'HOTEL' | 'PACKAGE' | 'CRUISE' | 'TRANSFER' | 'MIXED'
          origin?: string | null
          destination?: string | null
          departure_date?: string | null
          return_date?: string | null
          adults?: number | null
          children?: number | null
          infants?: number | null
          status?: 'PRE_RESERVATION' | 'RESERVED' | 'CONFIRMED' | 'CANCELLED' | 'TRAVELLED' | 'CLOSED' | null
          sale_amount_total?: number | null
          operator_cost?: number | null
          currency?: string | null
          margin_amount?: never
          margin_percentage?: number | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          agency_id?: string | null
          lead_id?: string | null
          seller_id?: string | null
          operator_id?: string | null
          type?: 'FLIGHT' | 'HOTEL' | 'PACKAGE' | 'CRUISE' | 'TRANSFER' | 'MIXED'
          origin?: string | null
          destination?: string | null
          departure_date?: string | null
          return_date?: string | null
          adults?: number | null
          children?: number | null
          infants?: number | null
          status?: 'PRE_RESERVATION' | 'RESERVED' | 'CONFIRMED' | 'CANCELLED' | 'TRAVELLED' | 'CLOSED' | null
          sale_amount_total?: number | null
          operator_cost?: number | null
          currency?: string | null
          margin_amount?: never
          margin_percentage?: number | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      documents: {
        Row: {
          id: string
          operation_id: string | null
          customer_id: string | null
          type: 'PASSPORT' | 'DNI' | 'VOUCHER' | 'INVOICE' | 'PAYMENT_PROOF' | 'OTHER'
          file_url: string
          uploaded_by_user_id: string | null
          uploaded_at: string | null
        }
        Insert: {
          id?: string
          operation_id?: string | null
          customer_id?: string | null
          type: 'PASSPORT' | 'DNI' | 'VOUCHER' | 'INVOICE' | 'PAYMENT_PROOF' | 'OTHER'
          file_url: string
          uploaded_by_user_id?: string | null
          uploaded_at?: string | null
        }
        Update: {
          id?: string
          operation_id?: string | null
          customer_id?: string | null
          type?: 'PASSPORT' | 'DNI' | 'VOUCHER' | 'INVOICE' | 'PAYMENT_PROOF' | 'OTHER'
          file_url?: string
          uploaded_by_user_id?: string | null
          uploaded_at?: string | null
        }
      }
    }
    Views: {
      [_: string]: never
    }
    Functions: {
      [_: string]: never
    }
    Enums: {
      user_role: 'SUPER_ADMIN' | 'ADMIN' | 'SELLER' | 'VIEWER'
      lead_status: 'NEW' | 'IN_PROGRESS' | 'QUOTED' | 'WON' | 'LOST'
      region_enum: 'ARGENTINA' | 'CARIBE' | 'BRASIL' | 'EUROPA' | 'EEUU' | 'OTROS' | 'CRUCEROS'
      operation_type: 'FLIGHT' | 'HOTEL' | 'PACKAGE' | 'CRUISE' | 'TRANSFER' | 'MIXED'
      operation_status: 'PRE_RESERVATION' | 'RESERVED' | 'CONFIRMED' | 'CANCELLED' | 'TRAVELLED' | 'CLOSED'
      customer_role: 'MAIN' | 'COMPANION'
      payer_type: 'CUSTOMER' | 'OPERATOR'
      payment_direction: 'INCOME' | 'EXPENSE'
      payment_method: 'CASH' | 'CREDIT_CARD' | 'BANK_TRANSFER' | 'MERCADOPAGO'
      payment_status: 'PENDING' | 'PAID' | 'OVERDUE'
      movement_type: 'INCOME' | 'EXPENSE'
      movement_category: 'SALE' | 'COMMISSION' | 'REFUND' | 'OPERATOR_PAYMENT' | 'MISC'
      commission_type: 'SELLER' | 'AGENCY'
      commission_basis: 'FIXED_PERCENTAGE' | 'FIXED_AMOUNT'
      commission_status: 'PENDING' | 'PAID'
      document_type_enum: 'PASSPORT' | 'DNI' | 'VOUCHER' | 'INVOICE' | 'PAYMENT_PROOF' | 'OTHER'
      alert_type: 'PAYMENT_DUE' | 'OPERATOR_DUE' | 'UPCOMING_TRIP' | 'MISSING_DOC' | 'GENERIC'
      alert_status: 'PENDING' | 'DONE' | 'IGNORED'
    }
  }
}
