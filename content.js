/* SELF LOVE HOME - the only file you need to edit.

   ADD A PRODUCT: copy one { ... } block inside "slides", change it, and
                  give it an "icon". A new button and the count appear by themselves.
   PAGE BANNER: edit "heading" and "intro".
   ADD A MENU PAGE: copy a whole page { ... } block inside PAGES, give it a new
                  "id" (one word) and "menu" name. It appears in the drop-down.
   The FIRST page is the landing page.

   video:  "assets/videos/acne.mp4"  or a YouTube Shorts link. Leave "" until ready.
   poster: optional preview picture, e.g. "assets/posters/acne.jpg" (otherwise YouTube's own).
   link:   your Amazon SiteStripe link. The ones below are tagged Amazon SEARCH
           links (selflovehom01-20) - swap in exact product links.
*/
const amazon = q => "https://www.amazon.com/s?k=" + encodeURIComponent(q) + "&tag=selflovehom01-20";

/* Sign-up form (Supabase). Run supabase-setup.sql once, then paste your two values here.
   Use the PUBLISHABLE key only (starts sb_publishable_). Never put a secret key here. */
window.SUPABASE_URL = "";   // like https://abcdefgh.supabase.co
window.SUPABASE_KEY = "";   // like sb_publishable_...

window.PAGES = [
  {
    id: "beauty",
    menu: "Beauty Care",
    category: "Beauty",
    heading: "Beauty Concerns, Handled",
    intro: "Six common beauty concerns, one care pick for each, plus a sunscreen bonus. Watch, learn, then shop.",
    cover: "assets/lovely.jpg",
    headline: "{n} beauty concerns",               // {n} counts your products (bonus not counted)
    ad: "https://youtube.com/shorts/GVxh7nSZSMA",   // the "Watch our video" pop-up
    tagline: "women have and how they are cared for.",
    slides: [
      { icon: "✨", title: "Acne & Breakouts", product: "Hero Mighty Patch Original", video: "https://youtube.com/shorts/_1qfjCb8pJE", link: amazon("Hero Cosmetics Mighty Patch Original pimple patches") },
      { icon: "🌟", title: "Dark Spots & Uneven Tone", product: "Anua Niacinamide 10 + TXA 4 Serum", video: "https://youtube.com/shorts/nfoO9CD1xW4", link: amazon("Anua Niacinamide 10 TXA 4 Serum"),
        note: "Daily sunscreen helps stop dark spots getting darker. Scroll the buttons for Get a Sunscreen.", sunscreen: true },
      { icon: "👗", title: "Tummy & Body Shape", product: "SHAPERX Tummy Control Bodysuit", video: "https://youtube.com/shorts/cJ9beNuHZx0", link: amazon("SHAPERX tummy control bodysuit mid thigh") },
      { icon: "💇‍♀️", title: "Thinning Hair", product: "Women's Rogaine 5% Foam", video: "https://youtube.com/shorts/KRnv1TkZKcE", link: amazon("Women's Rogaine 5% Minoxidil Foam"),
        note: "Not for use during pregnancy or breastfeeding. Read the label first." },
      { icon: "🧴", title: "Stretch Marks", product: "Bio-Oil Skincare Oil", video: "https://youtube.com/shorts/Xo9R1RmEhvM", link: amazon("Bio-Oil Skincare Oil") },
      { icon: "🌸", title: "Body Odour", product: "Dove Whole Body Deodorant Spray", video: "https://youtube.com/shorts/IyrPfqr5Kdw", link: amazon("Dove Coconut Vanilla Whole Body Deodorant Spray") },
      { icon: "☀️", title: "Sunscreen", product: "Face Sunscreen SPF 50", video: "https://youtube.com/shorts/k32X7ZldqsI", link: amazon("broad spectrum face sunscreen SPF 50"), bonus: true }
    ]
  }
];
