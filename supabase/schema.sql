-- Maarifasasa FinanceOS Core Schema

create extension if not exists "uuid-ossp";

-- Organizations & RBAC Elements
create table public.organizations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  currency text default 'UGX',
  timezone text default 'Africa/Kampala',
  created_at timestamp with time zone default now()
);

create table public.branches (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  country text not null,
  created_at timestamp with time zone default now()
);

create table public.business_units (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  created_at timestamp with time zone default now()
);

-- Links to Supabase Auth
create table public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade, 
  email text not null,
  full_name text not null,
  role text not null check (role in ('Super Admin', 'Finance Manager', 'Accountant', 'Department Head')),
  organization_id uuid references public.organizations(id) on delete cascade,
  created_at timestamp with time zone default now()
);

-- Core Accounting
create table public.chart_of_accounts (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  code text not null,
  name text not null,
  type text not null check (type in ('Asset', 'Liability', 'Equity', 'Revenue', 'Expense')),
  status text default 'Active',
  created_at timestamp with time zone default now()
);

create table public.journal_entries (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  entry_date date not null,
  reference text,
  status text default 'Draft' check (status in ('Draft', 'Posted', 'Voided')),
  created_by uuid references public.user_profiles(id),
  created_at timestamp with time zone default now()
);

create table public.journal_lines (
  id uuid primary key default uuid_generate_v4(),
  journal_entry_id uuid references public.journal_entries(id) on delete cascade,
  account_id uuid references public.chart_of_accounts(id) on delete restrict,
  description text,
  debit numeric default 0,
  credit numeric default 0,
  created_at timestamp with time zone default now()
);

-- Accounts Receivable
create table public.customers (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  status text default 'Active',
  created_at timestamp with time zone default now()
);

create table public.invoices (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete restrict,
  invoice_number text not null,
  issue_date date not null,
  due_date date not null,
  amount numeric not null,
  status text default 'Draft' check (status in ('Draft', 'Sent', 'Partial', 'Paid', 'Overdue', 'Cancelled')),
  created_at timestamp with time zone default now()
);

-- Accounts Payable
create table public.vendors (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  category text,
  contact_person text,
  phone text,
  status text default 'Active',
  created_at timestamp with time zone default now()
);

create table public.bills (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  vendor_id uuid references public.vendors(id) on delete restrict,
  bill_number text not null,
  issue_date date not null,
  due_date date not null,
  amount numeric not null,
  status text default 'Pending Approval' check (status in ('Draft', 'Pending Approval', 'Approved', 'Paid', 'Overdue')),
  created_at timestamp with time zone default now()
);

-- Banking & Reconciliations
create table public.bank_accounts (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  type text not null check (type in ('Bank', 'Mobile Money', 'Petty Cash')),
  currency text default 'UGX',
  account_number text,
  created_at timestamp with time zone default now()
);

create table public.bank_transactions (
  id uuid primary key default uuid_generate_v4(),
  bank_account_id uuid references public.bank_accounts(id) on delete cascade,
  transaction_date date not null,
  description text,
  amount numeric not null,
  match_status text default 'Unmatched' check (match_status in ('Unmatched', 'Matched', 'Ignored')),
  created_at timestamp with time zone default now()
);

-- Payroll & HR
create table public.employees (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  department text not null,
  base_salary numeric not null,
  status text default 'Active',
  created_at timestamp with time zone default now()
);

create table public.payroll_runs (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  period text not null,
  status text default 'Processing' check (status in ('Processing', 'Pending Approval', 'Approved', 'Paid')),
  total_gross numeric not null,
  total_net numeric not null,
  created_at timestamp with time zone default now()
);

-- Contractors & Payouts
create table public.contractors (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  role text not null,
  hourly_rate numeric not null,
  status text default 'Active',
  created_at timestamp with time zone default now()
);

create table public.payouts (
  id uuid primary key default uuid_generate_v4(),
  contractor_id uuid references public.contractors(id) on delete cascade,
  period text not null,
  hours_worked numeric not null,
  amount numeric not null,
  status text default 'Pending' check (status in ('Pending', 'Approved', 'Paid')),
  created_at timestamp with time zone default now()
);

-- Learner Finance
create table public.cohorts (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  program_name text not null,
  start_date date,
  end_date date,
  status text default 'Active',
  created_at timestamp with time zone default now()
);

create table public.learner_bills (
  id uuid primary key default uuid_generate_v4(),
  cohort_id uuid references public.cohorts(id) on delete cascade,
  learner_name text not null,
  fee_plan text not null,
  balance_due numeric not null,
  status text default 'Unpaid' check (status in ('Unpaid', 'Partial', 'Paid')),
  created_at timestamp with time zone default now()
);

-- Project Finance
create table public.projects (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade,
  client_name text not null,
  project_name text not null,
  total_budget numeric not null,
  amount_spent numeric default 0,
  status text default 'In Progress' check (status in ('Planning', 'In Progress', 'Completed', 'Cancelled')),
  created_at timestamp with time zone default now()
);

-- Future implementations can add RLS triggers spanning this baseline structure.

-- Enable Row Level Security (RLS) on user_profiles
alter table public.user_profiles enable row level security;

-- Create policy for users to see their own profile
create policy "Users can view their own profile"
  on public.user_profiles for select
  using ( auth.uid() = id );

create policy "Users can update their own profile"
  on public.user_profiles for update
  using ( auth.uid() = id );

-- Create trigger to automatically create a profile for new users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.user_profiles (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', 'New User'), 'Department Head');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
