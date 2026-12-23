// EDIT THIS FILE to change the work and the team. No other file needs to change.

// The kinds of video. The name after "#" in a link uses these ids: work.html#short-form
// "wide: true" means the videos are 16:9. The others are vertical 9:16.
const types = {
  "short-form": { name: "Short-form", text: "Reels, TikToks and shorts" },
  "long-form": { name: "Long-form", text: "Brand films and stories", wide: true },
  "talking-head": { name: "Talking head", text: "People speaking to the camera, with captions" },
  "product-ads": { name: "Product ads", text: "Ads and motion design for products", wide: true }
};

// Videos on our Cloudinary account. The number is the second used for the cover.
function cloud(file, second) {
  const base = "https://res.cloudinary.com/dwo7rt7bl/video/upload/";
  return {
    image: `${base}so_${second},w_720,q_auto/${file}.jpg`,
    preview: `${base}so_${second},du_6,w_480,ac_none,q_auto/${file}.mp4`,
    video: `${base}q_auto/f_auto/${file}.mp4`
  };
}

// The first video of each type is its cover on the Home page.
const videos = [
  { title: "Decent Furnishers", type: "short-form", ...cloud("v1777657805/1_y0tkzq", 3) },
  { title: "Heavenly Restaurant", type: "short-form", ...cloud("v1777657834/3_fsd0kj", 12) },
  { title: "Speaker reel", type: "short-form", ...cloud("v1777657982/final_version_hqdc7f", 12) },
  { title: "Health explainer", type: "short-form", ...cloud("v1777657967/Sample_01_eix7v8", 4) },
  { title: "SCO Software Technology Park, Mirpur", type: "long-form", image: "images/sco-mirpur.jpg", preview: "videos/previews/sco-mirpur.mp4", video: "videos/sco-mirpur.mp4" },
  { title: "Digital Dizzles promo", type: "long-form", image: "images/showreel.jpg", video: "videos/showreel.mp4" },
  { title: "Talking head 1", type: "talking-head", ...cloud("v1777657989/SAMPLE_4_y5ta4g", 12) },
  { title: "Talking head 2", type: "talking-head", ...cloud("v1777657864/Sample_02_ymvmls", 12) },
  { title: "Talking head 3", type: "talking-head", ...cloud("v1777657986/Sample_1_cyderb", 12) },
  { title: "Talking head 4", type: "talking-head", ...cloud("v1777657979/Sample_3_fr64ps", 12) },
  { title: "Talking head 5", type: "talking-head", ...cloud("v1777657841/SAMPLE_5_hi1s18", 4) },
  { title: "Sonos concept ad", type: "product-ads", ...cloud("v1777657839/Sonos_Ad_aumpjw", 4) },
  { title: "Olipop concept ad", type: "product-ads", ...cloud("v1777657854/Olipop_Ad_z6eyum", 4) }
];

// Photos: add each file to images/team/ with the name below. Until it exists, images/team/dummy.svg is shown.
const team = [
  { name: "Usaid Javaid", role: "Chief Executive Officer (CEO)", photo: "images/team/ceo.jpg" },
  { name: "Ahtisham Mughal", role: "Chief Operating Officer (COO)", photo: "images/team/coo.jpg" },
  { name: "Sirhan Tahir", role: "Chief Financial Officer (CFO)", photo: "images/team/cfo.jpg" },
  { name: "Hasham Tahir", role: "Chief Technical Officer (CTO)", photo: "images/team/cto.jpg" },
  { name: "Muhammad Taimoor Khan", role: "Head of Human Resources (HR)", photo: "images/team/hr.jpg" },
  { name: "Haider Ali", role: "Video Editor", photo: "images/team/video-editor.jpg" },
  { name: "Aqib", role: "Graphic Designer", photo: "images/team/graphic-designer.jpg" },
  { name: "Ahtisham Mughal", role: "Web Development Lead", photo: "images/team/coo.jpg" }
];
