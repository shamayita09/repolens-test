cat > README.md << 'EOF'
# RepoLens

Automated GitHub codebase assistant and pull request reviewer built on the MERN stack, RAG, and deep learning.

## What it does
- Connects to a GitHub repository through a GitHub App and indexes the code
- Answers questions about the codebase with file and line citations (RAG)
- Reviews pull requests automatically, using retrieved repo context
- Scores each PR for bug risk with a trained model

## Tech stack
- **Frontend:** React (Vite)
- **Backend:** Node.js, Express, Octokit
- **Database:** MongoDB Atlas with Vector Search
- **AI:** LLM API, code embeddings, PR risk classifier (Python)

## Architecture
GitHub webhook -> Express API -> background workers -> MongoDB (chunks + embeddings) -> React dashboard

## Project structure
- `server/` - API, GitHub integration, ingestion and review services
- `client/` - React dashboard

## Getting started
1. Clone the repo
2. `cd server && npm install`
3. Create `server/.env` (see `.env.example`)
4. `npm run dev`

## Environment variables
- `PORT`
- `MONGO_URI`
- `GITHUB_APP_ID`
- `GITHUB_PRIVATE_KEY_PATH`
- `GITHUB_WEBHOOK_SECRET`

## Roadmap
- [x] Backend skeleton
- [x] GitHub App connection
- [ ] Repo ingestion and chunking
- [ ] Embeddings and vector search
- [ ] RAG chat
- [ ] PR review webhook
- [ ] PR risk classifier
- [ ] React dashboard

## Status
In development.
EOF
cat > server/.env.example << 'EOF'
PORT=5000
MONGO_URI=
GITHUB_APP_ID=
GITHUB_PRIVATE_KEY_PATH=./keys/github-app.pem
GITHUB_WEBHOOK_SECRET=
EOF
printf "node_modules\n.env\nkeys\n*.pem\n" > .gitignore

