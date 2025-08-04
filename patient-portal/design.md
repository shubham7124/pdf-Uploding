# Design Document

## Tech Stack
- Frontend: React.js (Reusable components, state management)
- Backend: Express.js (Lightweight, RESTful APIs)
- Database: SQLite (File-based, easy to set up for local dev)

## Architecture
Frontend <-> Backend (REST API) <-> SQLite DB
                        |
                        v
                    File Storage (/uploads)

## API Specification
### Upload Document
- POST /documents/upload
Request: multipart/form-data { file: <PDF> }
Response: { message: "File uploaded successfully" }

### List Documents
- GET /documents
Response: [{ id, filename, filesize, created_at }]

### Download Document
- GET /documents/:id

### Delete Document
- DELETE /documents/:id

## Assumptions
- Single user (no auth)
- PDF size limit: 5MB
- Local file storage
