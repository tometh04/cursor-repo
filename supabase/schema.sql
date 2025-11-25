-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- USERS
create type user_role as enum ('SUPER_ADMIN', 'ADMIN', 'SELLER', 'VIEWER');

create table users (
  id uuid primary key default uuid_generate_v4(),
  auth_id uuid references auth.users(id),
  name text not null,
  email text not null,
  role user_role not null default 'VIEWER',
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- AGENCIES
create table agencies (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  city text,
  timezone text default 'America/Argentina/Buenos_Aires'
);

-- USER_AGENCIES
create table user_agencies (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  agency_id uuid references agencies(id) on delete cascade
);

-- LEADS
create type lead_status as enum ('NEW', 'IN_PROGRESS', 'QUOTED', 'WON', 'LOST');
create type region_enum as enum ('ARGENTINA', 'CARIBE', 'BRASIL', 'EUROPA', 'EEUU', 'OTROS', 'CRUCEROS');

create table leads (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid references agencies(id),
  source text,
  external_id text,
  trello_url text,
  status lead_status default 'NEW',
  region region_enum,
  destination text,
  contact_name text,
  contact_phone text,
  contact_email text,
  contact_instagram text,
  assigned_seller_id uuid references users(id),
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- CUSTOMERS
create table customers (
  id uuid primary key default uuid_generate_v4(),
  first_name text not null,
  last_name text not null,
  phone text,
  email text,
  instagram_handle text,
  document_type text,
  document_number text,
  date_of_birth date,
  nationality text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- OPERATORS
create table operators (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  contact_name text,
  contact_email text,
  contact_phone text,
  credit_limit numeric,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- OPERATIONS
create type operation_type as enum ('FLIGHT', 'HOTEL', 'PACKAGE', 'CRUISE', 'TRANSFER', 'MIXED');
create type operation_status as enum ('PRE_RESERVATION', 'RESERVED', 'CONFIRMED', 'CANCELLED', 'TRAVELLED', 'CLOSED');

create table operations (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid references agencies(id),
  lead_id uuid references leads(id),
  seller_id uuid references users(id),
  operator_id uuid references operators(id),
  type operation_type not null,
  origin text,
  destination text,
  departure_date timestamptz,
  return_date timestamptz,
  adults integer default 1,
  children integer default 0,
  infants integer default 0,
  status operation_status default 'PRE_RESERVATION',
  sale_amount_total numeric default 0,
  operator_cost numeric default 0,
  currency text default 'USD',
  margin_amount numeric generated always as (sale_amount_total - operator_cost) stored,
  margin_percentage numeric, -- Can be calculated
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- OPERATION_CUSTOMERS
create type customer_role as enum ('MAIN', 'COMPANION');

create table operation_customers (
  id uuid primary key default uuid_generate_v4(),
  operation_id uuid references operations(id) on delete cascade,
  customer_id uuid references customers(id),
  role customer_role default 'COMPANION'
);

-- PAYMENTS
create type payer_type as enum ('CUSTOMER', 'OPERATOR');
create type payment_direction as enum ('INCOME', 'EXPENSE');
create type payment_method as enum ('CASH', 'CREDIT_CARD', 'BANK_TRANSFER', 'MERCADOPAGO');
create type payment_status as enum ('PENDING', 'PAID', 'OVERDUE');

create table payments (
  id uuid primary key default uuid_generate_v4(),
  operation_id uuid references operations(id) on delete cascade,
  payer_type payer_type not null,
  direction payment_direction not null,
  method payment_method,
  amount numeric not null,
  currency text default 'USD',
  date_due timestamptz,
  date_paid timestamptz,
  status payment_status default 'PENDING',
  reference text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- CASH_MOVEMENTS
create type movement_type as enum ('INCOME', 'EXPENSE');
create type movement_category as enum ('SALE', 'COMMISSION', 'REFUND', 'OPERATOR_PAYMENT', 'MISC');

create table cash_movements (
  id uuid primary key default uuid_generate_v4(),
  operation_id uuid references operations(id),
  user_id uuid references users(id),
  type movement_type not null,
  category movement_category not null,
  amount numeric not null,
  currency text default 'USD',
  movement_date timestamptz default now(),
  notes text,
  created_at timestamptz default now()
);

-- COMMISSION_RULES
create type commission_type as enum ('SELLER', 'AGENCY');
create type commission_basis as enum ('FIXED_PERCENTAGE', 'FIXED_AMOUNT');

create table commission_rules (
  id uuid primary key default uuid_generate_v4(),
  type commission_type not null,
  basis commission_basis not null,
  value numeric not null,
  destination_region region_enum,
  agency_id uuid references agencies(id),
  valid_from timestamptz,
  valid_to timestamptz
);

-- COMMISSION_RECORDS
create type commission_status as enum ('PENDING', 'PAID');

create table commission_records (
  id uuid primary key default uuid_generate_v4(),
  operation_id uuid references operations(id),
  seller_id uuid references users(id),
  agency_id uuid references agencies(id),
  amount numeric not null,
  status commission_status default 'PENDING',
  date_calculated timestamptz default now(),
  date_paid timestamptz
);

-- DOCUMENTS
create type document_type_enum as enum ('PASSPORT', 'DNI', 'VOUCHER', 'INVOICE', 'PAYMENT_PROOF', 'OTHER');

create table documents (
  id uuid primary key default uuid_generate_v4(),
  operation_id uuid references operations(id),
  customer_id uuid references customers(id),
  type document_type_enum not null,
  file_url text not null,
  uploaded_by_user_id uuid references users(id),
  uploaded_at timestamptz default now()
);

-- ALERTS
create type alert_type as enum ('PAYMENT_DUE', 'OPERATOR_DUE', 'UPCOMING_TRIP', 'MISSING_DOC', 'GENERIC');
create type alert_status as enum ('PENDING', 'DONE', 'IGNORED');

create table alerts (
  id uuid primary key default uuid_generate_v4(),
  operation_id uuid references operations(id),
  customer_id uuid references customers(id),
  user_id uuid references users(id),
  type alert_type not null,
  description text,
  date_due timestamptz,
  status alert_status default 'PENDING',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- SETTINGS_TRELLO
create table settings_trello (
  id uuid primary key default uuid_generate_v4(),
  agency_id uuid references agencies(id) unique,
  trello_api_key text,
  trello_token text,
  board_id text,
  list_status_mapping jsonb,
  list_region_mapping jsonb
);
