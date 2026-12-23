/* Works page — three-level browsing experience:
   1) an ambient-drifting Fiber-style 3D train of category cards
   2) either a pannable canvas (centered title + slotted project
      cards) or, for a category with layout:"gallery", an
      Ether-style parallax column gallery of media tiles
   3) a staged-entrance project detail page

   CATEGORIES is the CMS for this page. Each entry is a collection
   (train card) with a nested `projects` array (canvas/gallery tiles
   + detail pages). Add or edit a category or project object below
   and the train, its collection view (canvas or gallery), and its
   detail pages update automatically — no other code in this file
   needs to change for new content. Give a category
   layout:"gallery" plus a `statement` ({kick, line}) to route it
   through the Ether-style gallery instead of the canvas; give a
   project a `vid` field (a video URL) to render a looping muted
   clip in its gallery tile instead of a still image. */
const CATEGORIES = [
  {
    slug:"short-form",
    name:"Short-Form",
    layout:"gallery",
    statement:{kick:"MOTION & VIBE", line:"STATIC IS FOR <span class='accent'>STATUES.</span>"},
    stops:["#e8d9c4","#c99a6b"],
    img:"assets/project%20page/short%20form.webp",
    projects:[
      {slug:"ad-03",title:"Ad 03",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:00:10:12",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/short%20form/Ad%20%203_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"ad-03-staircase-flow",title:"Ad 03 — Staircase Flow",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:23:02",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/short%20form/Ad%203%20Staircase%20Flow_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"ad-07",title:"Ad 07",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:30:02",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/short%20form/Ad%207_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"ad-01",title:"Ad 01",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:07:02",size:"s-vport",stops:["#d9c9c0","#8c5f5f"],vid:"assets/short%20form/Ad1_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"dietary-guidelines",title:"Dietary Guidelines",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:29:22",size:"s-vport",stops:["#c0d9d4","#5f8c7a"],vid:"assets/short%20form/Dietary-Guidelines-for%20FINAL_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"estimate-mastery",title:"Estimate Mastery",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:24:22",size:"s-vport",stops:["#c0c9d9","#5f6f8c"],vid:"assets/short%20form/Estimate%20Mastery_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"fractional-cfo",title:"Fractional CFO",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:26:02",size:"s-vport",stops:["#d9d4c0","#8c7a5f"],vid:"assets/short%20form/Fractional%20CFO_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"holidays-are-right-around",title:"Holidays Are Right Around",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:00:23:07",size:"s-vport",stops:["#d9cfc0","#8c7a5f"],vid:"assets/short%20form/HOLIDAYS%20ARE%20RIGHT%20AROUND%20music%20change.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"hook-18-body-2",title:"Hook 18 / Body 2",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:02:42:05",size:"s-vport",stops:["#cfc0d9","#7a5f8c"],vid:"assets/short%20form/hook%2018%20body%202_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"stop-protein-spill",title:"How To Stop Protein Spill",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:19:22",size:"s-vport",stops:["#c9d4c0","#7a8c5f"],vid:"assets/short%20form/How-to-stop-protein-spill%20final_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"app-is-struggling",title:"If Your App Is Struggling",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:00:34:07",size:"s-vport",stops:["#d4c0c9","#8c5f7a"],vid:"assets/short%20form/IF%20YOURE%20APP%20IS%20STRUGGLING.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"jack-daniels",title:"Jack Daniel's",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:00:14",size:"s-vport",stops:["#c0d4c9","#5f8c6f"],vid:"assets/short%20form/jack%20daniels_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"jade-ugc-16",title:"Jade UGC 16",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:23:02",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/short%20form/Jade%20UGC%2016-_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"magic-moments",title:"Magic Moments",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:20:14",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/short%20form/Magic%20Moments_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"mcdowells",title:"McDowell’s",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:10:10",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/short%20form/McDowell%E2%80%99s_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"old-munk",title:"Old Munk",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:00:52:22",size:"s-vport",stops:["#d9c9c0","#8c5f5f"],vid:"assets/short%20form/OLD%20MUNK_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"script-16-inframail",title:"Script 16 — Inframail",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:12:10",size:"s-vport",stops:["#c0d9d4","#5f8c7a"],vid:"assets/short%20form/Script%2016%20-%20Inframail%20Creatives_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"scrollhaus-media",title:"ScrollHaus Media",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:00:38:22",size:"s-vport",stops:["#c0c9d9","#5f6f8c"],vid:"assets/short%20form/ScrollHaus%20Media%20v1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."},
      {slug:"unveiling-integrative",title:"Unveiling Integrative",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:01:29:00",size:"s-vport",stops:["#d9d4c0","#8c7a5f"],vid:"assets/short%20form/Unveiling-Integrative%20final_1_1_1.webm",heading:"One cut from the short-form library",body:"Part of an ongoing library of short-form edits: hooks, ad variations and UGC-style cuts built for retention and iterated fast across formats."}
    ]
  },
  {
    slug:"campaigns",
    name:"Long-Form",
    stops:["#c9d4d9","#5f7d8c"],
    img:"assets/project%20page/long%20form.webp",
    projects:[
      {slug:"dadyal-stp",title:"Dadyal STP",client:"Infrastructure Client",roles:["Editor","Videographer"],date:"2025",tc:"00:02:35:02",size:"s-vland",pos:{x:38,y:10},stops:["#c9d4c0","#5f7a5f"],vid:"assets/long%20form/Dadyal%20STP.webm",heading:"Documenting a treatment plant build, start to finish",body:"Full-scale coverage of a sewage treatment plant project in Dadyal: process shots, site walkthroughs, and progress footage cut into a clear record of the build."},
      {slug:"digital-dizzles-promo",title:"Digital Dizzles Promo",client:"Digital Dizzles",roles:["Editor"],date:"2024",tc:"00:00:56:01",size:"s-vland",pos:{x:85,y:34},stops:["#d4c9d9","#7a5f8c"],vid:"assets/long%20form/Digital%20Dizzles%20Promo%20sos.webm",heading:"An agency promo built to move fast",body:"A promotional edit for Digital Dizzles: quick cuts, confident pacing, built to represent the agency's own output at the same standard it delivers for clients."},
      {slug:"fitness-coach-feature",title:"Fitness Coach Feature",client:"Client Work",roles:["Editor"],date:"2025",tc:"00:02:31:05",size:"s-vland",pos:{x:4,y:34},stops:["#d9c9c0","#8c5f5f"],vid:"assets/long%20form/Fitness%20coach%20long%20from.webm",heading:"A long-form feature built around one coach's story",body:"A longer-format edit for a fitness coach: training footage, talking-head segments and pacing built to hold attention well past the short-form scroll."},
      {slug:"adil-showreel",title:"Showreel — Adil",client:"Adil",roles:["Editor"],date:"2025",tc:"00:01:11:14",size:"s-vland",pos:{x:38,y:66},stops:["#c0d9d4","#5f8c7a"],vid:"assets/long%20form/SHOWREEL_fINAL%20adil.webm",heading:"A personal showreel, cut to open doors",body:"A finished showreel edit: best work sequenced for maximum impact in the first few seconds, built to represent range across formats."},
      {slug:"stp-mirpur",title:"STP Project — Mirpur",client:"Infrastructure Client",roles:["Editor","Videographer"],date:"2025",tc:"00:02:17:13",size:"s-vland",pos:{x:12,y:56},stops:["#c9d4c0","#7a8c5f"],vid:"assets/long%20form/Stp%20project%20mirpur.webm",heading:"A second treatment plant, the same documentary approach",body:"Companion coverage to the Dadyal project: another sewage treatment plant build in Mirpur, shot and cut with the same process-first approach."},
      {slug:"tim-cimmer-trailer",title:"Tim Cimmer Trailer",client:"Tim Cimmer",roles:["Editor"],date:"2025",tc:"00:02:52:12",size:"s-vland",pos:{x:63,y:58},stops:["#d9d4c0","#8c7a5f"],vid:"assets/long%20form/Tim%20Cimmer%20Trailer.webm",heading:"A trailer cut to sell the feature before it's seen",body:"A trailer edit built to carry its own narrative arc: hook, build, payoff, compressed down from a longer piece into something built to travel on its own."}
    ]
  },
  {
    slug:"ai-video",
    name:"AI Video",
    stops:["#d9c5c9","#a86b7a"],
    img:"assets/project%20page/ai%20videos.webp",
    projects:[
      {slug:"ai-study-01",title:"AI Study 01",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/ai%20video/3_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"ai-study-02",title:"AI Study 02",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:21:10",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/ai%20video/42FEB9ED-8AEA-4324-9917-72CF26CFF8F4_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"animation-box",title:"Animation Box",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:10",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/ai%20video/Animation-box_v2_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"aura-mining",title:"Aura Mining",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:20:00",size:"s-vport",stops:["#d9c9c0","#8c5f5f"],vid:"assets/ai%20video/aura%20mining_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"ball-rolling-loop",title:"Ball Rolling Loop",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:00",size:"s-vport",stops:["#c0d9d4","#5f8c7a"],vid:"assets/ai%20video/ball%20rolling%20down%20loop_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"elevator-wally",title:"Elevator — Wally",client:"Wally",roles:["AI Video"],date:"2025",tc:"00:00:15:00",size:"s-vport",stops:["#c0c9d9","#5f6f8c"],vid:"assets/ai%20video/elevator%20wally_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"herbex-c-main",title:"Herbex-C Main",client:"Herbex-C Skincare",roles:["AI Video"],date:"2025",tc:"00:00:47:17",size:"s-vland",stops:["#d9d4c0","#8c7a5f"],vid:"assets/ai%20video/Herbex%20C%20main.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"marlas-01",title:"Marla's Fashions 01",client:"Marla's Fashions",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#d9cfc0","#8c7a5f"],vid:"assets/ai%20video/marlas1_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"marlas-02",title:"Marla's Fashions 02",client:"Marla's Fashions",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#cfc0d9","#7a5f8c"],vid:"assets/ai%20video/marlas2_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"marlas-03",title:"Marla's Fashions 03",client:"Marla's Fashions",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#c9d4c0","#7a8c5f"],vid:"assets/ai%20video/marlas3_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"ai-model-02",title:"AI Model 02",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:10:02",size:"s-vland",stops:["#d4c0c9","#8c5f7a"],vid:"assets/ai%20video/model%20ai%202_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"ms-01",title:"MS 01",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#c0d4c9","#5f8c6f"],vid:"assets/ai%20video/ms1_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"ms-02",title:"MS 02",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/ai%20video/ms2_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"reebok-study",title:"Reebok",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:02",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/ai%20video/reebok_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"rubik-cube-loop",title:"Rubik Cube Loop",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:00",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/ai%20video/Rubik%20cube%20loop_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"searchlight-mixed-art",title:"Searchlight Mixed Art",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:15:00",size:"s-vport",stops:["#d9c9c0","#8c5f5f"],vid:"assets/ai%20video/searchlight%20mixed%20art_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"spiderman-study",title:"Spider-Man Study",client:"Self-initiated",roles:["AI Video"],date:"2025",tc:"00:00:26:14",size:"s-vland",stops:["#c0d9d4","#5f8c7a"],vid:"assets/ai%20video/spiderman_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"wally-match-cut",title:"Wally — Match Cut",client:"Wally",roles:["AI Video"],date:"2025",tc:"00:00:20:00",size:"s-vport",stops:["#c0c9d9","#5f6f8c"],vid:"assets/ai%20video/wally%20match%20cut_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"wally-podiums-pills",title:"Wally — Podiums in Pills",client:"Wally",roles:["AI Video"],date:"2025",tc:"00:00:20:05",size:"s-vport",stops:["#d9d4c0","#8c7a5f"],vid:"assets/ai%20video/wally%20podiums%20in%20pills_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."},
      {slug:"wally-f1-v2",title:"Wally x F1 V2",client:"Wally",roles:["AI Video"],date:"2025",tc:"00:00:18:00",size:"s-vport",stops:["#c9c0d9","#6f5f8c"],vid:"assets/ai%20video/Wally%20x%20f1%20v2_1.webm",heading:"One entry in an ongoing AI video series",body:"Part of a running body of AI-generated and AI-assisted motion work: prompt-directed generation, match cuts, and short loops built and iterated quickly across a range of styles and briefs."}
    ]
  },
  {
    slug:"events",
    name:"Motion Design",
    stops:["#d4d9c4","#8a9b5e"],
    img:"assets/project%20page/motion%20design.webp",
    projects:[
      {slug:"agency-motion-design",title:"Agency Motion Design",client:"Self-initiated",roles:["Motion Design"],date:"2025",tc:"00:00:22:00",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/motion%20design/agency%20motion%20design.webm",heading:"One piece from the motion design reel",body:"Type animation, product motion and brand-style motion design work built in After Effects: rigs and systems built once, reused and adapted across briefs."},
      {slug:"apple-motion-reel",title:"Apple Motion Design Reel",client:"Self-initiated",roles:["Motion Design"],date:"2025",tc:"00:00:59:00",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/motion%20design/apple%20motion%20design%20reel.webm",heading:"One piece from the motion design reel",body:"Type animation, product motion and brand-style motion design work built in After Effects: rigs and systems built once, reused and adapted across briefs."},
      {slug:"design-dont-sell",title:"Design Don't Sell",client:"Self-initiated",roles:["Motion Design"],date:"2025",tc:"00:00:26:19",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/motion%20design/design%20dont%20sell.webm",heading:"One piece from the motion design reel",body:"Type animation, product motion and brand-style motion design work built in After Effects: rigs and systems built once, reused and adapted across briefs."},
      {slug:"impact-video-md",title:"Impact Video",client:"Self-initiated",roles:["Motion Design"],date:"2025",tc:"00:00:12:22",size:"s-vport",stops:["#d9c9c0","#8c5f5f"],vid:"assets/motion%20design/impact%20video%20md.webm",heading:"One piece from the motion design reel",body:"Type animation, product motion and brand-style motion design work built in After Effects: rigs and systems built once, reused and adapted across briefs."},
      {slug:"iphone-motion-design",title:"iPhone Motion Design",client:"Self-initiated",roles:["Motion Design"],date:"2025",tc:"00:00:09:02",size:"s-vport",stops:["#c0d9d4","#5f8c7a"],vid:"assets/motion%20design/iphone%20motion%20design.webm",heading:"One piece from the motion design reel",body:"Type animation, product motion and brand-style motion design work built in After Effects: rigs and systems built once, reused and adapted across briefs."},
      {slug:"starbucks-ad-md",title:"Starbucks Ad",client:"Self-initiated",roles:["Motion Design"],date:"2025",tc:"00:00:15:12",size:"s-vport",stops:["#c0c9d9","#5f6f8c"],vid:"assets/motion%20design/starbuck%20ad%20md.webm",heading:"One piece from the motion design reel",body:"Type animation, product motion and brand-style motion design work built in After Effects: rigs and systems built once, reused and adapted across briefs."}
    ]
  },
  {
    slug:"grade",
    name:"Color & Grade",
    stops:["#d9cfc0","#8c7a5f"],
    img:"assets/project%20page/color%20grading.webp",
    projects:[
      {slug:"resolve-grades",title:"Resolve Grades",client:"Various Clients",roles:["Colorist"],date:"2024–26",tc:"00:00:10:12",size:"s-vland",pos:{x:16,y:20},stops:["#d9cfc0","#8c7a5f"],vid:"assets/color%20grade/grade%20clips.mp4",heading:"Grades that make phone footage look shot",body:"DaVinci Resolve color work across client projects: matching mixed cameras, rescuing exposure, and building looks that survive Instagram's compression."},
      {slug:"look-library",title:"Look Library",client:"Internal",roles:["Colorist"],date:"2025",tc:"00:00:13:15",size:"s-vland",pos:{x:62,y:56},stops:["#cfc0d9","#7a5f8c"],vid:"assets/color%20grade/cinematic%20graded%20trailer.mp4",heading:"A reusable library of signature looks",body:"PowerGrades and LUT chains built from finished projects, so every new edit starts from a proven look instead of from zero."},
      {slug:"aerial-grade",title:"Aerial Grade",client:"Client Work",roles:["Colorist"],date:"2025",tc:"00:00:21:05",size:"s-vland",pos:{x:38,y:10},stops:["#c0d9d4","#5f8c7a"],vid:"assets/color%20grade/mark%20dji%20trailer.mp4",heading:"Drone footage graded for scale and depth",body:"Aerial DJI footage brought into a consistent grade: matching sky and terrain tones across shots, holding detail in the highlights, cut into a trailer that reads as one continuous flight."},
      {slug:"portrait-grade-01",title:"Portrait Grade 01",client:"Self-initiated",roles:["Colorist"],date:"2025",tc:"00:00:19:20",size:"s-vport",pos:{x:12,y:56},stops:["#d9c9c0","#8c6f5f"],vid:"assets/color%20grade/359B47FF-E81E-4465-BD79-6D290229405C.mp4",heading:"A vertical grading study, frame by frame",body:"A short-form grading pass built for vertical delivery: contrast and skin tones tuned for a phone screen, where every shift in the grade reads immediately."},
      {slug:"portrait-grade-02",title:"Portrait Grade 02",client:"Self-initiated",roles:["Colorist"],date:"2025",tc:"00:00:08:06",size:"s-vport",pos:{x:63,y:58},stops:["#c0c9d9","#5f6f8c"],vid:"assets/color%20grade/3A1A8A3E-3C01-44E2-B23B-EB8629F367AB.mp4",heading:"A second look, same vertical discipline",body:"A companion grading study in the same vertical format: a different mood, the same commitment to consistency between shots cut back to back."}
    ]
  },
  {
    slug:"corporate-montages",
    name:"Corporate Montages",
    stops:["#c9d4d9","#5f7d8c"],
    img:"assets/project%20page/cooperate%20montages.webp",
    projects:[
      {slug:"decent-furniture",title:"Decent Furniture",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:23:22",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/cooperate%20montages/decent%20furniture.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"e-liquid-base",title:"E-Liquid Base",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:32:02",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/cooperate%20montages/e%20liquid%20base_1_1.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"heavenly-restaurant",title:"Heavenly Restaurant",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:20:10",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/cooperate%20montages/heavenly%20resturant.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"homeflex-real-estate-02",title:"HomeFlex Media — Real Estate 02",client:"HomeFlex Media",roles:["Editor","Videographer"],date:"2025",tc:"00:00:55:12",size:"s-vport",stops:["#d9c9c0","#8c5f5f"],vid:"assets/cooperate%20montages/homeflex%20media%20real%20estate%202.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"homeflex-house-02-v2",title:"HomeFlex Media — House 02 (v2)",client:"HomeFlex Media",roles:["Editor","Videographer"],date:"2025",tc:"00:00:42:07",size:"s-vport",stops:["#c0d9d4","#5f8c7a"],vid:"assets/cooperate%20montages/homeflex%20media%20real%20estate%20house%202%20v2.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"homeflex-house-02",title:"HomeFlex Media — House 02",client:"HomeFlex Media",roles:["Editor","Videographer"],date:"2025",tc:"00:00:48:12",size:"s-vport",stops:["#c0c9d9","#5f6f8c"],vid:"assets/cooperate%20montages/homeflex%20media%20real%20estate%20house%202.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"house-of-saloon",title:"House of Saloon",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:45:14",size:"s-vport",stops:["#d9d4c0","#8c7a5f"],vid:"assets/cooperate%20montages/house%20of%20saloon.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"irfa-main",title:"Irfa — Main",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:23:14",size:"s-vport",stops:["#d9cfc0","#8c7a5f"],vid:"assets/cooperate%20montages/irfa%20main.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"jan-chemist-01",title:"Jan Chemist 01",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:27:10",size:"s-vport",stops:["#cfc0d9","#7a5f8c"],vid:"assets/cooperate%20montages/jan%20chemist%201.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"mirjee-01",title:"Mirjee 01",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:27:17",size:"s-vport",stops:["#c9d4c0","#7a8c5f"],vid:"assets/cooperate%20montages/mirjee%201.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"mirjee-02",title:"Mirjee 02",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:24:22",size:"s-vport",stops:["#d4c0c9","#8c5f7a"],vid:"assets/cooperate%20montages/mirjee%202.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"nafees-irfa",title:"Nafees Irfa",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:18:07",size:"s-vport",stops:["#c0d4c9","#5f8c6f"],vid:"assets/cooperate%20montages/nafees%20irfa%20final_1_1.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"corporate-portrait",title:"Corporate Portrait",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:12:14",size:"s-vport",stops:["#c9d4d9","#5f7d8c"],vid:"assets/cooperate%20montages/person.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"schoner",title:"Schoner",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:41:02",size:"s-vport",stops:["#d4c9d9","#7a5f8c"],vid:"assets/cooperate%20montages/schoner_1_1.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."},
      {slug:"sharmeen-edit",title:"Sharmeen",client:"Client Work",roles:["Editor","Videographer"],date:"2025",tc:"00:00:19:17",size:"s-vport",stops:["#c9d4c0","#5f7a5f"],vid:"assets/cooperate%20montages/sharmeen%20edit%20v1_1_1.webm",heading:"One montage from an ongoing corporate reel",body:"Part of an ongoing series of corporate promotional montages for local businesses: on-site filming, b-roll coverage and a polished edit built to represent each brand at its best."}
    ]
  },
];

const N = CATEGORIES.length;
document.getElementById('deckTotal').textContent = String(N).padStart(2,'0');
const isMobile = () => window.innerWidth <= 820;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =====================================================
   LEVEL 1 — 3D deck of categories
===================================================== */
const deck = document.getElementById('deck');
const deckStage = document.getElementById('deckStage');
const deckView = document.getElementById('deckView');

/* two copies of each category = a dense train like Fiber's;
   both copies open the same collection */
const TRAIN = [...CATEGORIES, ...CATEGORIES];
const M = TRAIN.length;
const deckCards = TRAIN.map((c, i) => {
  const el = document.createElement('div');
  el.className = 'dcard';
  el.dataset.slug = c.slug;
  el.innerHTML = `
    <div class="face" style="--stop1:${c.stops[0]};--stop2:${c.stops[1]};">
      <img src="${c.img}" alt="${c.name}" onerror="this.remove()">
      <div class="top-tag"><span>COLLECTION_${String((i % N) + 1).padStart(2,'0')}</span><span>${c.projects.length} PRJ</span></div>
      <div class="tag"><span class="nm">${c.name}</span><span class="ct">${c.projects.length} PROJECTS →</span></div>
    </div>`;
  deck.appendChild(el);
  return el;
});

let progress = 0, targetProgress = 0;
/* Fiber-style train: cards on a diagonal receding up-right, flowing
   past the camera as progress grows. Offsets wrap modulo M, so a card
   that exits the front quietly rejoins the back — an endless line.
   Fades at both ends hide the wrap. */
const STEP_X = 0.066;   // fraction of vw per card, rightward
const STEP_Y = 0.021;   // fraction of vw per card, upward
const STEP_Z = 118;     // px into the screen per card
const ANGLE  = -50;     // constant card tilt, Fiber-style

function layoutDeck(){
  if(isMobile()) return;
  const vw = window.innerWidth;
  deckCards.forEach((el, i) => {
    const off = (((i - progress) % M) + M) % M;  // 0 = front of the train
    const x =  off * STEP_X * vw;
    const y = -off * STEP_Y * vw;
    const z = -off * STEP_Z;
    /* fade while exiting the front and while materializing at the back */
    let op = 1;
    if(off < 0.5) op = off / 0.5;
    else if(off > M - 1.3) op = (M - off) / 1.3;
    el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ANGLE}deg)`;
    el.style.opacity = op.toFixed(3);
    el.style.filter = `brightness(${Math.max(.4, 1 - off * 0.055).toFixed(3)})`;
    el.style.zIndex = 400 - Math.round(off * 12);
    /* a card that has started exiting (fading) must not swallow clicks —
       pointer-events off lets the click fall through to the solid card behind */
    el.style.pointerEvents = (off >= 0.5 && off <= M - 1.3) ? 'auto' : 'none';
  });
  const idx = ((Math.round(progress) % N) + N) % N;
  document.getElementById('deckIdx').textContent = String(idx + 1).padStart(2,'0');
  document.getElementById('deckCurrent').textContent = CATEGORIES[idx].name;
  document.getElementById('deckProgressFill').style.width = ((idx / (N - 1)) * 100) + '%';
}

function clampDeck(){ /* infinite train: no clamping */ }

window.addEventListener('wheel', e => {
  if(isMobile()) return;
  if(canvasView.classList.contains('open') || galleryView.classList.contains('open') || detail.classList.contains('open')) return;
  targetProgress += (e.deltaY + e.deltaX) * 0.0016;
  clampDeck();
}, {passive:true});

let dDrag = false, dMoved = 0, dSx = 0, dSp = 0;
deckStage.addEventListener('pointerdown', e => {
  if(isMobile()) return;
  dDrag = true; dMoved = 0;
  deckStage.classList.add('dragging');
  dSx = e.clientX; dSp = targetProgress;
});
window.addEventListener('pointermove', e => {
  if(!dDrag) return;
  const dx = e.clientX - dSx;
  dMoved = Math.max(dMoved, Math.abs(dx));
  targetProgress = dSp - dx * 0.004;
  clampDeck();
});
window.addEventListener('pointerup', () => {
  if(!dDrag) return;
  dDrag = false;
  deckStage.classList.remove('dragging');
  /* Fiber flows freely — no snap */
});

/* =====================================================
   LEVEL 2 — category canvas (flat drag world)
===================================================== */
const canvasView = document.getElementById('canvasView');
const works = document.getElementById('works');
const world = document.getElementById('world');
const worldTitle = document.getElementById('worldTitle');
let currentCat = null;

let camX = 0, camY = 0, camTX = 0, camTY = 0;
const worldW = () => world.offsetWidth - window.innerWidth;
const worldH = () => world.offsetHeight - window.innerHeight;
function clampCam(){
  camTX = Math.max(0, Math.min(worldW(), camTX));
  camTY = Math.max(0, Math.min(worldH(), camTY));
}

// jittered grid, always centered on the world midpoint (where the title
// sits) regardless of card count — a small category (4-5 cards) gets a
// small tight cluster right on the title instead of reusing a few slots
// from a grid sized for 19, which left them stranded near an edge.
const SLOT_JITTER_Y = [0, 6, -1, 8, 2];
function generateSlots(n){
  const cols = Math.min(5, Math.ceil(Math.sqrt(n)));
  const rows = Math.ceil(n / cols);
  const colGap = 22, rowGap = 26;
  const startX = 50 - ((cols - 1) / 2) * colGap;
  const startY = 50 - ((rows - 1) / 2) * rowGap;
  const slots = [];
  for(let r = 0; r < rows; r++){
    for(let c = 0; c < cols; c++){
      slots.push({
        x: startX + c * colGap,
        y: startY + r * rowGap + SLOT_JITTER_Y[c % SLOT_JITTER_Y.length],
      });
    }
  }
  return slots;
}

function openCategory(slug){
  const cat = CATEGORIES.find(c => c.slug === slug);
  if(!cat) return;
  currentCat = cat;

  if(cat.layout === 'gallery'){
    openGallery(cat);
    return;
  }

  // title with orange last letter, Fiber-style
  const nm = cat.name;
  worldTitle.innerHTML = nm.slice(0, -1) + `<span class="accent">${nm.slice(-1)}</span>`;
  document.getElementById('crumbCat').textContent = nm.toUpperCase();

  // clear old cards, inject this category's projects with staggered entrance.
  // Positions come from a grid centered on the title, so the canvas looks
  // intentional and stays on-screen whether a collection has 4 projects
  // or 19.
  const SLOTS = generateSlots(cat.projects.length);
  world.querySelectorAll('.pcard').forEach(el => el.remove());
  cat.projects.forEach((p, i) => {
    const slot = SLOTS[i % SLOTS.length];
    const el = document.createElement('div');
    el.className = `pcard ${p.size}`;
    el.style.left = slot.x + '%';
    el.style.top = slot.y + '%';
    el.style.setProperty('--d', (0.15 + i * 0.09) + 's');
    el.dataset.slug = p.slug;
    // video tile if the project has a clip, image otherwise (same
    // media convention as the gallery's tiles)
    const media = p.vid
      ? `<video src="${p.vid}" muted loop autoplay playsinline preload="metadata" onerror="this.remove()"></video>`
      : `<img src="${p.img}" alt="${p.title}" onerror="this.remove()">`;
    el.innerHTML = `
      <div class="frame" style="--stop1:${p.stops[0]};--stop2:${p.stops[1]};">
        ${media}
        <div class="ptag"><span>${p.title}</span><span class="yr">${p.date}</span></div>
      </div>`;
    world.appendChild(el);
  });

  // center the camera — the grid above is always centered on the world
  // midpoint too, so this lands right on the title regardless of count
  requestAnimationFrame(() => {
    camTX = camX = worldW() / 2;
    camTY = camY = worldH() / 2;
  });

  deckView.classList.add('exit');
  canvasView.classList.add('open');
  history.replaceState(null, '', '#' + cat.slug);
}

function closeCategory(){
  canvasView.classList.remove('open');
  deckView.classList.remove('exit');
  history.replaceState(null, '', location.pathname);
}
document.getElementById('canvasBack').addEventListener('click', closeCategory);

/* =====================================================
   LEVEL 2B — Ether-style gallery (categories with layout:"gallery")
===================================================== */
const galleryView = document.getElementById('galleryView');
const gCols = document.getElementById('gCols');
const TILE_SHAPES = ['t-tall','t-mid','t-sq','t-tall','t-mid'];

/* pauses/resumes gallery <video> tiles as they leave/enter the
   viewport — real DOM intersection still works correctly here even
   though tiles and columns are positioned via CSS transforms, because
   IntersectionObserver measures actual rendered geometry, not layout
   position (unlike the reveal system below, which needs layout
   position precisely because it must fire *before* the transform
   settles). Rebuilt each time the gallery opens since the tiles
   (and their video elements) are recreated from scratch. */
let videoObserver = null;

function openGallery(cat){
  document.getElementById('gKick').textContent = cat.statement.kick;
  document.getElementById('gHeadline').innerHTML = cat.statement.line;
  document.getElementById('gCrumb').textContent = cat.name.toUpperCase();

  // build 5 columns; loop the category's projects to fill a tall wall
  gCols.innerHTML = '';
  const perCol = 5;
  let t = 0;
  for(let c = 0; c < 5; c++){
    const col = document.createElement('div');
    col.className = 'g-col';
    // stagger column start offsets so tops aren't aligned
    col.style.paddingTop = (c % 2 ? 14 : 4) + 'vh';
    for(let r = 0; r < perCol; r++){
      const p = cat.projects[t % cat.projects.length];
      const tile = document.createElement('div');
      // a real clip must keep its own aspect ratio (no crop) rather than
      // the decorative tall/mid/square rotation, which is only for the
      // gradient-fallback tiles that have no actual frame to preserve
      const shape = p.vid ? 't-vport' : TILE_SHAPES[(c + r) % TILE_SHAPES.length];
      tile.className = `g-tile ${shape}`;
      tile.dataset.slug = p.slug;
      tile.style.setProperty('--stop1', p.stops[0]);
      tile.style.setProperty('--stop2', p.stops[1]);
      /* descent stagger: columns land one after another (c), rows follow (r) */
      tile.style.setProperty('--d', (0.08 + c * 0.11 + r * 0.06) + 's');
      /* video tile if the project has a clip, image otherwise */
      const media = p.vid
        ? `<video src="${p.vid}" muted loop autoplay playsinline preload="metadata" onerror="this.remove()"></video>`
        : `<img src="${p.img}" alt="${p.title}" onerror="this.remove()">`;
      tile.innerHTML = `
        ${media}
        <div class="gt"><span>${p.title}</span><span class="yr">${p.date}</span></div>`;
      col.appendChild(tile);
      t++;
    }
    gCols.appendChild(col);
  }

  if(videoObserver) videoObserver.disconnect();
  const videos = gCols.querySelectorAll('video');
  if(videos.length){
    videoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const vid = entry.target;
        if(entry.isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      });
    }, {threshold:0.1});
    videos.forEach(v => videoObserver.observe(v));
  }

  gY = gTY = 0;
  deckView.classList.add('exit');
  galleryView.classList.add('open');
  history.replaceState(null, '', '#' + cat.slug);

  /* measure per-column travel once tiles have laid out, then run
     reveal pass 1. Reveals use LAYOUT positions (offsetTop), never
     getBoundingClientRect — rects are distorted by the tiles' own
     descent transform and the columns' parallax transform. */
  requestAnimationFrame(() => requestAnimationFrame(() => {
    measureGallery();
    const cols = [...gCols.children];
    gPending = [...gCols.querySelectorAll('.g-tile')].map(el => ({
      el,
      top: el.offsetTop,                     // layout position within .g-cols
      ci: cols.indexOf(el.closest('.g-col')) // which column moves it
    }));
    const vh = window.innerHeight;
    gPending = gPending.filter(t => {
      if(t.top < vh * 0.98){
        t.el.classList.add('in'); // keeps its --d stagger
        return false;
      }
      return true;
    });
  }));
}

function closeGallery(){
  galleryView.classList.remove('open');
  deckView.classList.remove('exit');
  history.replaceState(null, '', location.pathname);
}
document.getElementById('galleryBack').addEventListener('click', closeGallery);

/* gallery motion: virtual scroll driven directly by wheel/drag —
   no hidden scroller, so input works no matter what's under the cursor.
   Each column gets its own TRAVEL (its full height minus the viewport)
   and its own easing exponent: all columns start and end together, but
   move at different rates in between = parallax with no unreachable tiles. */
let gY = 0, gTY = 0, gMax = 1, gPending = [];
let gTravel = [], gExp = [1.0, 0.8, 1.25, 0.9, 1.12];

function measureGallery(){
  const vh = window.innerHeight;
  gTravel = [...gCols.children].map(col =>
    Math.max(0, col.offsetTop + col.scrollHeight - vh + vh * 0.06)
  );
  gMax = Math.max(1, ...gTravel); // virtual scroll length
}

function clampG(){ gTY = Math.max(0, Math.min(gMax, gTY)); }

galleryView.addEventListener('wheel', e => {
  if(isMobile() || detail.classList.contains('open')) return;
  e.preventDefault();
  gTY += e.deltaY;
  clampG();
}, {passive:false});

let gDrag = false, gMoved = 0, gSy = 0, gSp = 0;
galleryView.addEventListener('pointerdown', e => {
  if(isMobile()) return;
  gDrag = true; gMoved = 0;
  gSy = e.clientY; gSp = gTY;
});
window.addEventListener('pointermove', e => {
  if(!gDrag) return;
  const dy = e.clientY - gSy;
  gMoved = Math.max(gMoved, Math.abs(dy));
  gTY = gSp - dy;
  clampG();
});
window.addEventListener('pointerup', () => { gDrag = false; });

(function gLoop(){
  gY += (gTY - gY) * 0.09;
  if(galleryView.classList.contains('open') && !isMobile()){
    const prog = gMax > 1 ? gY / gMax : 0; // 0..1
    const shifts = [...gCols.children].map((col, i) => {
      const s = Math.pow(prog, gExp[i % gExp.length]) * (gTravel[i] || 0);
      col.style.transform = `translateY(${-s}px)`;
      return s;
    });
    /* reveal pass 2: layout top minus its column's current shift =
       real on-screen position; reveal when it crosses into view */
    if(gPending.length){
      const vh = window.innerHeight;
      gPending = gPending.filter(t => {
        if(t.top - (shifts[t.ci] || 0) < vh * 0.96){
          t.el.style.setProperty('--d', '0s'); // no stagger mid-scroll: land on cue
          t.el.classList.add('in');
          return false;
        }
        return true;
      });
    }
  }
  requestAnimationFrame(gLoop);
})();
window.addEventListener('resize', () => {
  if(galleryView.classList.contains('open')) measureGallery();
});

// tile click -> project detail (ignore if it was a drag)
gCols.addEventListener('click', e => {
  const tile = e.target.closest('.g-tile');
  if(!tile || gMoved > 8) return;
  openProject(tile.dataset.slug);
});

// canvas pan: wheel + drag
canvasView.addEventListener('wheel', e => {
  if(isMobile() || detail.classList.contains('open')) return;
  e.preventDefault();
  camTX += (e.deltaX + e.deltaY * 0.9);
  camTY += e.deltaY * 0.35;
  clampCam();
}, {passive:false});

let cDrag = false, cMoved = 0, cSx = 0, cSy = 0, cOx = 0, cOy = 0;
works.addEventListener('pointerdown', e => {
  if(isMobile()) return;
  cDrag = true; cMoved = 0;
  works.classList.add('dragging');
  cSx = e.clientX; cSy = e.clientY; cOx = camTX; cOy = camTY;
});
window.addEventListener('pointermove', e => {
  if(!cDrag) return;
  const dx = e.clientX - cSx, dy = e.clientY - cSy;
  cMoved = Math.max(cMoved, Math.abs(dx) + Math.abs(dy));
  camTX = cOx - dx; camTY = cOy - dy;
  clampCam();
});
window.addEventListener('pointerup', () => {
  cDrag = false;
  works.classList.remove('dragging');
});

(function camLoop(){
  camX += (camTX - camX) * 0.08;
  camY += (camTY - camY) * 0.08;
  if(!isMobile()) world.style.transform = `translate(${-camX}px, ${-camY}px)`;
  requestAnimationFrame(camLoop);
})();

/* =====================================================
   LEVEL 3 — project detail
===================================================== */
const detail = document.getElementById('detail');
const detailInner = document.getElementById('detailInner');

/* project videos start muted (required for the initial autoplay to
   reliably fire the instant the detail page opens), then get unmuted
   right after — the click that opened this detail is still within the
   browser's "recent user gesture" window, so the follow-up unmuted
   play() is allowed. While a project's video is playing with sound,
   the site's background music player pauses so the two don't overlap;
   closing the project (or Escape) resumes it, but only if it was
   actually playing before — never turns music on that wasn't on. */
let bgWasPlaying = false;

function openProject(slug){
  if(!currentCat) return;
  const list = currentCat.projects;
  const i = list.findIndex(p => p.slug === slug);
  if(i < 0) return;
  const p = list[i];
  const next = list[(i + 1) % list.length];

  detailInner.innerHTML = `
    <div class="d-eyebrow">${currentCat.name.toUpperCase()} — PROJECT ${String(i+1).padStart(2,'0')} — <b>${p.date}</b></div>
    <h1 class="d-title">${p.title}</h1>
    <div class="d-meta">
      <div class="cell"><h5>Client</h5><div>${p.client}</div></div>
      <div class="cell"><h5>Roles</h5><div>${p.roles.join(' · ')}</div></div>
      <div class="cell"><h5>Date</h5><div>${p.date}</div></div>
    </div>
    <div class="d-hero${p.size === 's-vport' ? ' portrait' : ''}" style="--stop1:${p.stops[0]};--stop2:${p.stops[1]};">
      ${p.vid
        ? `<video src="${p.vid}" muted loop autoplay playsinline preload="metadata" onerror="this.remove()"></video>
           <button class="d-hero-sound" type="button" aria-pressed="true" aria-label="Mute video">
             <svg class="ico on" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
             <svg class="ico off" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" /><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
           </button>`
        : `<img src="${p.img}" alt="${p.title}" onerror="this.remove()">`}
      <span class="tc">TC ${p.tc}</span>
    </div>
    <div class="d-body">
      <h4>${p.heading}</h4>
      <p>${p.body}</p>
    </div>
    <div class="d-next" data-slug="${next.slug}">
      <div class="lbl">NEXT IN ${currentCat.name.toUpperCase()} ↓</div>
      <div class="nm">${next.title}</div>
    </div>`;

  detailInner.querySelector('.d-next').addEventListener('click', e => {
    const s = e.currentTarget.dataset.slug;
    stopHeroVideo(); // otherwise it keeps playing (with audio) underneath the crossfade
    detail.classList.remove('open');
    setTimeout(() => { openProject(s); detail.scrollTop = 0; }, 350);
  });

  const heroVideo = p.vid ? detailInner.querySelector('.d-hero video') : null;
  if(heroVideo){
    const bgAudio = document.getElementById('sh-bg-audio');
    if(bgAudio && !bgAudio.paused){
      bgWasPlaying = true;
      bgAudio.pause();
    }
    heroVideo.muted = false;
    heroVideo.play().catch(() => {}); // no preceding user gesture (e.g. a deep link) -> browser may block sound, leave it muted

    const soundBtn = detailInner.querySelector('.d-hero-sound');
    soundBtn.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      soundBtn.classList.toggle('is-muted', heroVideo.muted);
      soundBtn.setAttribute('aria-pressed', String(!heroVideo.muted));
      soundBtn.setAttribute('aria-label', heroVideo.muted ? 'Unmute video' : 'Mute video');
      const bg = document.getElementById('sh-bg-audio');
      if(heroVideo.muted){
        if(bgWasPlaying){ bgWasPlaying = false; if(bg) bg.play().catch(() => {}); }
      } else if(bg && !bg.paused && !bgWasPlaying){
        bgWasPlaying = true;
        bg.pause();
      }
    });
  }

  detail.scrollTop = 0;
  requestAnimationFrame(() => detail.classList.add('open'));
  history.replaceState(null, '', '#' + currentCat.slug + '/' + p.slug);
}

function stopHeroVideo(){
  // detail.classList.remove('open') only hides the view (opacity/transform);
  // the <video> keeps decoding and playing (with audio, if unmuted) behind
  // it until detailInner.innerHTML is next overwritten, so closing must
  // explicitly pause it rather than rely on that eventual replacement.
  const v = detailInner.querySelector('.d-hero video');
  if(v) v.pause();
}

function closeProject(){
  stopHeroVideo();
  if(bgWasPlaying){
    bgWasPlaying = false;
    const bgAudio = document.getElementById('sh-bg-audio');
    if(bgAudio) bgAudio.play().catch(() => {});
  }
  detail.classList.remove('open');
  history.replaceState(null, '', '#' + (currentCat ? currentCat.slug : ''));
}
document.getElementById('detailClose').addEventListener('click', closeProject);
document.addEventListener('keydown', e => {
  if(e.key !== 'Escape') return;
  if(detail.classList.contains('open')) closeProject();
  else if(galleryView.classList.contains('open')) closeGallery();
  else if(canvasView.classList.contains('open')) closeCategory();
});

/* clicks */
deck.addEventListener('click', e => {
  const card = e.target.closest('.dcard');
  if(!card || dMoved > 8) return;
  openCategory(card.dataset.slug); // any visible card opens its collection
});
world.addEventListener('click', e => {
  const card = e.target.closest('.pcard');
  if(!card || cMoved > 8) return;
  openProject(card.dataset.slug);
});

/* =====================================================
   DECK LOOP + AMBIENT DRIFT
   (kept at the end of the script on purpose: autoTick
   references canvasView/galleryView/detail, which must
   already be declared before the first synchronous call)
===================================================== */
const DRIFT_SPEED = 0.0032; // cards per frame ≈ one card every ~5s
const AUTO_IDLE   = 4000;   // ms of no interaction before drift resumes
let lastInteraction = 0;    // 0 = never interacted -> drift from load

function pauseAuto(){ lastInteraction = performance.now(); }
['wheel','pointerdown','keydown','touchstart'].forEach(ev =>
  window.addEventListener(ev, pauseAuto, {passive:true})
);

function autoTick(){
  if(reduceMotion || isMobile()) return;
  if(canvasView.classList.contains('open') || galleryView.classList.contains('open') || detail.classList.contains('open')) return;
  if(document.hidden) return;
  if(lastInteraction && performance.now() - lastInteraction < AUTO_IDLE) return;
  targetProgress += DRIFT_SPEED; // constant slow flow — the train never stops
}

(function loop(){
  progress += (targetProgress - progress) * (reduceMotion ? 1 : 0.075);
  layoutDeck();
  autoTick();
  requestAnimationFrame(loop);
})();
window.addEventListener('resize', layoutDeck);

/* deep links: #category or #category/project */
if(location.hash){
  const [catSlug, prjSlug] = location.hash.slice(1).split('/');
  if(catSlug){
    openCategory(catSlug);
    if(prjSlug) setTimeout(() => openProject(prjSlug), 400);
  }
}
layoutDeck();
