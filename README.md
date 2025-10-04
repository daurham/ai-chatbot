# AI Chatbot

A modern, responsive AI chatbot built with React and TypeScript that integrates with a streaming AI API.

## Features

- 🤖 **Real-time AI streaming** - Get responses as they're generated
- 💬 **Modern chat interface** - Clean, responsive design
- ⚡ **TypeScript** - Full type safety and better development experience
- 📱 **Mobile responsive** - Works great on all devices
- 🎨 **Beautiful UI** - Gradient backgrounds and smooth animations
- ⌨️ **Keyboard shortcuts** - Press Enter to send messages

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Configuration

The chatbot is configured to use the AI streaming API at `ai.daurham.com`. You can modify the API settings in `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://ai.daurham.com/ai/stream/',
  API_KEY: '1212',
} as const;
```

## API Integration

The chatbot integrates with your streaming AI endpoint:

- **URL:** `https://ai.daurham.com/ai/stream/`
- **Method:** POST
- **Headers:** 
  - `Content-Type: application/json`
  - `x-api-key: 1212`
- **Body:** `{ "query": "user message" }`

The response is streamed in real-time and displayed as it arrives.

## Project Structure

```
src/
├── components/
│   ├── ChatBot.tsx      # Main chatbot component
│   └── ChatBot.css      # Chatbot styles
├── config/
│   └── api.ts           # API configuration
├── App.tsx              # Main app component
├── App.css              # App styles
├── index.tsx            # App entry point
└── index.css            # Global styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Deployment

This app is ready to be deployed to Vercel:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   - Connect your GitHub repository to Vercel
   - Vercel will automatically detect it's a React app
   - Deploy with default settings

## Customization

### Styling
- Modify `src/components/ChatBot.css` for chatbot-specific styles
- Update `src/App.css` for overall app styling
- Change colors, fonts, and layout as needed

### API Configuration
- Update `src/config/api.ts` to change API endpoint or key
- Add environment variables if needed
- Modify request/response handling in `ChatBot.tsx`

### Features
- Add message persistence (localStorage)
- Implement conversation history
- Add file upload support
- Include typing indicators
- Add message reactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for your own applications.
