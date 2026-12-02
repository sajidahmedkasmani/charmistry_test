# Homepage media and newsletter setup

Run `001_homepage.sql` once against the same MySQL database configured for this Next.js application.

The migration creates:
- `hero_videos` for the ordered homepage hero video playlist.
- `site_settings` for the selected customize-section image.
- `newsletter_subscribers` for newsletter email sign-ups.

Uploaded media is stored in `public/media`. The web process needs permission to create and write to that directory. On shared hosting, make sure the deployed application keeps `public/media` writable and persistent across deployments; otherwise use the HTTPS CDN URL fields in the Homepage admin page.

Admin access is required for uploads, media management, subscriber listing, deletion, and CSV export. Newsletter signup is public.
