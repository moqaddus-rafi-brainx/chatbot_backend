# Chatbot Task

A simple Node.js chatbot API built with Express.

## Features

- RESTful API endpoints
- Simple chatbot logic
- CORS enabled
- Environment variable support
- Development mode with auto-reload

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 3000 (or the port specified in your `.env` file).

## API Endpoints

### GET /
Returns a welcome message.

### POST /chat
Send a message to the chatbot.

**Request Body:**
```json
{
  "message": "Hello"
}
```

**Response:**
```json
{
  "message": "Hello! How can I help you today?",
  "timestamp": "2023-07-23T16:06:00.000Z"
}
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

## Project Structure

```
chatbot-task/
├── index.js          # Main server file
├── package.json      # Project dependencies and scripts
├── .gitignore        # Git ignore rules
└── README.md         # Project documentation
```

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Cross-Origin Resource Sharing middleware
- **dotenv**: Environment variable loader
- **nodemon**: Development server with auto-reload (dev dependency)

## Scripts

- `npm start`: Start the production server
- `npm run dev`: Start the development server with auto-reload
- `npm test`: Run tests (not implemented yet) 