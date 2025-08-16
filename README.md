# AI Meeting Summarizer

A full-stack application that uses AI to generate, edit, and share meeting summaries. The application allows users to upload meeting transcripts, generate AI-powered summaries, edit them, and share them via email.

## Features

- **AI-Powered Summarization**: Generate concise summaries from meeting transcripts using Groq's AI.
- **Custom Instructions**: Provide specific instructions for the summary (e.g., "Summarize in bullet points for executives").
- **Editable Summaries**: Edit the generated summaries before sharing.
- **Email Sharing**: Share summaries with multiple recipients via email.
- **Responsive Design**: Works on both desktop and mobile devices.

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **AI**: Groq API
- **Email**: Nodemailer
- **Styling**: Inline CSS with a clean, modern design

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Groq API key
- Gmail account (for sending emails)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/agarwal66/ai-meeting-summarizer.git
cd ai-meeting-summarizer
```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   PORT=5000
   GROQ_API_KEY=your_groq_api_key
   EMAIL_USER=your_gmail_address@gmail.com
   EMAIL_PASS=your_gmail_app_password
   ```

   > **Note**: For Gmail, you'll need to generate an App Password if you have 2FA enabled. Go to your Google Account > Security > App passwords to generate one.

4. Start the backend server:
   ```bash
   npm start
   ```
   The backend will be available at `http://localhost:5000`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The application will open in your default browser at `http://localhost:3000`

## Usage

1. **Generate a Summary**:
   - Paste your meeting transcript in the text area
   - Add custom instructions (optional)
   - Click "Generate Summary"

2. **Edit the Summary**:
   - Review the AI-generated summary
   - Click "Edit Summary" to make changes
   - Click "Save Changes" when done

3. **Share the Summary**:
   - Click "Share This Summary"
   - Enter recipient email addresses (comma-separated)
   - Click "Send Email"

## Environment Variables

### Backend (`.env`)
- `PORT`: Port number for the backend server (default: 5000)
- `GROQ_API_KEY`: Your Groq API key
- `EMAIL_USER`: Your Gmail address for sending emails
- `EMAIL_PASS`: Your Gmail app password

## Project Structure

```
ai-meeting-summarizer/
├── backend/
│   ├── node_modules/
│   ├── routes/
│   │   ├── summarize.js
│   │   └── sendEmail.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadTranscript.js
│   │   │   ├── SummaryEditor.js
│   │   │   └── EmailSender.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Troubleshooting

- **Email Not Sending**:
  - Ensure you've set up the correct Gmail credentials in the `.env` file
  - Check if "Less secure app access" is enabled in your Google Account settings or use an App Password
  - Verify that your firewall or antivirus isn't blocking the connection

- **API Errors**:
  - Check that your Groq API key is valid and has sufficient credits
  - Ensure the backend server is running and accessible from the frontend

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

- [Groq](https://groq.com/) for the AI summarization API
- [React](https://reactjs.org/) for the frontend framework
- [Express](https://expressjs.com/) for the backend server
- [Nodemailer](https://nodemailer.com/) for email functionality
