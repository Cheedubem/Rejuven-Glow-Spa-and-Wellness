/* ==========================================================================
   SITE SETTINGS: the file you will edit most.
   Change a value, save, refresh the page. Nothing else needs touching.
   ========================================================================== */
window.SITE = {
  brand: "Rejuven Glow",

  /* WhatsApp number for bookings: country code first, digits only.
     Example: 2348012345678 (not +234 801 234 5678). Replace before launch. */
  whatsapp: "2348000000000",

  /* Contact details. These replace the text shown in the top bar, footer and Contact page. */
  contact: {
    address: "12 Palm Grove Close, Maitama, Abuja",
    phone: "+234 800 000 0000",
    email: "hello@rejuvenglow.com",
  },

  /* Opening hours for the "Open now / Closed now" badge, in 24-hour time.
     0 = Sunday ... 6 = Saturday. [open, close] or null for closed.
     Note: the little week strip on the Contact page is plain text in index.html; update it too. */
  timezone: "Africa/Lagos",
  hours: {
    0: [12, 18], // Sunday
    1: [8, 19], // Monday
    2: [8, 19], // Tuesday
    3: [8, 19], // Wednesday
    4: [8, 19], // Thursday
    5: [8, 19], // Friday
    6: [10, 20], // Saturday
  },

  /* Optional: paste your Google Maps share link so "Get directions" opens your exact pin.
     Leave "" and the button searches Google Maps for the address above. */
  mapsUrl: "",

  /* Photos. Leave "" to keep the illustration. Paste an image address to replace it.
     Local files work too: put the picture in the assets folder and use "assets/hero.jpg".
       hero   big picture on the home page
       spot   the featured treatment
       g1..g5 the five gallery tiles */
  images: {
    hero: "",
    spot: "",
    g1: "",
    g2: "",
    g3: "",
    g4: "",
    g5: "",
  },
};
