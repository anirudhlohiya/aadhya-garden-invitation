# Aadhya Digital · Garden
Open index.html in Chrome or Safari. Duplicate this folder for each wedding and edit details.js. All event information is sample copy. Keep the ISO date and time zone offset consistent with the programme. Verify the venue pin online before sharing.

The opening uses a silent copy of the Gemini video and the supplied song with the outro trimmed. If changing opening.mp4 replace start.jpg and end.jpg with matching frames and adjust the playback timeout in invite.js for videos over 15 seconds. The names are live text.

RSVP is preview only until rsvpUrl points to an HTTPS endpoint that accepts JSON fields name, email, phone, attending and message. Allow the invitation origin and return HTTP 2xx only after saving. Test before sharing. No credentials belong in these files.

From the parent folder run python garden/check.py with Playwright and Chrome installed to check the sample in preview mode. The test blocks the external map.

For each new couple, update the static share metadata and Pages URLs in index.html, then run python share.py to rebuild share.jpg from couple.jpg and details.js.
