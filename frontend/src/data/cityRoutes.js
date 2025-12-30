// City routes data - all destination cities for each origin city
// Based on the comprehensive list from the images

const allDestinations = [
  'Adirampattinam', 'Aduthurai', 'Alanganallur', 'Alangayam', 'Alangudi', 'Aliyar',
  'Ambasamudram', 'Ambur', 'Ammapettai', 'Andipatti', 'Arakkonam', 'Arani',
  'Aranthangi', 'Aravakurichi', 'Arcot', 'Arsikere', 'Aruppukkottai', 'Athani',
  'Attur', 'Avalurpettai', 'Avinashi', 'Ayyampettai', 'Badami', 'Bagalkot',
  'Banavara', 'Bangalore', 'Bangalore Airport', 'Bantwal', 'Bargur', 'Basavakalyan',
  'Batlagundu', 'Belgaum', 'Bellary', 'Belur', 'Bhadravathi', 'Bhavani',
  'Bhuvanagiri', 'Bidar', 'Bodi', 'Challakere', 'Chamarajanagar', 'Channagiri',
  'Chengalpet', 'Chengam', 'Chennai', 'Chennai Airport', 'Chetpet', 'Cheyyar',
  'Chidambaram', 'Chikkaballapur', 'Chikmagalur', 'Chinna Salem', 'Chinnalapatti',
  'Chinnamanur', 'Chitoor', 'Cochin', 'Coimbatore', 'Coonoor', 'Courtallam',
  'Cuddalore', 'Cumbum', 'Dharmapuri', 'Dindigul', 'Erode', 'Ernakulam',
  'Gudalur', 'Guntur', 'Gulbarga', 'Hagaribommanahalli', 'Hangal', 'Harpanahalli',
  'Harur', 'Hassan', 'Haveri', 'Hogenakkal', 'Hosadurga', 'Hosur',
  'Hubli', 'Huliyar', 'Humnabad', 'Hunsur', 'Hyderabad', 'Jamkhandi',
  'Jayamkondam', 'Jolarpettai', 'Kadappa', 'Kadayanallur', 'Kalahasti', 'Kalavai',
  'Kallakurichi', 'Kalpakkam', 'Kalugumalai', 'Kamuthi', 'Kanchipuram', 'Kangayam',
  'Kaniyambadi', 'Kannur', 'Kanyakumari', 'Karaikal', 'Karaikudi', 'Karkala',
  'Karur', 'Karwar', 'Katpadi', 'Kattumannarkovil', 'Kaveripakkam', 'Kaveripattinam',
  'Kayalpattinam', 'Kayathar', 'Keelakarai', 'Kil Pennathur', 'Kodaikanal',
  'Kodiyakarai', 'Kodumudi', 'Kolar', 'Kollam', 'Kollegal', 'Komarapalayam',
  'Koodankulam', 'Koothanallur', 'Koppal', 'Kotagiri', 'Kottampatty', 'Kovilpatti',
  'Krishnagiri', 'Kudachi', 'Kudligi', 'Kulasekharapatnam', 'Kumbakonam', 'Kumily',
  'Kurnool', 'Madurai', 'Mahabalipuram', 'Mettur', 'Mohanur', 'Muddebihal',
  'Mudhol', 'Mudigere', 'Munnar', 'Murdeshwar', 'Musiri', 'Muthupet',
  'Mysore', 'Nagapattinam', 'Nagercoil', 'Naidupeta', 'Namakkal', 'Nanguneri',
  'Nannilam', 'Natham', 'Natrampalli', 'Needamangalam', 'Nellikkuppam', 'Nellore',
  'Neyveli', 'Nilakottai', 'Oddanchatram', 'Odugathur', 'Omalur', 'Ongole',
  'Ooty', 'Palacode', 'Palakad', 'Palamaner', 'Palani', 'Palladam',
  'Pallikonda', 'Pamba', 'Panruti', 'Papanasam', 'Paramakudi', 'Paramathi Velur',
  'Parangipettai', 'Paranur', 'Pattukottai', 'Penagaram', 'Pennadam', 'Perambalur',
  'Peravurani', 'Periyakulam', 'Pernambut', 'Perundurai', 'Pichavaram', 'Pillayarpatti',
  'Pochampalli', 'Pollachi', 'Polur', 'Pondicherry', 'Ponnamaravathi', 'Poompuhar',
  'Pudukkottai', 'Puliyangudi', 'Puttaparthi', 'Puttur', 'Raichur', 'Rajapalayam',
  'Rameswaram', 'Salem', 'Sankarankovil', 'Sivakasi', 'Sricity', 'Sriharikota',
  'Sriperumbudhur', 'Srirangam', 'Srivilliputhur', 'Sullerpetai', 'Swamimalai',
  'T.Kallupatti', 'Tada', 'Thalaivasal', 'Thanjavur', 'Tharangambadi', 'Thekadi',
  'Thellar', 'Theni', 'Thenkasi', 'Thirthahalli', 'Thiruchendur', 'Thirukadaiyur',
  'Thirukovillur', 'Thirumangalam', 'Thirumayam', 'Thirunageswaram', 'Thiruppanandal',
  'Thiruthuraipoondi', 'Thiruvadanai', 'Thiruvaiyaru', 'Thiruvallur', 'Thiruvannamalai',
  'Thiruvarur', 'Thiruvidaimaruthur', 'Thondi', 'Thoothukkudi', 'Thottiyam', 'Thrissur',
  'Thuckalay', 'Thuraiyur', 'Thuvarankuruchi', 'Timiri', 'Tindivanam', 'Tiruchengode',
  'Tirumala', 'Tirupati', 'Tirunelveli', 'Tirupattur', 'Tiruppathur', 'Tiruppur',
  'Tiruttani', 'Tittakudi', 'Toludur', 'Trichur', 'Trichy', 'Trivandrum',
  'Tuticorin', 'Udumalapettai', 'Ulundurpettai', 'Usilampatti', 'Uthangarai', 'Uthiramerur',
  'Vadalur', 'Vellore', 'Vijayawada', 'Viluppuram', 'Walajapet', 'Yercaud'
];

// All origin cities
const originCities = [
  'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri',
  'Dindigul', 'Kanchipuram', 'Kanyakumari', 'Karur', 'Krishnagiri', 'Madurai',
  'Nagapattinam', 'Namakkal', 'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Salem',
  'Sivaganga', 'Thanjavur', 'Theni', 'Nilgiris', 'Ooty', 'Thiruvallur',
  'Thiruvarur', 'Thoothukkudi', 'Trichy', 'Tirunelveli', 'Tiruppur', 'Tiruvannamalai',
  'Vellore', 'Viluppuram', 'Virudhunagar', 'Bangalore', 'Tirupati', 'Pondicherry',
  'Ranipet', 'Tenkasi', 'Tirupathur', 'Erode', 'Kallakurichi'
];

// Generate routes for each city - each city can go to all other destinations
// For now, we'll use all destinations for each city
export const getCityRoutes = (cityName) => {
  // Filter out the current city from destinations and remove duplicates
  const uniqueDestinations = [...new Set(allDestinations)].filter(dest => 
    dest.toLowerCase() !== cityName.toLowerCase()
  );
  
  return uniqueDestinations.map(dest => ({
    from: cityName,
    to: dest,
    routeText: `${cityName.toLowerCase()} to ${dest} Drop Taxi`
  }));
};

// Get popular destinations for a city (first 20 destinations)
export const getPopularDestinations = (cityName) => {
  const routes = getCityRoutes(cityName);
  return routes.slice(0, 20).map(route => route.to);
};

// Get all origin cities
export const getAllOriginCities = () => originCities;

// Check if a city exists
export const isValidCity = (cityName) => {
  // Handle URL-friendly format (with hyphens)
  const normalizedInput = cityName.toLowerCase().replace(/-/g, ' ');
  return originCities.some(city => {
    const normalizedCity = city.toLowerCase();
    return normalizedCity === normalizedInput || normalizedCity === cityName.toLowerCase();
  });
};

// Convert URL slug to city name
export const slugToCityName = (slug) => {
  const normalizedSlug = slug.toLowerCase().replace(/-/g, ' ');
  const city = originCities.find(c => 
    c.toLowerCase() === normalizedSlug
  );
  return city || slug;
};

// Get city info
export const getCityInfo = (cityName) => {
  // Handle URL-friendly format (with hyphens)
  const normalizedInput = cityName.toLowerCase().replace(/-/g, ' ');
  const city = originCities.find(c => {
    const normalizedCity = c.toLowerCase();
    return normalizedCity === normalizedInput || normalizedCity === cityName.toLowerCase();
  });
  return city ? {
    name: city,
    routes: getCityRoutes(city),
    popularDestinations: getPopularDestinations(city)
  } : null;
};

