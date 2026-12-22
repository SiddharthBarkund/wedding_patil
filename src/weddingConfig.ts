const venue = "राजयोग मंगल कार्यालय";
const muhurta = "दुपारी २:०१ वाजता";

export const weddingConfig = {
  groom: {
    name: "धिरज",
    parents: "सौ. उषा व श्री. संभाजी माधवराव पाटील",
    native: "कोर्टी, ता. करमाळा, जि. सोलापूर",
    photo: "/art/dhiraj-portrait.jpg",
  },
  bride: {
    name: "विद्या",
    parents: "सौ. अनिता व श्री. पांडुरंग भगवान बारकुंड",
    native: "चिखलठाण नं. १, ता. करमाळा, जि. सोलापूर",
    photo: "/art/vidya.jpg",
  },
  weddingDate: "2027-02-12T14:01:00+05:30",
  muhurta,
  venue,
  family: "समस्त बारकुंड व पाटील परिवार",
  address: "हॉटेल शिवम प्राईड शेजारी, जेऊर–टेंभुर्णी रोड, शेलगाव (वांगी), ता. करमाळा, जि. सोलापूर",
  mapsUrl: "https://maps.app.goo.gl/eGkt4LGSfJ2Z7zpp7",
  mapsEmbedUrl: "",
  contact: "",
  couplePhoto: "/art/wedding-portrait.jpg",
  venuePhoto: "/art/rajyog-venue.jpg",
  music: "/sar-sukhachi-shravani.mp3",
  websiteUrl: "",
  pdf: "",
  ceremonies: [
    { name: "मेहंदी समारंभ", photo: "/art/ceremony1.jpg", date: "बुधवार, १० फेब्रुवारी २०२७", time: "दुपारी ४ वाजता", place: "स्थळ कळविण्यात येईल" },
    { name: "साखरपुडा व हळदी समारंभ", photo: "/art/ceremony2.jpg", date: "गुरुवार, ११ फेब्रुवारी २०२७", time: "सायंकाळी ६ वाजता", place: venue },
    { name: "शुभविवाह", photo: "/art/ceremony3.jpg", date: "शुक्रवार, १२ फेब्रुवारी २०२७", time: muhurta, place: venue },
  ],
  gallery: ["विवाह मंडप", "पैठणी", "फुलांची सजावट", "रोषणाई", "मेहंदी", "हळद"].map(
    (name, i) => ({ name, photo: "/art/gallery" + i + ".jpg" }),
  ),
};







