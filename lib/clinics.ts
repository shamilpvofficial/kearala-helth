export type Clinic = { id: number; name: string; city: string; lat: number; lng: number; specialties: string[]; fee: number };
export const clinics: Clinic[] = [
 {id:1,name:"Regional Cancer Centre",city:"Thiruvananthapuram",lat:8.517,lng:76.944,specialties:["Cancer","Cardio"],fee:250},
 {id:2,name:"General Hospital",city:"Pathanamthitta",lat:9.265,lng:76.787,specialties:["Cardio","Stroke"],fee:150},
 {id:3,name:"Govt Medical College",city:"Kottayam",lat:9.618,lng:76.526,specialties:["Cardio","Child"],fee:200},
 {id:4,name:"Govt Medical College",city:"Thrissur",lat:10.564,lng:76.229,specialties:["Cardio","Stroke","Child"],fee:200},
 {id:5,name:"Govt Medical College",city:"Kozhikode",lat:11.274,lng:75.835,specialties:["Cancer","Child"],fee:200},
 {id:6,name:"Malabar Cancer Centre",city:"Thalassery",lat:11.780,lng:75.487,specialties:["Cancer"],fee:250}
];
