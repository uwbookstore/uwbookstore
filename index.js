const ebookActivateLink = document.querySelector('.ebookActivateLink');
const campusEbookLink = document.querySelector('a.campusEbookLink');
const col12 = ebookActivateLink.parentElement;

const popupInfo = document.createElement('p');
popupInfo.innerHTML = `Pop-ups need to be enabled for this page. <a href="https://text.uwbookstore.com/SiteText?id=64669">View Instructions</a> for enabling pop-ups.`;

ebookActivateLink.textContent = `Click here to activate in-store purchase.`;

col12.classList.add('content-grid', 'mt-2');
col12.classList.remove('col-12');
col12.style.gap = '15px';

const vitalSourceEx = document.createElement('div');
vitalSourceEx.innerHTML = `<a href="${ebookActivateLink}">Click here to activate in-store purchase.</a> <span class="example-text">Example: YWNBAUGUX7WNYQW959S(20 Character Code)</span>`;

const campusEbookEx = document.createElement('div');
campusEbookEx.innerHTML = `<a href="${campusEbookLink}">Click here to access any Campus eBookstore purchase.</a> <span class="example-text">Example: Y2D3-D3Y2-Y3D2 (12 Character Code)</span>`;

col12.append(vitalSourceEx);
ebookActivateLink.style.display = 'none';
col12.append(campusEbookEx);
// campusEbookLink.style.display = 'none';
col12.append(popupInfo);

// const ebookActivateLink = document.querySelector('a.ebookActivateLink'); const
// campusEbookLink = document.querySelector('a.campusEbookLink'); const
// vitalSourceEx = document.createElement('span');
// vitalSourceEx.classList.add('example-text'); vitalSourceEx.innerHTML =
// `Example: YWNBAUGUX7WNYQW959S9 (20 Character Code)`; const campusEbookEx =
// document.createElement('span'); campusEbookEx.classList.add('example-text');
// campusEbookEx.innerHTML = `Example: Y2D3-D3Y2-Y3D2 (12 Character Code)`;
// ebookActivateLink.after(vitalSourceEx); campusEbookLink.after(campusEbookEx);

// const campusEbookEx = document.createElement('span');
// campusEbookEx.classList.add('example-text');
// campusEbookEx.innerHTML = `Example: Y2D3-D3Y2-Y3D2 (12 Character Code)`;

// ebookActivateLink.after(vitalSourceEx);
// campusEbookLink.after(campusEbookEx);

// (() => {
//   const faqCfg = window.FAQ_CONFIG;

//   const faqs = faqCfg.faqs;

//   const faqroot = document.getElementById('techFaqAccordion');

//   faqs.forEach((faq, i) => {
//     const { question, answer } = faq;
//     const faqTrigger = document.createElement('h3');
//     const faqAnswer = document.createElement('div');

//     faqTrigger.innerHTML = `
//       <button aria-expanded="false" class="Accordion-trigger" aria-controls="techFaq${i}" id="techFaq${i}id">
//         <span class="Accordion-title">
//           Q: ${question}?
//         </span>
//         <span class="Accordion-icon"></span>
//       </button>
//     `;

//     faqAnswer.id = `techFaq${i}`;
//     faqAnswer.className = 'Accordion-panel';
//     faqAnswer.role = 'region';
//     faqAnswer.setAttribute('aria-labelledby', `techFaq${i}id`);
//     faqAnswer.hidden = 'hidden';
//     faqAnswer.innerHTML = answer;

//     faqroot.appendChild(faqTrigger);
//     faqroot.appendChild(faqAnswer);
//   });
// })();

// const brands = [
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/47-Brand',
//     logo: '47Brand.png',
//     text: "'47 Brand",
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Antigua',
//     logo: 'antigua.png',
//     text: 'Antigua',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Badger-Doodles',
//     logo: 'badgerDoodles.png',
//     text: 'Badger Doodles',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Blue-84',
//     logo: 'blue84.png',
//     text: 'Blue 84',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Blue-Q',
//     logo: 'blue-Q.png',
//     text: 'Blue Q',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Boxercraft',
//     logo: 'boxercraft.png',
//     text: 'Boxercraft',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Champion',
//     logo: 'champion.png',
//     text: 'Champion',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Columbia',
//     logo: 'columbia.png',
//     text: 'Columbia',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Game-Bibs',
//     logo: 'gameBibs.png',
//     text: 'Game Bibs',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Gameday-Social',
//     logo: 'gameDaySocial.png',
//     text: 'Gameday Social',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Gear-For-Sports',
//     logo: 'gear.png',
//     text: 'Gear For Sports',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Hair-2-U',
//     logo: 'hair2U.png',
//     text: 'Hair2U',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Hydro-Flask',
//     logo: 'HydroFlask.png',
//     text: 'Hydro Flask',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Hype-and-Vice',
//     logo: 'hype.png',
//     text: 'Hype and Vice',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Iron-Joc',
//     logo: 'ironJoc.png',
//     text: 'Iron Joc',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Johnnie-)',
//     logo: 'johnnieO.png',
//     text: 'Johnnie-O',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Julia-Gash',
//     logo: 'juliaGash.png',
//     text: 'Julia Gash',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Kady-Luxe',
//     logo: 'kadyluxe.png',
//     text: 'Kady Luxe',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/kyle-Cavan',
//     logo: 'kyleCavan.png',
//     text: 'Kyle Cavan',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Lands-End',
//     logo: 'landsEnd.png',
//     text: "Lands' End",
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/League',
//     logo: 'league.png',
//     text: 'League',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Legacy',
//     logo: 'legacy.png',
//     text: 'Legacy',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Manitowoc-Minute',
//     logo: 'manitowocMinute.png',
//     text: 'Manitowoc Minute',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Old-Fashioned-Golf',
//     logo: 'oldFashionedGolf.png',
//     text: 'Old Fashioned Golf',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Tommy-Bahama',
//     logo: 'tommyBahama.png',
//     text: 'Tommy Bahama',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Under-Armour',
//     logo: 'underArmour.png',
//     text: 'Under Armour',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/Wisconsin-Design-Team',
//     logo: 'wiscDesignTeam.png',
//     text: 'Wisconsin Design Team',
//   },
//   {
//     link: 'https://www.uwbookstore.com/Wisconsin-Badgers/shop-by-brand/ZooZatz',
//     logo: 'zooZatz.png',
//     text: 'ZooZatz',
//   },
// ];

// const brandsContainer = document.getElementById('shop-by-brand');

// brands.forEach((brand) => {
//   const container = document.createElement('div');

//   container.className = 'shop-by-brand-cell';
//   container.innerHTML = `
//     <a href="${brand.link}">
//       <img src="https://i.univbkstr.com/img/logos/brands/${brand.logo}" alt="${brand.text}" class="img-fluid d-block">
//     </a>
//   `;

//   brandsContainer.appendChild(container);
// });
