/* SELF LOVE HOME - the only file you need to edit.

   ADD A PRODUCT: copy one { ... } block inside "slides", change it, and
                  give it an "icon". A new button and the count appear by themselves.
   PAGE BANNER: edit "heading" and "intro".
   ADD A MENU PAGE: copy a whole page { ... } block inside PAGES, give it a new
                  "id" (one word) and "menu" name. It appears in the drop-down.
   The FIRST page is the landing page.

   video:  "assets/videos/acne.mp4"  or a YouTube Shorts link. Leave "" until ready.
   poster: optional preview picture, e.g. "assets/posters/acne.jpg" (otherwise YouTube's own).
   link:   your Amazon affiliate link for that product, in quotes. Keep tag=selflovehom01-20 in it.
*/

/* Sign-up form (Supabase). Run supabase-setup.sql once, then paste your two values here.
   Use the PUBLISHABLE key only (starts sb_publishable_). Never put a secret key here. */
window.SUPABASE_URL = "https://fianbkzxerbttkzzceav.supabase.co";   // like https://abcdefgh.supabase.co
window.SUPABASE_KEY = "sb_publishable_pmlV7LCgCU0n39wTssX9qA_uuL9Av9Y";   // like sb_publishable_...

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
      { icon: "✨", title: "Acne & Breakouts", product: "Hero Mighty Patch Original", video: "https://youtube.com/shorts/_1qfjCb8pJE", link: "https://www.amazon.com/Mighty-Patch-Surface-Best-Selling-Hydrocolloid/dp/B07KJXFJHF?dib=eyJ2IjoiMSJ9.p9RDybZGqOAAEx5nGhr5VrTCS6Ae-kVzPPtPXZSKLFvJ3N_Q3bSbwL3fDdMt-1xacYraJcZs2ACtM-ckv-R5pMTx-m2lg8FP012P8fEwf-xUsibv9TwodEvmoNNA24gvMKGkGlDmz4nog4T2jpBQBDsEQsBI3Rsyd3d5lVvHexSrjjBnutKsAnVCuBrIcG52OWD-ISU2Bve4L5j-RB2QeQzAJVcwsatEKVBgxqw3ZAY0wzPOfrC2sfF0lTJorIy5e7caCpeJLifmuTN2dCra1jw85R_JqAmnspgkGUf6qBo.TSGlVJa68mz6rXkejwqjPPwM_w_Eiu26eQ-uP0tdotI&dib_tag=se&keywords=Hero+Cosmetics+Mighty+Patch+Original+pimple+patches&qid=1798538985&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1&linkCode=ll2&tag=selflovehom01-20&linkId=4c97c6c536c249bbc2eac88c1846c814&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl" },
      { icon: "🌟", title: "Dark Spots & Uneven Tone", product: "Anua TXA Niacinamide 15% Serum", video: "https://youtube.com/shorts/nfoO9CD1xW4", link: "https://www.amazon.co.uk/Anua-Niacinamide-Dark-Correcting-Serum/dp/B0DL92QM79?crid=Y8DIX94XCXH4&dib=eyJ2IjoiMSJ9.DYHjyuByds0yXisLdReCFtnZ23uCmDXYdbk1KQ3XGwlh35WpFIU-QWyC2JeyuO5IY85ExYWYp6eCY8DmWYtLdbCJcQ1auVUegGCXkNiBPRKAfYb0HAeG_cH73tqn8VI8tOPfTlqZHhvn_cAEpKcycKklNXu4dl9dL5BhzFdx_VY6Y_KxzTCMueZr-p8b8nAqodZvedo8BVT0wWvDK4D1Hlazj8IIXd0lLE5jEOEWRDLMU5Q24NuraRUYgCMh5GaC7mBM3qzXbjMnDuLrNnGK3sy4fW7tJrDad0TyKmGQaXU.07IrNcOuWMROqcsMoyxMDIr1nsA92hu7LnOs0vxH9W4&dib_tag=se&keywords=Anua%2BTXA%2BNiacinamide%2B15%25%2BSerum&qid=1798542115&sprefix=anua%2Btxa%2Bniacinamide%2B15%25%2Bserum%2Caps%2C601&sr=8-2&th=1&linkCode=ll2&tag=selflovehom01-20&linkId=9684ec5abb77d9b0e5f1ac154fc930d2&gaOptInStatus=true&ref_=as_li_ss_tl",
        note: "Daily sunscreen helps stop dark spots getting darker. Scroll the buttons for Get a Sunscreen.", sunscreen: true },
      { icon: "👗", title: "Tummy & Body Shape", product: "SHAPERX Tummy Control Bodysuit", video: "https://youtube.com/shorts/cJ9beNuHZx0", link: "https://www.amazon.com/s?k=SHAPERX+tummy+control+bodysuit+mid+thigh&linkCode=ll2&tag=selflovehom01-20&linkId=110f950d22953f487cbf974725ab81e8&language=en_US&ref_=as_li_ss_tl" },
      { icon: "💇‍♀️", title: "Thinning Hair", product: "5% Minoxidil for Women", video: "https://youtube.com/shorts/KRnv1TkZKcE", link: "https://www.amazon.com/Minoxidil-Treatment-Revitalizes-non-greasy-fragrance-free/dp/B0HJBC8Y92?dib=eyJ2IjoiMSJ9.kodakikFrSrJUsIkklLwPvs7oRz_d2Gcz14egQcG5CWwVwhu3RBaPQGSvupw4B8pTSMqUnqb2CB9hcbTW87nCakLUzn_m2Mmw0OTZMsidxtPJ19vWddsHTR3EGT241CWfD8lFdMCy5S08cU2byNUnSiRCcbrYveS5Nt58hblg9YgTZW1-iL9XK11VV4Ft7gT_TYwixv8OgvxpG0JqAIRUbfK8KlqqSpDWOYKcg-KLIc933jeJzlXfX3jAZonDSwuXarYO7V2hE5EGgrBsaVPuvTzzb2W91ISwv5U7WIA1d4.SUrACYQw7bOp4H9U8KZ4facN2868pmCV19tl3hnnq_0&dib_tag=se&keywords=Women%27s%2BRogaine%2B5%25%2BMinoxidil%2BFoam&qid=1798539418&sr=8-7&th=1&linkCode=ll2&tag=selflovehom01-20&linkId=5d48fdc0be25760900b56a984d51e322&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
        note: "Not for use during pregnancy or breastfeeding. Read the label first." },
      { icon: "🧴", title: "Stretch Marks", product: "Bio-Oil Skincare Oil", video: "https://youtube.com/shorts/Xo9R1RmEhvM", link: "https://www.amazon.com/s?k=Bio-Oil+Skincare+Oil&linkCode=ll2&tag=selflovehom01-20&linkId=eb871003b6f30c5c597304d4eb1e70fc&language=en_US&ref_=as_li_ss_tl" },
      { icon: "🌸", title: "Body Odour", product: "Dove Whole Body Deodorant Spray", video: "https://youtube.com/shorts/IyrPfqr5Kdw", link: "https://www.amazon.com/Dove-Aluminum-Invisible-Deodorant-Coconut/dp/B0DB6CNFM4?dib=eyJ2IjoiMSJ9.QiBluBdqcfDfaalPLuQYQyDPrUn4pZ3sPc5l0lHJuo5O8Q30kuAeYlpZb10Gwrq_kEubUF1_zbCY6yolANNdgN16HkeeJKAmSHkP0Xdzrti8tn_IqWN8_khleNlWiwFiVWsTIR1hsPbMtfo4QEOarhVjYuKlHBcjSpYwb38kWvfb2czmMH9iATD6KlamfrDl2_tlxZ1qEjtqmFa-QSLrpVgEWG6ryV3vsjak1k4z6zEIuqSwPqYC-XrZSNSfsQIONRngRcLPeK0WfXn55PEFfk2o_zBoTD_3UAxCOBXtzAE.9yj-xemxtoX77vYrKJDDSxI6lJbmM30Wf4vRwgPRG6Q&dib_tag=se&keywords=Dove%2BCoconut%2BVanilla%2BWhole%2BBody%2BDeodorant%2BSpray&qid=1798539578&sr=8-1&th=1&linkCode=ll2&tag=selflovehom01-20&linkId=1b8e88f020a06e54cc20a229dab6d405&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl" },
      { icon: "☀️", title: "Sunscreen", product: "EltaMD UV Clear SPF 46", video: "https://youtube.com/shorts/k32X7ZldqsI", link: "https://www.amazon.com/EltaMD-Clear-Untinted-Sunscreen-Oxide/dp/B002MSN3QQ?dib=eyJ2IjoiMSJ9.IP-briidzUD7fYRKNC4cVU_hk9PZWYkO81MBavgLD7rSTPZBDBnnVX42KG8eD6FcmYs3Aim97m_b98WQR9sBiWzc529X0go1UR9xZ1N2UZqJvltt-VpbTTyv3Bhhx_dFa80ZqZuFnYRB9posbVv33TWUV-lVT8J8_TX9DZFV_X0NTCuRbaRLublUOAbLuZJTk8fcrQ3JEyqYuFzQtNrWIjE-KDKotgrUwlN9qKnrg21mAz9qIwbfFxAZ8P6fSW-qyYwW7kkUSr0qqPr1INQl0DRngYPDay0eUM3oKnitr-Y.maxD99YiqOIdes4IS7LzgUB7jn9ISnWO9Sj60t-3S44&dib_tag=se&keywords=broad%2Bspectrum%2Bface%2Bsunscreen%2BSPF%2B50&qid=1798743035&sr=8-6&th=1&linkCode=ll2&tag=selflovehom01-20&linkId=28e02cdcb013cab1155930213c954c6b&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl", bonus: true }
    ]
  }
];
