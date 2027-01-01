# Sarukesh Vairam’s portfolio

## Local preview

Run npm install once in this directory with Node 22 and npm, then npm run dev.
Open http://127.0.0.1:8080. Ctrl+C stops both servers.
The form appends one JSON record per submission to backend/inbox.jsonl.
The inbox is private to the local filesystem and ignored by Git. No email is sent.
Run npm run build to compile the frontend and npm test to run the frontend tests.

## Production

Netlify builds the frontend from `main` using `netlify.toml`. Its
`VITE_CONTACT_MODE=netlify` setting sends URL-encoded submissions to Netlify
Forms. Keep the `contact` form in `frontend/index.html` in sync with the React
fields. Notification recipients are configured in Netlify.

The résumé is served from `frontend/public/Sarukesh_resume.pdf`. Replacing that
file updates both the download and the About link.

## Visual assets

The project photos are from Unsplash
([road](https://images.unsplash.com/photo-1559827291-72ee739d0d9a),
[gym](https://images.unsplash.com/photo-1534438327276-14e5300c3a48),
[food](https://images.unsplash.com/photo-1512621776951-a57141f2eefd),
[city](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab)).
The globe uses sampled [Natural Earth land geometry](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/).
Charts use illustrative values. The hero artwork was AI-generated.
