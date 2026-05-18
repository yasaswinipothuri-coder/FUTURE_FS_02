# Client Lead Management System (Mini CRM)

A full-stack CRM application for managing client leads with authentication, lead tracking, status updates, and notes.

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React.js
- Axios for API calls
- CSS for styling

## Features

- **Authentication**: Secure login/registration with JWT tokens
- **Lead Management**: Full CRUD operations for leads
- **Status Tracking**: Update lead status (new, contacted, converted, lost)
- **Notes System**: Add and view notes for each lead
- **Filtering**: Filter leads by status
- **Follow-up Dates**: Schedule follow-ups for leads
- **Source Tracking**: Track lead sources (website, referral, social media, email, other)

## Setup Instructions

### Prerequisites
- Node.js installed (v14 or higher)
- npm or yarn
- MongoDB Atlas account (FREE) - [Sign up here](https://www.mongodb.com/cloud/atlas/register)

### MongoDB Atlas Setup (FREE - No local installation needed)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (select FREE tier)
3. Create a database user:
   - Go to Database Access → Add New Database User
   - Set username and password (save these!)
4. Whitelist IP addresses:
   - Go to Network Access → Add IP Address
   - Select "Allow Access from Anywhere" (0.0.0.0/0) for development
5. Get your connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file using `.env.example` as template:
```bash
cp .env.example .env
```

4. Edit `.env` file and replace:
   - `<username>` with your MongoDB Atlas username
   - `<password>` with your MongoDB Atlas password (URL encoded if needed)
   - `cluster` with your actual cluster name from connection string
   - Set a secure JWT_SECRET

Example `.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://myuser:mypassword@mycluster.mongodb.net/crm_db?retryWrites=true&w=majority
JWT_SECRET=secure_random_string_here
```

5. Start the backend server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Initial Setup

1. Create a free MongoDB Atlas account and set up your cluster (see above)
2. Configure your `.env` file with your MongoDB Atlas connection string
3. Start the backend server (it will connect to MongoDB Atlas)
4. Start the frontend server
5. Open `http://localhost:3000` in your browser
6. Register a new admin account (click "Register" on the login page)
7. Login with your credentials
8. Start adding leads!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Leads (Protected - requires JWT token)
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `PATCH /api/leads/:id/status` - Update lead status
- `POST /api/leads/:id/notes` - Add note to lead
- `DELETE /api/leads/:id` - Delete lead

## Usage

1. **Login**: Use your registered credentials to access the dashboard
2. **Add Lead**: Click "+ Add Lead" button to create a new lead
3. **View Details**: Click on any lead to view full details
4. **Update Status**: Change lead status from the detail panel
5. **Add Notes**: Add notes to track interactions with leads
6. **Filter**: Use the filter buttons to view leads by status
7. **Edit/Delete**: Edit lead information or delete leads from the detail panel

## Database Schema

### Lead
- name (String, required)
- email (String, required, unique)
- phone (String)
- source (String, enum: website, referral, social_media, email, other)
- status (String, enum: new, contacted, converted, lost, default: new)
- notes (Array of objects with content and createdAt)
- followUpDate (Date)
- createdAt (Date)
- updatedAt (Date)

### User
- username (String, required, unique)
- password (String, required - hashed)
- createdAt (Date)

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes
- CORS enabled for frontend-backend communication

## Future Enhancements

- Email notifications for follow-ups
- Lead export to CSV
- Advanced search and filtering
- Dashboard analytics and charts
- Multi-user support with roles
- Lead assignment to team members

## Important Notes

- This application uses MongoDB Atlas (cloud database) - no local MongoDB installation required
- Each user needs their own MongoDB Atlas account and connection string
- The `.env` file is not included in git (for security) - users must create it from `.env.example`
- MongoDB Atlas free tier includes 512MB storage - sufficient for development and small projects
- For production, consider upgrading to a paid tier or using a different database solution
