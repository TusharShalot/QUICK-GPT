# QuickChat

AI chatbot (React + Express + MongoDB + Gemini).

## You need
- Node.js 20.6 or newer
- MongoDB (local, or a free MongoDB Atlas cluster)
- A Gemini API key from https://aistudio.google.com
- Optional: a Stripe test secret key, for buying credits

## Run
Terminal 1:

    cd server
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    # fill in .env
    npm run dev

Terminal 2:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Notes
- New accounts get 20 credits. Text costs 1, image costs 2.
- Check your Gemini quota: image models may require billing.
- If a model name is rejected, change TEXT_MODEL / IMAGE_MODEL in .env.
- Generated images are stored in MongoDB. Fine for learning; use file storage
  (such as ImageKit) for real traffic, as one chat is limited to 16 MB.
- Stripe credits are added when you return to the app after paying.
  For production, add a Stripe webhook and rate limiting.
