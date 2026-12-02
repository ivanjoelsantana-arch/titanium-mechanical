// site.config.mjs : Titanium Mechanical (Steinbach, MB)
// Every word, review and photo on the site lives here. Edit this file, then run ./build-titanium.sh
// Reviews are real Google reviews (Google Maps listing, scraped 2026-11-30). Trims are marked with "…".

export default {
  slug: 'titanium',
  wm: 'Titanium Mechanical',
  title: 'Titanium Mechanical | 24/7 Heating, Cooling & Plumbing in Steinbach, MB',
  description: 'Steinbach heating, cooling and plumbing. 24/7 emergency service, same-day service available, honest options before any work begins. Rated 4.8 stars from 376 Google reviews.',

  // ---- brand (OKLCH; brand red #FF1422 is the one accent, brand blue only appears in the loader's "cold" state) ----
  font: 'Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Instrument+Serif:ital@0;1',
  bg: 'oklch(0.16 0.028 262)',
  bg2: 'oklch(0.195 0.032 262)',
  ink: 'oklch(0.965 0.006 250)',
  ink2: 'oklch(0.85 0.014 252)',
  muted: 'oklch(0.7 0.02 256)',
  accent: 'oklch(0.635 0.245 26)',
  cold: 'oklch(0.52 0.2 264)',
  paper: 'oklch(0.972 0.007 85)',
  paperInk: 'oklch(0.23 0.025 262)',
  star: 'oklch(0.83 0.16 84)',

  // ---- business facts (from titaniummechanical.ca + Google Business Profile) ----
  phone: '(204) 392-2924',
  tel: '+12043922924',
  email: 'info@titaniummechanical.ca',
  address: '377 Main St, Steinbach, MB R5G 1Z4',
  rating: '4.8',
  reviewCount: '376',
  googleUrl: 'https://maps.google.com/?cid=9301533287981812047',
  formEndpoint: '', // optional: paste a Formspree / Basin / Zapier webhook URL. Empty = opens the visitor's email app, pre-filled.

  // ---- hero ----
  hero: {
    eyebrow: '24/7 emergency service<span class="m-hide"> · Steinbach & southeast Manitoba</span>',
    rotate: ['heat', 'furnace', 'A/C', 'hot water'],
    lede: 'Titanium Mechanical is Steinbach’s heating, cooling and plumbing team. Same-day service available, honest options and prices <b>before</b> any work begins, and a 4.8 star rating from 376 Google reviews.',
    quote: { text: 'I called on a Saturday (after hours) and Erik immediately answered (I swear it didnt even ring).', name: 'Chris T.' },
  },

  // ---- intro to the objections ----
  intro: {
    eyebrow: 'Read this before you call any contractor',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
    p: [
      'Every homeowner in southeast Manitoba has heard the stories. The contractor who never called back. The bill that somehow doubled. The “you need a whole new furnace” speech for a furnace that just needed a part.',
      'So we’re not going to tell you we’re different. We’ll let our customers do it, word for word, straight from Google.',
    ],
  },

  // ---- the 7 objections. 2 real Google reviews each, never reused anywhere else on the page ----
  objections: [
    {
      fear: 'I’ll be waiting two weeks with no heat.',
      h: 'No heat is an emergency. <em>We treat it like one.</em>',
      p: 'Same-day service is available and our emergency line runs 24/7. Our warehouse team keeps every truck stocked, so the fix usually happens on the first visit. And when a part does have to be ordered, we’ve been known to show up with space heaters so your family stays warm in the meantime.',
      proof: ['Same-day service available', '24/7 emergency line', 'Stocked trucks, first-visit fixes'],
      photo: { src: 'warehouse.jpg', alt: 'Carlos and Harvik from the Titanium Mechanical warehouse team in front of a service van', cap: 'Carlos & Harvik, warehouse team. The reason the right part is already on the truck.' },
      reviews: [
        { name: 'Josh W.', text: 'Had an emergency situation arise and gave Titanium a call. The service was prompt and very professional. Kevin treated me like I was his only customer and made sure everything was up to snuff. I went from no furnace to fixed in less than 90 minutes. HIGHLY RECOMMENDED.' },
        { name: 'Jenn T.', text: 'They were very quick to respond when our furnace broke down. They provided space heaters to keep us warm as the temperature outside was -30. They offered us options for replacement and didn’t pressure us to get more than what we needed.' },
      ],
    },
    {
      fear: 'They’ll just tell me I need a whole new system.',
      h: 'Repair first. <em>Replace only when it makes sense.</em>',
      p: 'You get real options, from the simplest fix up to a full replacement, with the honest pros and cons of each. Plenty of our customers choose the repair. Some have been talked <b>out</b> of the expensive system by us. We’d rather earn twenty years of service calls than one big sale.',
      proof: ['Repair options first', 'Good, better, best pricing', 'Zero pressure'],
      reviews: [
        { name: 'Anthony J.', text: 'We had a new Heat Pump system installed and ventilation alterations made, dealt with Jed who walked me and my wife through our options, and actually explained we were better off with a cheaper system which shows they aren’t just in it for the money. … Would recommend them for sure.' },
        { name: 'Derek W.', text: 'Very helpful all around with what was needed and ensured that we were well taken care of. Very polite, Clean and punctual. reused materials that were feasible and was not concerned with overselling us! solid 10/10 would call them again! Thank you!' },
      ],
    },
    {
      fear: 'The final bill won’t match the quote.',
      h: 'You see the price <em>before we pick up a tool.</em>',
      p: 'Your technician diagnoses the problem, lays out your options and what each one costs, then waits for your yes. Nothing extra gets added without your approval. The number you agree to is the number you pay.',
      proof: ['Price agreed up front', 'No add-ons without approval', 'Clear, itemized invoices'],
      reviews: [
        { name: 'Adrienne T.', text: 'Thanks to Aiden for replacing my analog thermostat with a digital one and for some long overdue furnace maintenance! Every step was explained in detail along the way. No surprises with the bill at the end. Excellent, courteous service 2 days before a blizzard.' },
        { name: 'Dora D.', text: 'Jed, the co owner of the company provided an excellent presentation about furnace and air conditioning options and all cost involved with installation. No surprises with this company! Everything was provided as promised.' },
      ],
    },
    {
      fear: 'I’ll be left in the dark about everything.',
      h: 'You’ll always know who’s coming, <em>when, and why.</em>',
      p: 'Michelle at the front desk books you in and keeps you posted. You get a call when your technician is on the way, not a vague eight-hour window. Then they walk you through what they found in plain English. No jargon, no talking down, every question answered.',
      proof: ['A real person answers', 'On-my-way call', 'Plain-English explanations'],
      photo: { src: 'michelle.jpg', alt: 'Michelle, reception and customer care at Titanium Mechanical, standing in front of a service van', cap: 'Michelle, reception & customer care. Usually the first voice you hear.' },
      reviews: [
        { name: 'Julia B.', text: 'Aiden was our tech he came out and did a whole walk through and explained everything in terms I (a 27 year old female with ZERO furnace knowledge) was able to understand. He was respectful of our home making sure to wear boot covers inside. He was friendly to my children.' },
        { name: 'Jackie K.', text: 'Once the problem had been diagnosed, several repair options including price quotes were presented. They really take time to explain each of the options. There’s no pressure and one can make an informed decision. … I really feel heard and I never feel rushed. The call to say that they’re on their way. No, guessing as to when they will arrive.' },
      ],
    },
    {
      fear: 'They’ll rush the job and disappear.',
      h: 'Boot covers on. Drop cloths down. <em>Gone only when it’s right.</em>',
      p: 'We test everything before we pack up, walk you through what was done, and clean up so thoroughly you’d hardly know we were there. On bigger installs, we come back to check on it.',
      proof: ['Boot covers, every visit', 'Tested before we leave', 'Follow-up on installs'],
      reviews: [
        { name: 'Holly B.', text: 'Titanium was super professional and did a great job fixing my air conditioning! … Something in particular that stood out was that they wore boot covers when working in my house and cleaned up before leaving! I have never had any other trade do that before! I really appreciated that!' },
        { name: 'Murray C.', text: 'We were completely blown away by this company. They were very professional and friendly but got the job done. They worked so diligently- answered all our questions. When they were done with the installation you couldn’t tell they were here. Jed looked after all our needs and even did a follow up.' },
      ],
    },
    {
      fear: 'Once they’re paid, they’re gone.',
      h: 'The invoice isn’t goodbye. <em>It’s the start.</em>',
      p: 'We’re a local shop at 377 Main Street, and we’re not going anywhere. Questions after the job get answered. Problems after the job get fixed. Maintenance plans keep an eye on your system year after year. Some of our customers’ parents were our customers first.',
      proof: ['Local shop on Main St', 'We stand behind our work', 'Annual maintenance plans'],
      photo: { src: 'truck.jpg', alt: 'A Titanium Mechanical technician standing beside a branded company truck', cap: 'Same trucks, same faces, year after year.' },
      reviews: [
        { name: 'Garry R.', text: 'Later I had trouble with the new water conditioner system. … I said I was not in a rush but he insisted it needed to be fixed now and set up an appointment one day later. [They] waived the service call fee which I appreciated. Wayne came out on a miserable afternoon and worked to solve the issue, in the end he replaced the conditioner. … To me that is beyond excellent customer service.' },
        { name: 'Jackie P.', text: 'Great quality work completed. Jed has always been available to answer my calls and questions at anytime. … Excellent customer service and good quality work that they stand behind.' },
      ],
    },
    {
      fear: 'It’ll die on a weekend and I’ll be stuck.',
      h: 'Saturday night. Christmas Eve. <em>We pick up.</em>',
      p: 'Furnaces don’t check the calendar, so neither do we. Our emergency line is open 24 hours a day, 7 days a week, holidays included. After hours, you’re talking to one of our own technicians, and you’ll know what an emergency visit costs before anyone gets in a truck.',
      proof: ['Open 24/7/365', 'Our own technicians, not a call centre', 'Emergency pricing told up front'],
      reviews: [
        { name: 'Daniel W.', text: 'Christmas Eve and the furnace went out! Started calling local plumbing and heating companies. Of course it being Sunday and Christmas Eve there was nobody answering phones. … But Peter answered right away! He asked lots of question about our furnace and was up front on the cost to have him come out on an emergency call on Christmas Eve. Once here which only took about an hour, he told us exactly what he would be doing … No pressure!' },
        { name: 'Julia F.', text: 'I was pleasantly surprised when someone actually answered my call at 11pm on Saturday, when our sewer pump broke and stopped pumping grey waters. At first we were given some tips to try to see if the pump starts running again. When this did not work, Erik promptly arrived at our house on Sunday, as promised, and fixed the issue.' },
      ],
    },
  ],

  // ---- team band ----
  team: {
    eyebrow: 'The people who show up',
    h: 'Not a call centre. <em>Your neighbours.</em>',
    p: 'Family driven. Community trusted. Every technician who walks through your door is part of our own crew, and every one of them knows what a Manitoba January does to a furnace.',
  },

  // ---- services ----
  services: [
    { t: 'Heating', d: 'Furnace repair & installs, boilers, heat pumps, geothermal, fireplaces', img: 'heating.jpg' },
    { t: 'Cooling', d: 'Central A/C, ductless mini-splits, air-to-air heat pumps, commercial rooftop units', img: 'cooling.jpg' },
    { t: 'Plumbing', d: 'Repairs, drain cleaning, camera inspections, hot water tanks, well & septic pumps', img: 'plumbing.jpg' },
    { t: 'Water & air quality', d: 'Water softeners & treatment, testing, filtration, humidifiers, dehumidifiers, purifiers', img: 'air.jpg' },
    { t: 'Commercial & agricultural', d: 'Rooftop units, boilers and HVAC for shops, offices and farms', img: 'cooling2.jpg' },
  ],

  // ---- review carousel: 22 real Google reviews (none repeated from the objections) ----
  carousel: [
    { name: 'Jack N.', text: 'What a fantastic company from start to finish!! We called on a Saturday morning (early) and someone actually answered, had someone come down within 2 hours and walk us through the entire process. A huge shoutout to Larry and the crew that made this a seamless, stress free process from A-Z!!' },
    { name: 'Holly P.', text: 'I wish I could give this company 10 stars. My wedding ring fell down an open vent today in my office building. … had someone out in less than an hour. This was not the 10 min Job they thought it to be, and once retrieved, they still refused to charge me, they were happy to get this back for me. Just genuine all around good people here!!' },
    { name: 'Chris C.', text: 'Excellent and very timely service. We called at 7:15 am and had the technician at our door with in a couple of hours and the system backup and running by noon. Kevin explained the problem very thoroughly and laid out the options for us to consider. … The invoice was clear and the payment process seamless.' },
    { name: 'Aaron W.', text: 'Saturday evening I developed a water leak in the basement and with it being thanksgiving weekend I figured for sure I’d have trouble getting someone out. My call was answered immediately and … Aiden was on his way to have us fixed up. He was clear about cost and what to expect and he was very professional and respectful.' },
    { name: 'Barry B.', text: 'We had a serious plumbing issue that another plumbing company from Steinbach couldn’t repair. Josh came over and fixed the problem within a couple of hours, fantastic job. I highly reccomend Titanium Mechanical, great service and really good work!' },
    { name: 'Natasha F.', text: 'Chris was super friendly booking the service call quickly. There was excellent communication in keeping me posted on when I could expect the service call to happen. When Kevin came the very next day, he was organized, informative, professional and an all around nice guy. … they will continue to be our first call!!' },
    { name: 'Aaron M.', text: 'Peter was able to quickly diagnose the issue with our furnace. He then presented several options to remedy the issue covering differing levels of repair and costs … After our selection, he got the job done a little quicker than he had estimated. He worked professionally and showed care for our home (even wearing boot coverings to keep our floors clean).' },
    { name: 'Shaun S.', text: 'We upgraded our electric furnace to a top of the line 98% efficiency gas furnace … The work was very professional and neat and clean. They worked on one of the coldest days so far (-41C). Hands down there’s no other place I felt so satisfied with. We have signed a maintenance plan with them.' },
    { name: 'Angeline M.', text: 'I know the importance of keeping the system maintained and how helpful it can be when you have an early warning about problems instead of having to pay for an emergency call so we are part of their regular maintenance program. … They must stress cleanliness because everything is always spotless when one of their technicians leaves.' },
    { name: 'Ryan L.', text: 'Had TM replace my 20 year old electric furnace with a new natural gas furnace from Daikin paired with a central a/c unit from Daikin as well. The installers were knowledgeable, quick, respectful and cleaned up after themselves. The communication was great … he kept me up to date with everything.' },
    { name: 'Jodi W.', text: 'Not only did the guys come out outside of their regular hours to accommodate. They got a 5 hour job done in 3! Did a great job. Billy went out of his way to explain things to me that weren’t apart of the services. Great job, great guys. Will be a repeat customer.' },
    { name: 'Cailin B.', text: 'Amazing customer service! Called after hours about a poorly heating furnace and spoke with Peter who was willing to come immediately-but I was ok for the night. Instead he came at 8am and stayed until both furnaces were repaired, cleaned, and running well.' },
    { name: 'Jamie O.', text: 'We had an issue with our septic pump and called. We got an appointment day of and our technician Peter was fantastic! Fixed our issue same day and was very polite and professional. Staff over the phone were also polite, helpful and understanding of the problem.' },
    { name: 'Rad B.', text: 'I contacted Titanium Mechanical when our Central Air unit wasn’t working and it happened during the heatwave. As busy as they were, they came as fast as they could and did a fantastic job! Erik was super nice and fast! Thanks, guys! I will contact you again in the future!' },
    { name: 'Diane H.', text: 'Can’t say enough about the customer service level and communication with this company. They answered their phone. They came when they said they would, they communicated with us even on the day of the appointment that they might run a bit late. … They are top notch.' },
    { name: 'Gabe', text: 'Jeff was awesome and very friendly to us. He made the trip to Vita to help us with a water clog/backup. … I’ve met plumbers who obviously dislike their job and carry a bad attitude with them but Jeff clearly enjoys what he does and seems to take pride in his quality of work.' },
    { name: 'Catherine B.', text: 'Kevin from Titanium Mechanical was on time fast, friendly, knowledgeable, professional and took the time to explain to us what was needed what was not needed. He listened to our concerns. … After the repair he cleaned up after himself. You would not know he was here.' },
    { name: 'Tami W.', text: 'Kevin is the one of the nicest service men I have ever come in contact with! He has the best communication, so professional and friendly. He has shown up twice now pulling us out of emergent situations. This type of service will keep us life-long customers!' },
    { name: 'Gisele G.', text: 'I was having issues with my furnace, no heat on a long weekend. I called Titanium, they answered the phone, got my key info. Within 15 minutes Peter called advising time he when he would come by. He diagnosed the problem quickly. Great communication, explained everything.' },
    { name: 'Dave B.', text: 'Great people to deal with! They gave us different options but did not pressure us into any particular product. They took the time to explain things and answer any questions we had regarding the products and installation process. The installation team was very respectful of our house, and cleaned up after themselves.' },
    { name: 'Ginette T.', text: 'This company goes above and beyond. They are respectful, courteous and very professional towards us and our home. … They explain the work into detail and their rates are more than reasonable. The work was performed in the time that they mentioned.' },
    { name: 'Andre T.', text: 'We had issue with our electric furnace and Peter showed up within the hour and had the problem solved and fixed in no time. We also previously had an emergency furnace issue on a weekend evening. Peter took my call right away, was friendly and very helpful, showed up on time, and went over everything thoroughly.' },
  ],

  // ---- offers & financing (from the current site's promotions + financing pages) ----
  offers: {
    eyebrow: 'Comfort that fits the budget',
    h: 'A new high-efficiency furnace <em>from $62 a month.</em>',
    p: 'Stop pouring money into a furnace that’s past its prime. Flexible financing through Financeit, SNAP Home Finance and Manitoba energy-efficiency programs, with a free, no-pressure quote first.',
    side: [
      { k: 'Heat pump bonus', h: 'Free communicating thermostat', p: 'With the purchase of selected heat pump models.' },
      { k: 'Maintenance plans', h: 'Catch it in October, not at 2 a.m. in January.', p: 'Annual heating and cooling tune-ups that find small problems before they become emergencies.' },
    ],
  },

  // ---- service areas ----
  areas: ['Steinbach', 'Ste. Anne', 'Mitchell', 'Blumenort', 'La Broquerie', 'Paradise Village', 'Friedensfeld', 'Kleefeld', 'Landmark', 'Grunthal'],

  // ---- final CTA ----
  final: {
    eyebrow: 'Free quote · No obligation',
    h: 'It’s cold out there. <em>Let’s fix that.</em>',
    p: 'Call now and a real person answers, day or night. Or send us the details and our team will get back to you with options and a straight price.',
    ps: 'If your furnace is making a new noise, cycling on and off, or your bill just jumped, call now. A tune-up today costs far less than an emergency at 2 a.m. in January.',
  },

  brands: ['Daikin_logo_PNG1.png', 'carrier.png', 'payne.png', 'uponor.png', 'life-breath.png', 'broan.png', 'heat-link.png', 'concept.png', 'logo-hrai.png', 'acc-business.png', 'FinanceIt-Logo.png'],
  brandW: { 'Daikin_logo_PNG1.png': 64, 'FinanceIt-Logo.png': 80, 'acc-business.png': 109, 'logo-hrai.png': 121 },
};
