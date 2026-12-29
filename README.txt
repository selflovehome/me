SELF LOVE HOME - one-page site

Upload everything in this zip together, to an https web address. They replace the old pages.

Edit content.js:
  Add a product:   copy a slide block. Its button and the count appear by themselves.
  Add a menu page: copy a whole page block, give it a new id (one word, no dashes), menu name and picture.
  Add a video:     put it in assets/videos/ (9:16 MP4) and set video:"assets/videos/name.mp4",
                   or paste a YouTube Shorts link.
  Amazon links:    in content.js, change the address after link: on that product.

After changing files, raise the version number in service-worker.js.
If you add products, also update "intro".

Sign-up form: run supabase-setup.sql in Supabase, then fill the two SUPABASE values in content.js.
Pop-up video: change "ad" in content.js.
