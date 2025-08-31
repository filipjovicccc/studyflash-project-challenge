# My Notes

## Chat UI
- Implemented chat with AI messages streaming.
- Messages aligned like ChatGPT mobile on iOS and Android.
- Separated chat messages into AI and user messages.
- Typing indicator shows "..." when AI is generating a response.
- Messages are scrollable and preserve history.

## Weather feature
- Attempted to implement weather tool using Gemini API.
- Due to Gemini restrictions, AI cannot access live weather data.
- Created mock weather tool for demonstration purposes.
- Tool returns random temperature values to simulate weather responses.

## Folder structure
- Split components into `MessageList` and `MessageInput`.
- Styles scoped per component using `StyleSheet` directly below each component.


## API Key
- API key loaded from `env.ts`.
- Key is imported simply without using `dotenv`.
- Used with `GoogleGenerativeAI` to authenticate requests.

## Other Notes
- Components are reusable and isolated for clarity.
- `ScrollView` implemented for smooth chat experience.
- Input field auto-clears after sending a message.
- Messages can be copied using clipboard functionality.
- No third-party state management (e.g., Redux) used; React `useState` handles all state.
