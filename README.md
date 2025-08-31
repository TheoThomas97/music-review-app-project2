# Music Review App

A simple backend-only music review application with a modern HTML frontend. Users can register, log in, add music, review songs/albums, and manage favorites.

## Features
- User registration and login
- Add music (song/album)
- View all music
- Add and view reviews for music
- Add music to favorites
- Simple, clean HTML frontend
- MongoDB Atlas or local MongoDB support

## Getting Started

### Prerequisites
- Node.js
- MongoDB (local or Atlas)

### Installation
1. Clone the repository:
   ```
   git clone <repo-url>
   cd musicReviewApp
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Set up your `.env` file:
   ```
   MONGO_URI=<your-mongodb-uri>
   PORT=5000
   ```
4. Start the server:
   ```
   node server.js
   ```
5. Open your browser at [http://localhost:5000](http://localhost:5000)

## API Endpoints

### Auth
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Log in

### Music
- `GET /api/music` — Get all music
- `POST /api/music` — Add new music (requires auth)
- `GET /api/music/:id` — Get music by ID

### Reviews
- `GET /api/review/music/:musicId` — Get reviews for a music item
- `POST /api/review` — Add a review (requires auth)

### Favorites
- `GET /api/favorite` — Get user's favorites (requires auth)
- `POST /api/favorite/add` — Add favorite (requires auth)
- `POST /api/favorite/remove` — Remove favorite (requires auth)

## Frontend Usage
- Register or log in
- Add music
- Click a song to view/add reviews
- Add to favorites

## License
MIT
