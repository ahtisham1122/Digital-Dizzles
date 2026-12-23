// EDIT THIS FILE to change the work and the team. No other file needs to change.

// The kinds of video, in the order they are shown. Links use the id: work.html#reels
const types = {
  "reels": { name: "Reels", text: "Brand reels for shops, fashion and property" },
  "short-form": { name: "Short-form", text: "TikToks, Shorts and social clips" },
  "long-form": { name: "Long-form", text: "Brand films and company stories" },
  "youtube": { name: "YouTube", text: "Edited videos for YouTube channels" },
  "after-effects": { name: "After Effects", text: "Motion graphics and animation" },
  "talking-head": { name: "Talking head", text: "People speaking to the camera, with captions" },
  "ads": { name: "Ads", text: "Product and brand ads" }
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

// Videos in this website's own folders: images/name.jpg, videos/previews/name.mp4, videos/name.mp4
function local(name) {
  return { image: `images/${name}.jpg`, preview: `videos/previews/${name}.mp4`, video: `videos/${name}.mp4` };
}

// Videos are vertical unless they have "wide: true" (16:9).
// The first video of each type is its cover on the Home page.
const videos = [
  { title: "Janaan", type: "reels", ...local("janaan-1") },
  { title: "Janaan", type: "reels", ...local("janaan-2") },
  { title: "Janaan", type: "reels", ...local("janaan-3") },
  { title: "GPS Mirpur", type: "reels", ...local("gps-mirpur") },
  { title: "Decent Furniture", type: "reels", ...local("decent-furniture") },
  { title: "Heavenly", type: "reels", ...cloud("v1777657834/3_fsd0kj", 12) },

  { title: "1X Capital", type: "short-form", ...local("1x-capital") },
  { title: "Speaker reel", type: "short-form", ...cloud("v1777657982/final_version_hqdc7f", 12) },

  { title: "SCO Vision", type: "long-form", wide: true, ...local("sco-vision") },
  { title: "Software Technology Park, Dadyal", type: "long-form", wide: true, ...local("sco-dadyal") },
  { title: "AR Medical", type: "long-form", wide: true, ...local("ar-medical") },
  { title: "SCO Software Technology Park, Mirpur", type: "long-form", wide: true, ...local("sco-mirpur") },
  { title: "Harmony Livings", type: "long-form", wide: true, ...local("harmony-livings") },

  { title: "Business story", type: "youtube", wide: true, ...local("business-story") },

  { title: "Map animation", type: "after-effects", ...local("map-animation") },
  { title: "Health explainer", type: "after-effects", ...cloud("v1777657967/Sample_01_eix7v8", 4) },

  { title: "Business advice", type: "talking-head", ...local("business-advice") },
  { title: "Elite Water Systems", type: "talking-head", ...local("elite-water") },
  { title: "Creator video 1", type: "talking-head", ...cloud("v1777657989/SAMPLE_4_y5ta4g", 12) },
  { title: "Creator video 2", type: "talking-head", ...cloud("v1777657864/Sample_02_ymvmls", 12) },
  { title: "Creator video 3", type: "talking-head", ...cloud("v1777657986/Sample_1_cyderb", 12) },
  { title: "Creator video 4", type: "talking-head", ...cloud("v1777657979/Sample_3_fr64ps", 12) },
  { title: "Creator video 5", type: "talking-head", ...cloud("v1777657841/SAMPLE_5_hi1s18", 4) },

  { title: "Herbex", type: "ads", wide: true, ...local("herbex") },
  { title: "Sonos concept ad", type: "ads", wide: true, ...cloud("v1777657839/Sonos_Ad_aumpjw", 4) },
  { title: "Olipop concept ad", type: "ads", wide: true, ...cloud("v1777657854/Olipop_Ad_z6eyum", 4) }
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
