# Live Support Chat System

A complete real-time support chat application with customer interface and agent dashboard, built with Next.js 16 and Supabase.

## Features

### Customer Chat Interface (`/chat`)
- Simple onboarding form with name and email
- Real-time messaging with support agents
- Clean, modern UI with message bubbles
- Auto-scrolling chat interface
- Live message updates using Supabase subscriptions

### Agent Dashboard (`/dashboard`)
- View all customer conversations in one place
- Real-time conversation and message updates
- Quick stats showing active and resolved conversations
- Conversation status management (Active, Resolved, Closed)
- Multi-conversation support with conversation list
- Professional chat interface for agent responses

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: Supabase (PostgreSQL)
- **Real-time**: Supabase Realtime subscriptions
- **UI**: shadcn/ui components with Tailwind CSS
- **TypeScript**: Full type safety

## Database Schema

The system uses two main tables:

### Conversations Table
- Stores chat sessions with customer information
- Tracks conversation status (active, resolved, closed)
- Automatically updates timestamp when new messages arrive

### Messages Table
- Stores individual chat messages
- Links to conversations via foreign key
- Tracks sender type (customer or agent)
- Includes timestamps for message ordering

## Getting Started

1. **Run the database script**: The SQL migration file `scripts/001_create_chat_tables.sql` will create all necessary tables, indexes, and triggers

2. **Access the customer chat**: Navigate to `/chat` to start a new conversation

3. **Access the agent dashboard**: Navigate to `/dashboard` to manage conversations

## Real-Time Features

Both interfaces use Supabase Realtime subscriptions to:
- Receive new messages instantly
- Update conversation lists in real-time
- Reflect status changes across all connected clients
- Provide a seamless chat experience without polling

## Security

- Row Level Security (RLS) policies are enabled on all tables
- Public access is allowed for the chat demo (customize policies for production)
- All database operations use Supabase client with proper authentication patterns

## Customization

To customize for production:
- Add authentication for agents in the dashboard
- Update RLS policies to restrict data access
- Add file upload support for attachments
- Implement typing indicators
- Add email notifications for new conversations
