/* ==========================================================================
   SITE SETTINGS — edit only this file to change fees, dates, UPI details, etc.
   ========================================================================== */
window.SITE_CONFIG = {
  // Google Apps Script web-app URL that saves registrations to your Google Sheet
  // (see README.md, step 2). While this is empty the site runs in TEST MODE:
  // nothing is saved and every acknowledgement is stamped "TEST".
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbzgfLz8igjJJutVNDJcDZK8pWJmCDX8lrkgFMJd0Piw-ikoe9X_JB7W_FxhkuysL3y8/exec",

  // UPI details for online payment (to be filled in later).
  //  - id:      your UPI ID, e.g. "physicsdept@okaxis". If given, the site draws a QR code
  //             with the exact amount already filled in.
  //  - qrImage: OR the path to your own QR image, e.g. "assets/img/upi-qr.png".
  upi: {
    id: "vaibhavyenare3716-1@oksbi",
    payeeName: "Vaibhav Yenare",
    // Google Pay QR for Rs 1,000, shown exactly as given (cropped, not changed)
    qrImage: "assets/img/upi-qr.png",
    qrAmount: 1000,
    // the exact payment link inside that QR (used by the UPI app buttons)
    qrUri: "upi://pay?pa=vaibhavyenare3716-1@oksbi&pn=Vaibhav%20Yenare&am=1000.00&cu=INR&aid=uGICAgIDD8cXkBw"
  },

  // Rs. The course package already includes the stargazing trip; the trip can also be taken on its own.
  fees: { course: 1000, trip: 1000 },
  minAge: 16,

  // which registrations are open right now (the Star Party opens later)
  registrationOpen: { course: true, trip: true },                              // minimum age; under 18 needs guardian consent

  course: {
    title: "Astronomy Course: Sky, Time and Telescopes",
    start: "Saturday, 5th December, 2026 (time will be shared)",
    schedule: "Weekly classroom sessions of about 90 minutes, plus observing nights and a hands-on telescope workshop",
    venue: "Department of Physics, B. K. Birla College, Kalyan"
  },

  trip: {
    title: "Star Party Near Tansa",
    date: "9th January, 2027 (Tentative)",
    place: "Near Tansa Dam, Shahapur (Thane district) (Tentative)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Tansa+Dam",
    reporting: "Reporting time at the college will be shared on WhatsApp"
  },

  cash: {
    place: "Department of Physics, B. K. Birla College, Kalyan",
    timing: "Monday to Saturday, 9:00 AM to 3:00 PM (college working days)",
    note: "Pay the fee at the Physics Department office and get this acknowledgement signed by the clerk."
  },

  // WhatsApp group shown to course registrants (after registering and on the acknowledgement)
  whatsappGroup: {
    name: "BKBCK Astronomy Certificate Course - 2026-27",
    url: "https://chat.whatsapp.com/LZm8DtittVtBi0JoHMf2Fa"
  },
  // WhatsApp group shown to Star Party only registrants
  starPartyGroup: {
    name: "BKBCK Star Party 2026 - 27",
    url: "https://chat.whatsapp.com/FBjBiLIKct9AO9xMOThv4V"
  },

  // Submit the printed acknowledgement at the Physics Department within this many days
  submitWithinDays: 7,

  contact: {
    name: "",
    phone: "",         // not shown on the website
    email: ""
  },

  // shown on the website under "Contact for queries"
  coordinators: {
    // course instructor: shown on the website without a phone number;
    // the phone is used only on the acknowledgement PDF ("For queries" line)
    teacher: { name: "Mr. Vaibhav Yenare", role: "Asst. Prof., Department of Physics, B. K. Birla College", phone: "+91 93263 90671" },
    course: [
      { name: "Ms. Shravani Pawar", phone: "+91 89287 47879" },
      { name: "Mr. Om Shelke", phone: "+91 98236 14647" },
      { name: "Ms. Divya Sahane", phone: "+91 99204 60442" }
    ],
    trip: [
      { name: "Mr. Daksh Shettigar", phone: "+91 98201 22133" },
      { name: "Mr. Mohit Mahajan", phone: "+91 81694 74540" },
      { name: "Ms. Samruddhi Vadnere", phone: "+91 93726 75182" }
    ]
  }
};
