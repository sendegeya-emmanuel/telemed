const AREAS = [
  "Rohero",
  "Kinindo",
  "Nyakabiga",
  "Kamenge",
  "Ngagara",
  "Buyenzi",
  "Musaga",
  "Kanyosha",
  "Cibitoke"
];

const MEDICINES = [
  {
    name: "Artemether-Lumefantrine",
    category: "Antimalarial",
    use: "A common medicine for uncomplicated malaria. A pharmacist or doctor confirms the dose.",
    pharmacies: [
      { name: "Pharmacie Rohero", area: "Rohero", landmark: "Beside Rohero market, two doors from the post office", stock: "in", price: 12500, distance: "0.6 km" },
      { name: "Pharmacie Kinindo Care", area: "Kinindo", landmark: "Past the Kinindo roundabout, next to the primary school", stock: "low", price: 13000, distance: "1.4 km" },
      { name: "Pharmacie Nyakabiga", area: "Nyakabiga", landmark: "Across from Nyakabiga parish, beside the water point", stock: "out", price: 12000, distance: "2.1 km" }
    ]
  },
  {
    name: "Paracetamol tablets",
    category: "Pain relief",
    use: "Pain and fever relief kept for home and clinic use. Ask before giving it to a child.",
    pharmacies: [
      { name: "Pharmacie Buyenzi", area: "Buyenzi", landmark: "On the main Buyenzi road, opposite the bus stop", stock: "in", price: 2500, distance: "0.9 km" },
      { name: "Pharmacie Ngagara", area: "Ngagara", landmark: "Near Ngagara market, green sign beside the bakery", stock: "in", price: 2800, distance: "1.5 km" },
      { name: "Pharmacie Musaga", area: "Musaga", landmark: "After the Musaga bridge, first shop on the left", stock: "low", price: 3000, distance: "3.2 km" }
    ]
  },
  {
    name: "Oral rehydration salts",
    category: "Child health",
    use: "Used when someone is losing fluid from diarrhea. Start care early and go to a clinic if the person is very weak.",
    pharmacies: [
      { name: "Pharmacie Cibitoke", area: "Cibitoke", landmark: "Behind the Cibitoke taxi stand, white door with a green cross", stock: "in", price: 1500, distance: "1.1 km" },
      { name: "Pharmacie Kanyosha", area: "Kanyosha", landmark: "Along the Kanyosha road, next to the community school", stock: "in", price: 1600, distance: "2.4 km" },
      { name: "Pharmacie Rohero", area: "Rohero", landmark: "Beside Rohero market, two doors from the post office", stock: "low", price: 1800, distance: "0.6 km" }
    ]
  },
  {
    name: "Amoxicillin",
    category: "Antibiotic",
    use: "An antibiotic that should only be given when a clinician prescribes it.",
    pharmacies: [
      { name: "Pharmacie Kamenge", area: "Kamenge", landmark: "Below Kamenge hospital hill, facing the roundabout", stock: "in", price: 7500, distance: "1.3 km" },
      { name: "Pharmacie Kinindo Care", area: "Kinindo", landmark: "Past the Kinindo roundabout, next to the primary school", stock: "out", price: 8000, distance: "1.4 km" }
    ]
  },
  {
    name: "Salbutamol inhaler",
    category: "Emergency supply",
    use: "Relief inhaler for wheezing. A person who cannot breathe needs a hospital immediately.",
    pharmacies: [
      { name: "Pharmacie Nyakabiga", area: "Nyakabiga", landmark: "Across from Nyakabiga parish, beside the water point", stock: "in", price: 18500, distance: "1.2 km" },
      { name: "Pharmacie Ngagara", area: "Ngagara", landmark: "Near Ngagara market, green sign beside the bakery", stock: "low", price: 19000, distance: "1.8 km" }
    ]
  },
  {
    name: "Insulin (sample listing)",
    category: "Chronic care",
    use: "Cold-chain medicine for diabetes. Confirm storage and the prescription at the pharmacy counter.",
    pharmacies: [
      { name: "Pharmacie Rohero", area: "Rohero", landmark: "Beside Rohero market, two doors from the post office", stock: "low", price: 35000, distance: "0.6 km" },
      { name: "Pharmacie Kamenge", area: "Kamenge", landmark: "Below Kamenge hospital hill, facing the roundabout", stock: "out", price: 34000, distance: "2.9 km" }
    ]
  },
  {
    name: "Cotrimoxazole",
    category: "Antibiotic",
    use: "Used only with clinical advice. This listing shows sample shelf status, not a recommendation to start treatment.",
    pharmacies: [
      { name: "Pharmacie Buyenzi", area: "Buyenzi", landmark: "On the main Buyenzi road, opposite the bus stop", stock: "in", price: 4500, distance: "0.9 km" },
      { name: "Pharmacie Musaga", area: "Musaga", landmark: "After the Musaga bridge, first shop on the left", stock: "in", price: 4800, distance: "3.2 km" }
    ]
  },
  {
    name: "Zinc tablets",
    category: "Child health",
    use: "Often paired with rehydration for childhood diarrhea, after a health worker advises it.",
    pharmacies: [
      { name: "Pharmacie Kanyosha", area: "Kanyosha", landmark: "Along the Kanyosha road, next to the community school", stock: "in", price: 3200, distance: "2.4 km" },
      { name: "Pharmacie Cibitoke", area: "Cibitoke", landmark: "Behind the Cibitoke taxi stand, white door with a green cross", stock: "low", price: 3500, distance: "1.1 km" }
    ]
  }
];

const HOSPITALS = [
  {
    name: "Hôpital Roi Khaled (CHUK)",
    area: "Kamenge",
    kind: "University Teaching Hospital",
    duty: "on",
    image: "images/kamenge-hospital.webp",
    hours: "24/7 Emergency & Outpatient Desk (07:30 – 17:00)",
    illnesses: ["Malaria", "Maternity", "Pediatrics", "Emergency Surgery", "Cardiology"],
    doctorsOnDuty: ["Dr. Jean-Claude Niyonzima (Pediatrics)", "Dr. Grace Hakizimana (Emergency)"],
    services: ["Malaria & Infectious Diseases", "Maternity", "Pediatrics", "Emergency Surgery", "Cardiology"],
    steps: [
      "Head north from Kamenge market.",
      "Follow signs for Roi Khaled (CHUK) and keep the university campus on your right.",
      "Enter through the outpatient gate beside the waiting shelter."
    ]
  },
  {
    name: "Hôpital Prince Régent Charles",
    area: "Rohero",
    kind: "Public hospital",
    duty: "on",
    hours: "Emergency desk open 24/7 day and night",
    illnesses: ["Malaria", "Emergency Surgery", "Cardiology"],
    doctorsOnDuty: ["Dr. Grace Hakizimana (Emergency Medicine)", "Dr. Aline Ndayishimiye (General)"],
    services: ["Emergency reception", "General consultation", "Cardiology", "Laboratory"],
    steps: [
      "From Rohero market, walk toward the public hospital avenue.",
      "Pass the post office and stay on the paved road.",
      "The main gate is the large entrance with the hospital name board."
    ]
  },
  {
    name: "Hôpital Militaire de Kamenge",
    area: "Kamenge",
    kind: "Hospital",
    duty: "on",
    hours: "Duty clinician listed for the day & night shift",
    illnesses: ["Emergency Surgery", "Malaria"],
    doctorsOnDuty: ["Dr. Patrick Nkurunziza (Trauma & Surgery)"],
    services: ["Emergency reception", "Emergency Surgery", "Inpatient wards"],
    steps: [
      "From the Kamenge roundabout, take the road that climbs toward the hospital hill.",
      "Pass the pharmacy with the green cross on your left.",
      "The hospital gate is at the top of the rise."
    ]
  },
  {
    name: "Centre de Santé de Nyakabiga",
    area: "Nyakabiga",
    kind: "Community clinic",
    duty: "on",
    hours: "Mon–Sat: 07:30 – 17:00",
    illnesses: ["Malaria", "Pediatrics"],
    doctorsOnDuty: ["Dr. Jean-Claude Niyonzima (Pediatrics)"],
    services: ["Nurse consultation", "Pediatrics", "Malaria testing", "Medicine desk"],
    steps: [
      "Start at Nyakabiga parish.",
      "Cross toward the community water point.",
      "The clinic is the single-storey building with the blue door behind the parish."
    ]
  },
  {
    name: "Centre de Santé de Kinindo",
    area: "Kinindo",
    kind: "Community clinic",
    duty: "off",
    hours: "Mon–Fri: 08:00 – 17:00 (Off duty after 17:00)",
    illnesses: ["Maternity", "Malaria"],
    doctorsOnDuty: ["Dr. Aline Ndayishimiye (General Practice)"],
    services: ["General consultation", "Maternity & Prenatal visits"],
    steps: [
      "From the Kinindo roundabout, walk toward the lake side.",
      "Pass the primary school on your left.",
      "The clinic gate is beside the school fence, marked with a white cross."
    ]
  },
  {
    name: "Centre de Santé de Musaga",
    area: "Musaga",
    kind: "Community clinic",
    duty: "on",
    hours: "Mon–Sat: 08:00 – 16:00",
    illnesses: ["Pediatrics", "Malaria"],
    doctorsOnDuty: ["Dr. Claudine Irakoze (Child Health)"],
    services: ["General consultation", "Pediatrics", "Malaria care"],
    steps: [
      "Cross the Musaga bridge heading away from the city centre.",
      "Take the first left after the bridge shops.",
      "The clinic courtyard is behind the yellow community hall."
    ]
  }
];

const DOCTORS = [
  {
    name: "Dr. Aline Ndayishimiye",
    role: "General Practice & Internal Medicine",
    place: "Centre de Santé de Kinindo",
    area: "Kinindo",
    hours: "Available Today: 08:30 – 16:30",
    phone: "+25779100201",
    image: "images/doctor-female-call.webp",
    note: "Morning and afternoon consultations, malaria diagnostics, and family medicine questions."
  },
  {
    name: "Dr. Jean-Claude Niyonzima",
    role: "Pediatrics (Child Health)",
    place: "Hôpital Roi Khaled (CHUK)",
    area: "Kamenge",
    hours: "Available Today: 09:00 – 17:00",
    phone: "+25779100202",
    image: "images/doctor-male.webp",
    note: "Specialist in child fever, dehydration, respiratory care, and vaccination guidance."
  },
  {
    name: "Dr. Grace Hakizimana",
    role: "Emergency Medicine",
    place: "Hôpital Prince Régent Charles",
    area: "Rohero",
    hours: "Available Today: 24/7 Emergency Shift",
    phone: "+25779100203",
    image: "images/doctor-female-call.webp",
    note: "Urgent triage, acute care guidance, and hospital emergency desk coordination."
  },
  {
    name: "Dr. Eric Ndikumana",
    role: "Clinical Pharmacist",
    place: "Pharmacie Rohero",
    area: "Rohero",
    hours: "Available Today: 08:00 – 19:00",
    phone: "+25779100204",
    image: "images/doctor-male.webp",