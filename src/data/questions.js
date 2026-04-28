// CGPSC Prelims MCQ Bank
// Categories: history, geography, polity, economy, science, cg (Chhattisgarh special)

const history = [
  { cat: 'history', level: 'junior', q: 'The Battle of Plassey (1757) was fought between the British and?', opts: ['Hyder Ali', 'Siraj-ud-Daulah', 'Tipu Sultan', 'Shah Alam II'], ans: 1, exp: 'Siraj-ud-Daulah, the Nawab of Bengal, was defeated by Robert Clive at Plassey, marking start of British dominance in India.' },
  { cat: 'history', level: 'junior', q: 'Who founded the Indian National Congress in 1885?', opts: ['Bal Gangadhar Tilak', 'Dadabhai Naoroji', 'A.O. Hume', 'Gopal Krishna Gokhale'], ans: 2, exp: 'Allan Octavian Hume, a retired British civil servant, founded the INC in 1885.' },
  { cat: 'history', level: 'junior', q: 'The Quit India Movement was launched in?', opts: ['1940', '1942', '1945', '1947'], ans: 1, exp: 'The Quit India Movement was launched by Mahatma Gandhi on 8 August 1942.' },
  { cat: 'history', level: 'junior', q: 'Ashoka\'s Dhamma was primarily based on?', opts: ['Military conquest', 'Moral and ethical conduct', 'Trade expansion', 'Vedic rituals'], ans: 1, exp: 'Ashoka\'s Dhamma emphasized non-violence, tolerance, respect for elders, and compassion.' },
  { cat: 'history', level: 'mid', q: 'The Champaran Satyagraha (1917) was related to?', opts: ['Salt tax', 'Indigo cultivation', 'Land revenue', 'Mill workers'], ans: 1, exp: 'Champaran Satyagraha opposed the forced cultivation of indigo by British planters in Bihar.' },
  { cat: 'history', level: 'mid', q: 'Who gave the slogan "Do or Die"?', opts: ['Subhas Chandra Bose', 'Jawaharlal Nehru', 'Mahatma Gandhi', 'Sardar Patel'], ans: 2, exp: 'Mahatma Gandhi gave the "Do or Die" slogan during the Quit India Movement in 1942.' },
  { cat: 'history', level: 'mid', q: 'The first Governor-General of independent India was?', opts: ['C. Rajagopalachari', 'Lord Mountbatten', 'Jawaharlal Nehru', 'Dr. Rajendra Prasad'], ans: 1, exp: 'Lord Mountbatten was the first Governor-General of independent India (1947–1948).' },
  { cat: 'history', level: 'senior', q: 'The Permanent Settlement of 1793 was introduced by?', opts: ['Warren Hastings', 'Lord Cornwallis', 'Lord Wellesley', 'Lord Dalhousie'], ans: 1, exp: 'Lord Cornwallis introduced the Permanent Settlement in Bengal, Bihar, and Orissa in 1793.' },
  { cat: 'history', level: 'senior', q: 'Which act introduced the principle of competitive examination for civil services?', opts: ['Charter Act 1833', 'Government of India Act 1858', 'Charter Act 1853', 'Indian Councils Act 1861'], ans: 2, exp: 'The Charter Act of 1853 introduced competitive examinations for recruitment to the Indian Civil Service.' },
]

const geography = [
  { cat: 'geography', level: 'junior', q: 'The Tropic of Cancer passes through which Indian state?', opts: ['Rajasthan', 'Kerala', 'Tamil Nadu', 'Andhra Pradesh'], ans: 0, exp: 'The Tropic of Cancer (23.5°N) passes through Rajasthan, Gujarat, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.' },
  { cat: 'geography', level: 'junior', q: 'The largest river basin in India is?', opts: ['Godavari', 'Krishna', 'Ganga', 'Indus'], ans: 2, exp: 'The Ganga basin is the largest river basin in India covering about 8.6 lakh sq km.' },
  { cat: 'geography', level: 'junior', q: 'Which soil is most suitable for cotton cultivation?', opts: ['Alluvial soil', 'Red soil', 'Black (Regur) soil', 'Laterite soil'], ans: 2, exp: 'Black soil (Regur) retains moisture well and is rich in calcium, ideal for cotton cultivation.' },
  { cat: 'geography', level: 'mid', q: 'The Narmada river flows into which sea?', opts: ['Bay of Bengal', 'Arabian Sea', 'Indian Ocean', 'Palk Strait'], ans: 1, exp: 'The Narmada flows westward and drains into the Arabian Sea near Bharuch, Gujarat.' },
  { cat: 'geography', level: 'mid', q: 'India\'s highest peak is?', opts: ['Nanda Devi', 'Kanchenjunga', 'K2', 'Mount Everest'], ans: 1, exp: 'Kanchenjunga (8,586 m) is the highest peak in India, located on the border of Sikkim and Nepal.' },
  { cat: 'geography', level: 'mid', q: 'Which type of rainfall is received along the Western Ghats?', opts: ['Cyclonic', 'Convectional', 'Orographic', 'Frontal'], ans: 2, exp: 'The Western Ghats receive orographic (relief) rainfall as moist winds are forced upward.' },
  { cat: 'geography', level: 'senior', q: 'The Eastern Ghats are discontinuous hills running parallel to?', opts: ['Arabian Sea coast', 'Bay of Bengal coast', 'Himalayan range', 'Vindhya range'], ans: 1, exp: 'The Eastern Ghats run roughly parallel to the Bay of Bengal coast from Odisha to Tamil Nadu.' },
]

const polity = [
  { cat: 'polity', level: 'junior', q: 'The Constitution of India came into force on?', opts: ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'], ans: 2, exp: 'The Constitution was adopted on 26 November 1949 but came into force on 26 January 1950, celebrated as Republic Day.' },
  { cat: 'polity', level: 'junior', q: 'The Preamble of the Indian Constitution was inspired by the Constitution of?', opts: ['USA', 'UK', 'France', 'USSR'], ans: 0, exp: 'The concept of Preamble was borrowed from the USA. The ideals of liberty, equality and fraternity were borrowed from France.' },
  { cat: 'polity', level: 'junior', q: 'The minimum age to become the President of India is?', opts: ['25 years', '30 years', '35 years', '40 years'], ans: 2, exp: 'Article 58 requires the President to be at least 35 years of age.' },
  { cat: 'polity', level: 'mid', q: 'Which schedule of the Constitution contains the list of languages?', opts: ['6th Schedule', '7th Schedule', '8th Schedule', '9th Schedule'], ans: 2, exp: 'The 8th Schedule contains the list of official languages recognized by the Constitution (currently 22 languages).' },
  { cat: 'polity', level: 'mid', q: 'The Right to Education (Article 21A) was added by which constitutional amendment?', opts: ['86th', '44th', '52nd', '73rd'], ans: 0, exp: 'The 86th Constitutional Amendment (2002) inserted Article 21A making free and compulsory education a fundamental right.' },
  { cat: 'polity', level: 'mid', q: 'Which article of the Constitution deals with Financial Emergency?', opts: ['Article 352', 'Article 356', 'Article 360', 'Article 365'], ans: 2, exp: 'Article 360 deals with Financial Emergency, which has never been declared in India so far.' },
  { cat: 'polity', level: 'senior', q: 'The Directive Principles of State Policy are borrowed from the Constitution of?', opts: ['USA', 'Ireland', 'Canada', 'Australia'], ans: 1, exp: 'The Directive Principles of State Policy (Part IV) were borrowed from the Irish Constitution of 1937.' },
  { cat: 'polity', level: 'senior', q: 'Which writ is issued against unlawful detention?', opts: ['Mandamus', 'Certiorari', 'Habeas Corpus', 'Quo Warranto'], ans: 2, exp: 'Habeas Corpus means "you shall have the body" — it directs the authority to produce the detained person before the court.' },
]

const economy = [
  { cat: 'economy', level: 'junior', q: 'GDP stands for?', opts: ['Gross Domestic Product', 'General Development Plan', 'Gross Demand Price', 'General Domestic Policy'], ans: 0, exp: 'GDP (Gross Domestic Product) is the total monetary value of all goods and services produced within a country in a year.' },
  { cat: 'economy', level: 'junior', q: 'The Reserve Bank of India was established in?', opts: ['1935', '1947', '1949', '1952'], ans: 0, exp: 'RBI was established on 1 April 1935 under the Reserve Bank of India Act, 1934.' },
  { cat: 'economy', level: 'mid', q: 'Which five-year plan in India gave priority to agriculture?', opts: ['First Plan', 'Second Plan', 'Third Plan', 'Fourth Plan'], ans: 0, exp: 'The First Five Year Plan (1951–56) gave top priority to agriculture and irrigation.' },
  { cat: 'economy', level: 'mid', q: 'NABARD is related to?', opts: ['Industrial finance', 'Agricultural and rural development', 'Foreign trade', 'Urban housing'], ans: 1, exp: 'NABARD (National Bank for Agriculture and Rural Development) provides credit and development support for agriculture.' },
  { cat: 'economy', level: 'senior', q: 'The Laffer Curve depicts the relationship between?', opts: ['Inflation and unemployment', 'Tax rates and tax revenue', 'Money supply and GDP', 'Exports and imports'], ans: 1, exp: 'The Laffer Curve shows that beyond an optimal tax rate, higher rates reduce total tax revenue by discouraging activity.' },
]

const science = [
  { cat: 'science', level: 'junior', q: 'The unit of electric current is?', opts: ['Volt', 'Watt', 'Ampere', 'Ohm'], ans: 2, exp: 'Ampere (A) is the SI unit of electric current, named after André-Marie Ampère.' },
  { cat: 'science', level: 'junior', q: 'Which gas is most abundant in Earth\'s atmosphere?', opts: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'], ans: 2, exp: 'Nitrogen makes up about 78% of Earth\'s atmosphere, followed by oxygen at 21%.' },
  { cat: 'science', level: 'mid', q: 'The process by which plants make food using sunlight is called?', opts: ['Respiration', 'Transpiration', 'Photosynthesis', 'Fermentation'], ans: 2, exp: 'Photosynthesis converts CO₂ and water into glucose using light energy, releasing oxygen as a byproduct.' },
  { cat: 'science', level: 'mid', q: 'Newton\'s first law of motion is also called?', opts: ['Law of acceleration', 'Law of inertia', 'Law of action-reaction', 'Law of gravitation'], ans: 1, exp: 'Newton\'s first law states that an object remains at rest or in uniform motion unless acted upon by an external force — called the law of inertia.' },
  { cat: 'science', level: 'senior', q: 'Which vitamin is produced by the human body when exposed to sunlight?', opts: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], ans: 3, exp: 'Vitamin D is synthesized in the skin when exposed to UVB radiation from sunlight.' },
]

const cg = [
  { cat: 'cg', level: 'junior', q: 'Chhattisgarh was carved out from which state?', opts: ['Maharashtra', 'Madhya Pradesh', 'Odisha', 'Andhra Pradesh'], ans: 1, exp: 'Chhattisgarh was carved out of Madhya Pradesh and became the 26th state of India on 1 November 2000.' },
  { cat: 'cg', level: 'junior', q: 'What is the capital of Chhattisgarh?', opts: ['Bilaspur', 'Korba', 'Raipur', 'Bhilai'], ans: 2, exp: 'Raipur is the capital and largest city of Chhattisgarh.' },
  { cat: 'cg', level: 'junior', q: 'The largest tribal community in Chhattisgarh is?', opts: ['Gond', 'Baiga', 'Halba', 'Oraon'], ans: 0, exp: 'The Gond tribe is the largest tribal community in Chhattisgarh, spread across multiple districts.' },
  { cat: 'cg', level: 'junior', q: 'Chhattisgarh is known as the "Rice Bowl" of India due to?', opts: ['High rice consumption', 'Largest rice export', 'Abundant rice production', 'First rice cultivation'], ans: 2, exp: 'Chhattisgarh produces large quantities of rice and is known as the "Rice Bowl of Central India".' },
  { cat: 'cg', level: 'mid', q: 'The Indravati National Park is located in which district of Chhattisgarh?', opts: ['Bastar', 'Raipur', 'Korba', 'Surguja'], ans: 0, exp: 'Indravati National Park is located in Bijapur district (formerly Bastar) and is a tiger reserve.' },
  { cat: 'cg', level: 'mid', q: 'Which river is considered the lifeline of Chhattisgarh?', opts: ['Narmada', 'Godavari', 'Mahanadi', 'Son'], ans: 2, exp: 'The Mahanadi river is considered the lifeline of Chhattisgarh, originating in Sihawa district.' },
  { cat: 'cg', level: 'mid', q: 'The famous Chitrakote waterfall is on which river?', opts: ['Mahanadi', 'Indravati', 'Sheonath', 'Hasdeo'], ans: 1, exp: 'Chitrakote, India\'s widest waterfall, is on the Indravati river in Bastar district.' },
  { cat: 'cg', level: 'mid', q: 'Bastar Dussehra is unique because it is celebrated for how many days?', opts: ['7 days', '10 days', '15 days', '75 days'], ans: 3, exp: 'Bastar Dussehra is the world\'s longest Dussehra, celebrated for 75 days starting from Shravan month.' },
  { cat: 'cg', level: 'senior', q: 'The Bhilai Steel Plant was set up with collaboration from which country?', opts: ['USA', 'UK', 'USSR', 'Germany'], ans: 2, exp: 'Bhilai Steel Plant was established in 1959 with Soviet (USSR) collaboration and remains one of India\'s largest steel plants.' },
  { cat: 'cg', level: 'senior', q: 'Which district of CG has the highest forest cover?', opts: ['Bastar', 'Surguja', 'Kanker', 'Dantewada'], ans: 0, exp: 'Bastar district has the highest forest cover in Chhattisgarh, with dense tropical and subtropical forests.' },
  { cat: 'cg', level: 'senior', q: 'Chhattisgarh\'s Hasdeo Aranya region is known for?', opts: ['Tiger reserve', 'Coal mining area', 'Wheat production', 'Diamond mines'], ans: 1, exp: 'Hasdeo Aranya is a dense forest region rich in coal deposits, subject to ongoing controversy over mining vs conservation.' },
]

export const QUESTIONS = [
  ...history,
  ...geography,
  ...polity,
  ...economy,
  ...science,
  ...cg,
]

export const CATEGORIES = [
  { id: 'all',       label: 'All Subjects' },
  { id: 'history',   label: 'History' },
  { id: 'geography', label: 'Geography' },
  { id: 'polity',    label: 'Polity' },
  { id: 'economy',   label: 'Economy' },
  { id: 'science',   label: 'Science' },
  { id: 'cg',        label: 'CG Special' },
]
