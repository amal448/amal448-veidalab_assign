How to run
1. Install dependencies
npm install
2. Create .env file

Create a .env file in the project root:

SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
PORT=3000
3. Start the server
npm start

Server will start on:

http://localhost:3000
API Endpoint
POST /ask-jiji
Request
POST /ask-jiji

Headers:

Authorization: Bearer <SUPABASE_ACCESS_TOKEN>
Content-Type: application/json

Body:

{
  "query": "Explain RAG"
}
Response
{
  "query_id": "uuid",
  "answer": "string",
  "resources": [
    {
      "id": "uuid",
      "title": "string",
      "type": "ppt | video",
      "file_url": "string"
    }
  ]
}
How the flow works

The user sends a query to the /ask-jiji endpoint.

The backend validates the request.

The backend verifies the user using Supabase Auth.

The query is stored in the queries table.

A mocked AI answer is generated.

The generated answer is saved in the same query record.

Learning resources are fetched from the resources table.

A structured response containing the answer and resource links is returned.

Authentication & RLS

This project uses Supabase authentication.

The backend receives a Supabase access token from the client and verifies the user using Supabase Auth.
For all database operations, a Supabase client is created using the user’s JWT token.

Row Level Security (RLS) is enabled and enforced on all main tables:

profiles

queries

resources

RLS policies ensure that:

users can only insert, read and update their own records in the queries table

users can only access their own profile

authenticated users can read shared learning resources

The backend uses only the Supabase anon key and relies on RLS for access control.
The service role key is not used.

Database Schema

The project uses the following main tables:

profiles

queries (includes answer_text)

resources (ppt / video links)

Supabase Storage is used to store learning materials, and their public URLs are stored in the resources table.