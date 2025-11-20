-- Create conversations table to store chat sessions
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  status text not null default 'active' check (status in ('active', 'resolved', 'closed')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create messages table to store individual chat messages
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_type text not null check (sender_type in ('customer', 'agent')),
  sender_name text not null,
  content text not null,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

-- RLS Policies for conversations (public access for customer chat, authenticated for agents)
create policy "Anyone can create conversations"
  on public.conversations for insert
  with check (true);

create policy "Anyone can view conversations"
  on public.conversations for select
  using (true);

create policy "Anyone can update conversations"
  on public.conversations for update
  using (true);

-- RLS Policies for messages (public access for customer chat, authenticated for agents)
create policy "Anyone can create messages"
  on public.messages for insert
  with check (true);

create policy "Anyone can view messages"
  on public.messages for select
  using (true);

-- Create indexes for better performance
create index if not exists idx_conversations_status on public.conversations(status);
create index if not exists idx_conversations_created_at on public.conversations(created_at desc);
create index if not exists idx_messages_conversation_id on public.messages(conversation_id);
create index if not exists idx_messages_created_at on public.messages(created_at);

-- Create function to update conversation updated_at timestamp
create or replace function public.update_conversation_timestamp()
returns trigger
language plpgsql
as $$
begin
  update public.conversations
  set updated_at = now()
  where id = new.conversation_id;
  return new;
end;
$$;

-- Create trigger to update conversation timestamp when new message is added
drop trigger if exists on_message_created on public.messages;
create trigger on_message_created
  after insert on public.messages
  for each row
  execute function public.update_conversation_timestamp();
