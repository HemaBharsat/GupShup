# GupShup • Real-time group chat

[Open the live app](https://gup-shup-eight.vercel.app) · [Chat component](frontend/src/components/SingleChat.js) · [Express and Socket.IO server](backend/server.js)

Choose **As Guest**, then **Login** to explore the interface. The demo account is shared. Keep personal information out of it. The free backend can take a minute to wake up.

![group+notif](https://github.com/HemaBharsat/GupShup/assets/121272688/367b8da0-27a1-4b03-a9ab-b2855067c691)

## How a message travels

1. React sends the message to the Express API through a Vercel rewrite. MongoDB stores the conversation.
2. The sender publishes the saved message through Socket.IO on Render. The receiving client updates the current conversation or shows a notification.
3. The chat component removes the previous listener when its effect reruns. Functional state updates preserve messages that arrive in quick succession.

## Engineering decisions

| Problem | Implementation |
|---|---|
| A direct visit to /chats must load the React app | [Vercel routes](vercel.json) serve the frontend and forward API calls to Render. |
| Socket connections originate from a different domain | [Server configuration](backend/server.js) lists the production frontend and local development origins. |
| Profile edits must belong to the signed-in user | [Photo handler](backend/updateProfilePhoto.js) uses the authenticated account ID and checks the image source. |

## Verify a profile update

```sh
node --test tests/profile.test.js
```

These unit tests use a model stub. They cover account selection, missing accounts, image URLs and failed writes. They do not exercise a live database or verify the JWT middleware.

## Local development

Use Node.js 22 and a development MongoDB database. Set MONGO_URI, JWT_SECRET and PORT=5000 in a local, untracked .env file at the repository root.

```sh
npm install
npm install --legacy-peer-deps --prefix frontend
npm start
# In a second terminal at the repository root
npm start --prefix frontend
```

The React development proxy points at port 5000. For local-only messaging, set ENDPOINT in SingleChat.js to http://localhost:5000 before starting the client. The checked-in socket endpoint points to Render. Image uploads require a configured Cloudinary preset.

## Interface gallery

### Authentication
![login](https://github.com/HemaBharsat/GupShup/assets/121272688/09f148f3-88c7-452d-a435-339e7aff36bc)
![signup](https://github.com/HemaBharsat/GupShup/assets/121272688/008c9ebf-902e-4562-aa7f-934e500fc080)

### Real Time Chatting with Typing indicators
![real-time](https://github.com/HemaBharsat/GupShup/assets/121272688/f0dc5628-a942-4bb1-8681-ec7abfde1a71)

### One to One chat
![mainscreen](https://github.com/HemaBharsat/GupShup/assets/121272688/6a2766ce-fa5c-45c3-aa70-e9ae6a4c1a1f)

### Search Users
![search](https://github.com/HemaBharsat/GupShup/assets/121272688/d151e887-a6fe-467f-9c06-3e6600dc41d6)

### Create Group Chats
![new grp](https://github.com/HemaBharsat/GupShup/assets/121272688/81a0e20b-cdce-4819-b696-e99d30a11bf3)

### Notifications
![group+notif](https://github.com/HemaBharsat/GupShup/assets/121272688/367b8da0-27a1-4b03-a9ab-b2855067c691)

### Add or Remove users from group
![add rem](https://github.com/HemaBharsat/GupShup/assets/121272688/b19d0428-3edd-4b6d-9adb-5436df20f7e4)

### View Other user Profile
![profile](https://github.com/HemaBharsat/GupShup/assets/121272688/577a3ea4-ed92-47b7-9a4c-c914e06d43ab)

## Made By
- [@HemaBharsat](https://github.com/HemaBharsat)
