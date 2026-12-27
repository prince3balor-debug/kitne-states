/**
 * Kitne States — Verified Travel Dataset (40 Members)
 * Generated from user-verified Excel workbooks & overrides.
 *
 * Future updates: Update `KITNE_STATES_DATA.members` when a new Excel sheet arrives.
 */

window.KITNE_STATES_DATA = {
  meta: {
    title: "Kitne States",
    totalOfficialStates: 28,
    totalOfficialUTs: 8,
    lastUpdated: "2026-12-27"
  },

  // Official list of 28 States + 8 Union Territories of India with map codes & types
  regions: [
    // 28 States
    { id: "AN-P", code: "AP", name: "Andhra Pradesh", type: "State", region: "South" },
    { id: "AR", code: "AR", name: "Arunachal Pradesh", type: "State", region: "Northeast" },
    { id: "AS", code: "AS", name: "Assam", type: "State", region: "Northeast" },
    { id: "BR", code: "BR", name: "Bihar", type: "State", region: "East" },
    { id: "CG", code: "CG", name: "Chhattisgarh", type: "State", region: "Central" },
    { id: "GA", code: "GA", name: "Goa", type: "State", region: "West" },
    { id: "GJ", code: "GJ", name: "Gujarat", type: "State", region: "West" },
    { id: "HR", code: "HR", name: "Haryana", type: "State", region: "North" },
    { id: "HP", code: "HP", name: "Himachal Pradesh", type: "State", region: "North" },
    { id: "JH", code: "JH", name: "Jharkhand", type: "State", region: "East" },
    { id: "KA", code: "KA", name: "Karnataka", type: "State", region: "South" },
    { id: "KL", code: "KL", name: "Kerala", type: "State", region: "South" },
    { id: "MP", code: "MP", name: "Madhya Pradesh", type: "State", region: "Central" },
    { id: "MH", code: "MH", name: "Maharashtra", type: "State", region: "West" },
    { id: "MN", code: "MN", name: "Manipur", type: "State", region: "Northeast" },
    { id: "ML", code: "ML", name: "Meghalaya", type: "State", region: "Northeast" },
    { id: "MZ", code: "MZ", name: "Mizoram", type: "State", region: "Northeast" },
    { id: "NL", code: "NL", name: "Nagaland", type: "State", region: "Northeast" },
    { id: "OD", code: "OD", name: "Odisha", type: "State", region: "East" },
    { id: "PB", code: "PB", name: "Punjab", type: "State", region: "North" },
    { id: "RJ", code: "RJ", name: "Rajasthan", type: "State", region: "North" },
    { id: "SK", code: "SK", name: "Sikkim", type: "State", region: "Northeast" },
    { id: "TN", code: "TN", name: "Tamil Nadu", type: "State", region: "South" },
    { id: "TS", code: "TS", name: "Telangana", type: "State", region: "South" },
    { id: "TR", code: "TR", name: "Tripura", type: "State", region: "Northeast" },
    { id: "UP", code: "UP", name: "Uttar Pradesh", type: "State", region: "North" },
    { id: "UK", code: "UK", name: "Uttarakhand", type: "State", region: "North" },
    { id: "WB", code: "WB", name: "West Bengal", type: "State", region: "East" },
    // 8 Union Territories
    { id: "AN", code: "AN", name: "Andaman & Nicobar Islands", type: "UT", region: "Islands", small: true },
    { id: "CH", code: "CH", name: "Chandigarh", type: "UT", region: "North", small: true },
    { id: "DN", code: "DN", name: "Dadra & Nagar Haveli and Daman & Diu", type: "UT", region: "West", small: true },
    { id: "DL", code: "DL", name: "Delhi", type: "UT", region: "North", small: true },
    { id: "JK", code: "JK", name: "Jammu & Kashmir", type: "UT", region: "North" },
    { id: "LA", code: "LA", name: "Ladakh", type: "UT", region: "North" },
    { id: "LD", code: "LD", name: "Lakshadweep", type: "UT", region: "Islands", small: true },
    { id: "PY", code: "PY", name: "Puducherry", type: "UT", region: "South", small: true }
  ],

  members: [
    {
      id: "jyoti",
      name: "Jyoti",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Karnataka", "Rajasthan", "Gujarat", "Uttarakhand", "Goa"],
      uts: ["Puducherry", "Chandigarh", "Jammu & Kashmir", "Dadra & Nagar Haveli and Daman & Diu", "Delhi"],
      countries: ["India"]
    },
    {
      id: "laxmi",
      name: "Laxmi",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Rajasthan", "Uttarakhand", "Uttar Pradesh", "Haryana", "Punjab", "Himachal Pradesh"],
      uts: ["Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "nitesh",
      name: "Nitesh",
      gender: "Male",
      circle: "Office",
      occupation: "Government",
      age: "30-35",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Andhra Pradesh", "Rajasthan", "Maharashtra"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["India"]
    },
    {
      id: "sudhakar",
      name: "Sudhakar",
      gender: "Male",
      circle: "Office",
      occupation: "Government",
      age: "30-35",
      states: ["Maharashtra", "Goa", "Telangana", "Uttar Pradesh", "Bihar", "Haryana", "Himachal Pradesh", "Punjab", "Uttarakhand", "West Bengal", "Assam"],
      uts: ["Ladakh", "Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "sourabh-sharma",
      name: "Sourabh Sharma",
      gender: "Male",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Rajasthan", "Haryana", "Punjab", "Himachal Pradesh", "Meghalaya", "Assam", "Uttarakhand", "Telangana"],
      uts: ["Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "deepali",
      name: "Deepali",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Rajasthan", "Uttarakhand", "Goa"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["India"]
    },
    {
      id: "meenakshi",
      name: "Meenakshi",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "30-35",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Rajasthan"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["India"]
    },
    {
      id: "raj-ratan",
      name: "Raj Ratan",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Uttar Pradesh", "Madhya Pradesh", "Bihar"],
      uts: ["Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "anshul",
      name: "Anshul",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "25-30",
      states: ["Rajasthan", "Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Bihar", "West Bengal", "Assam", "Gujarat", "Maharashtra", "Odisha", "Telangana", "Karnataka", "Tamil Nadu", "Goa", "Sikkim", "Uttarakhand"],
      uts: ["Chandigarh", "Jammu & Kashmir", "Ladakh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "reet",
      name: "Reet",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Himachal Pradesh", "Uttarakhand", "Uttar Pradesh", "Punjab", "Haryana", "Rajasthan", "Gujarat", "Maharashtra", "Karnataka", "Kerala", "West Bengal", "Assam", "Meghalaya", "Sikkim"],
      uts: ["Chandigarh", "Delhi", "Andaman & Nicobar Islands"],
      countries: ["Nepal", "Denmark", "Norway", "Sri Lanka", "India"]
    },
    {
      id: "vanessa",
      name: "Vanessa",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Himachal Pradesh", "Uttarakhand", "Punjab", "Haryana", "Rajasthan", "Maharashtra", "Odisha", "Uttar Pradesh"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["United Kingdom", "United States", "Netherlands", "France", "United Arab Emirates", "Singapore", "Malaysia", "Thailand", "Canada", "Japan", "India"]
    },
    {
      id: "naman",
      name: "Naman",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "20-25",
      states: ["Himachal Pradesh", "Punjab", "Haryana", "Uttarakhand", "Uttar Pradesh", "Maharashtra", "Karnataka", "Kerala"],
      uts: ["Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "piyush",
      name: "Piyush",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Himachal Pradesh", "Punjab", "Uttarakhand", "Haryana", "Rajasthan"],
      uts: ["Chandigarh", "Delhi"],
      countries: ["United Arab Emirates", "India"]
    },
    {
      id: "jigmet",
      name: "Jigmet",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "25-30",
      states: ["Rajasthan", "Madhya Pradesh", "Haryana", "Himachal Pradesh", "Uttar Pradesh", "Punjab"],
      uts: ["Ladakh", "Jammu & Kashmir", "Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "charu",
      name: "Charu",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Government",
      age: "25-30",
      states: ["Andhra Pradesh", "Nagaland", "Himachal Pradesh", "Kerala", "Uttar Pradesh", "Meghalaya", "Haryana"],
      uts: ["Delhi"],
      countries: ["India"]
    },
    {
      id: "akshunna",
      name: "Akshunna",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "20-25",
      states: ["Himachal Pradesh", "Haryana", "Punjab", "Maharashtra", "Telangana", "Odisha", "Uttar Pradesh", "Andhra Pradesh", "Uttarakhand"],
      uts: ["Jammu & Kashmir", "Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "parneeti",
      name: "Parneeti",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Andhra Pradesh", "Karnataka", "Maharashtra", "Manipur", "Assam", "Himachal Pradesh", "Haryana", "Punjab", "Uttar Pradesh"],
      uts: [],
      countries: ["Italy", "United Arab Emirates", "Saudi Arabia", "Azerbaijan", "Switzerland", "Thailand", "India"]
    },
    {
      id: "simran",
      name: "Simran",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "20-25",
      states: ["Maharashtra", "Goa", "Karnataka", "Madhya Pradesh", "Tamil Nadu", "Punjab", "Haryana", "Uttar Pradesh", "Uttarakhand", "Himachal Pradesh", "Rajasthan", "Bihar", "West Bengal", "Assam", "Meghalaya", "Kerala", "Gujarat"],
      uts: ["Puducherry", "Chandigarh", "Delhi", "Dadra & Nagar Haveli and Daman & Diu", "Jammu & Kashmir"],
      countries: ["India", "United Kingdom"]
    },
    {
      id: "varun",
      name: "Varun",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Uttar Pradesh", "Haryana", "Punjab", "Tamil Nadu", "Maharashtra", "Uttarakhand", "Rajasthan", "Karnataka", "Kerala", "Himachal Pradesh"],
      uts: ["Chandigarh", "Delhi", "Puducherry"],
      countries: ["India"]
    },
    {
      id: "prashant",
      name: "Prashant",
      gender: "Male",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Uttar Pradesh", "Haryana", "Punjab", "Himachal Pradesh", "Goa", "Rajasthan", "Uttarakhand", "Assam", "Meghalaya"],
      uts: ["Chandigarh", "Delhi"],
      countries: ["India", "Nepal"]
    },
    {
      id: "ayush",
      name: "Ayush",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "25-30",
      states: ["Punjab", "Haryana", "Himachal Pradesh", "Uttar Pradesh", "Uttarakhand", "Madhya Pradesh", "Rajasthan", "Maharashtra", "Karnataka", "West Bengal"],
      uts: ["Chandigarh", "Delhi", "Jammu & Kashmir"],
      countries: ["India", "United States", "Canada", "Switzerland", "Hungary", "Germany", "France", "Austria", "Poland"]
    },
    {
      id: "arlita",
      name: "Arlita",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Punjab", "Haryana", "Himachal Pradesh", "Rajasthan", "West Bengal", "Karnataka", "Uttar Pradesh", "Tamil Nadu", "Tripura", "Assam", "Meghalaya", "Uttarakhand", "Telangana"],
      uts: ["Chandigarh", "Puducherry", "Delhi"],
      countries: ["India"]
    },
    {
      id: "shagun",
      name: "Shagun",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Punjab", "Haryana", "Himachal Pradesh", "Uttar Pradesh", "Uttarakhand", "Maharashtra", "Gujarat", "Rajasthan", "Goa", "Telangana", "West Bengal", "Karnataka", "Andhra Pradesh"],
      uts: ["Delhi", "Chandigarh"],
      countries: ["Nepal", "Switzerland", "India"]
    },
    {
      id: "pranshu-chaturvedi",
      name: "Pranshu Chaturvedi",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "35-40",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Rajasthan", "Madhya Pradesh", "Uttarakhand", "Maharashtra", "Goa", "Kerala", "Andhra Pradesh", "Telangana", "Karnataka", "Gujarat"],
      uts: ["Chandigarh", "Jammu & Kashmir", "Lakshadweep", "Delhi"],
      countries: ["United Kingdom", "United States", "Sri Lanka", "Indonesia", "India"]
    },
    {
      id: "vikas",
      name: "Vikas",
      gender: "Male",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Uttar Pradesh", "Kerala", "Goa"],
      uts: ["Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "pinki",
      name: "Pinki",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "30-35",
      states: ["Uttar Pradesh", "Haryana", "Punjab", "Himachal Pradesh", "Bihar", "Uttarakhand", "Madhya Pradesh", "Rajasthan", "Maharashtra", "Gujarat", "Tamil Nadu", "Andhra Pradesh", "West Bengal", "Jharkhand", "Odisha", "Karnataka"],
      uts: ["Delhi", "Chandigarh", "Andaman & Nicobar Islands", "Jammu & Kashmir"],
      countries: ["India"]
    },
    {
      id: "gaurav",
      name: "Gaurav",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "35-40",
      states: ["Kerala", "Gujarat", "Tamil Nadu", "Haryana", "Punjab", "Himachal Pradesh", "Karnataka", "Goa", "Odisha", "Uttar Pradesh", "Uttarakhand", "Rajasthan", "Madhya Pradesh", "Jharkhand", "Maharashtra", "Telangana", "Assam", "Meghalaya"],
      uts: ["Chandigarh", "Delhi", "Andaman & Nicobar Islands", "Jammu & Kashmir", "Ladakh", "Dadra & Nagar Haveli and Daman & Diu"],
      countries: ["Nepal", "United Arab Emirates", "India"]
    },
    {
      id: "jaya",
      name: "Jaya",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Rajasthan", "Haryana", "Punjab", "Himachal Pradesh", "Goa", "Telangana", "Madhya Pradesh", "Uttarakhand", "Assam", "Meghalaya"],
      uts: ["Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "sabi",
      name: "Sabi",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "25-30",
      states: ["Bihar", "Haryana", "Punjab", "Himachal Pradesh", "Uttarakhand", "Madhya Pradesh", "Rajasthan", "Uttar Pradesh", "Tamil Nadu", "Karnataka"],
      uts: ["Jammu & Kashmir", "Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "raman",
      name: "Raman",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Punjab", "Himachal Pradesh", "Maharashtra", "Karnataka", "Telangana", "Rajasthan", "Uttar Pradesh", "Uttarakhand", "Haryana", "Goa", "Gujarat"],
      uts: ["Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "nishant",
      name: "Nishant",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Uttar Pradesh", "Punjab", "Haryana", "Himachal Pradesh", "Maharashtra", "Karnataka", "Kerala", "Tamil Nadu", "Madhya Pradesh", "Goa", "Rajasthan", "Uttarakhand"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["India"]
    },
    {
      id: "gunveen",
      name: "Gunveen",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "20-25",
      states: ["Punjab", "Haryana", "Himachal Pradesh", "Madhya Pradesh", "Karnataka", "Rajasthan", "Uttarakhand"],
      uts: ["Jammu & Kashmir", "Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "avina",
      name: "Avina",
      gender: "Female",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Rajasthan", "Gujarat", "Uttarakhand", "Uttar Pradesh", "Maharashtra"],
      uts: ["Jammu & Kashmir", "Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "khushi",
      name: "Khushi",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Uttar Pradesh", "Madhya Pradesh", "Uttarakhand", "Punjab", "Haryana"],
      uts: ["Delhi", "Chandigarh"],
      countries: ["India"]
    },
    {
      id: "shubhangi",
      name: "Shubhangi",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "35-40",
      states: ["Uttar Pradesh", "Jharkhand", "Assam", "West Bengal", "Gujarat", "Meghalaya", "Bihar", "Madhya Pradesh", "Rajasthan", "Himachal Pradesh", "Haryana", "Punjab", "Uttarakhand", "Telangana", "Andhra Pradesh", "Karnataka", "Maharashtra", "Tamil Nadu", "Goa", "Arunachal Pradesh", "Chhattisgarh"],
      uts: [],
      countries: ["India"]
    },
    {
      id: "chang",
      name: "Chang",
      gender: "Female",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "20-25",
      states: ["Manipur", "Assam", "Nagaland", "Haryana", "Sikkim", "Punjab"],
      uts: ["Chandigarh", "Delhi"],
      countries: ["India"]
    },
    {
      id: "harsimar",
      name: "Harsimar",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Karnataka", "Gujarat", "Goa", "Tamil Nadu", "Uttarakhand", "Telangana", "Uttar Pradesh", "Maharashtra"],
      uts: ["Chandigarh", "Delhi", "Jammu & Kashmir", "Puducherry"],
      countries: ["India"]
    },
    {
      id: "shashank",
      name: "Shashank",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Karnataka", "Andhra Pradesh", "Goa", "Tamil Nadu", "Uttarakhand", "Telangana", "Uttar Pradesh", "Maharashtra", "Gujarat", "Kerala", "Madhya Pradesh", "Odisha", "Rajasthan"],
      uts: ["Chandigarh", "Delhi", "Andaman & Nicobar Islands"],
      countries: ["India", "Indonesia"]
    },
    {
      id: "arpan",
      name: "Arpan",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Non-Government",
      age: "25-30",
      states: ["Haryana", "Punjab", "Himachal Pradesh", "Karnataka", "West Bengal", "Goa", "Tamil Nadu", "Uttarakhand", "Rajasthan", "Uttar Pradesh", "Maharashtra", "Sikkim", "Kerala"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["India", "Nepal", "Kazakhstan", "Vietnam", "Thailand", "France"]
    },
    {
      id: "nishant-sharma",
      name: "Nishant Sharma",
      gender: "Male",
      circle: "Outside Office",
      occupation: "Government",
      age: "35-40",
      ageNote: "35",
      states: ["Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Meghalaya", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal"],
      uts: ["Andaman & Nicobar Islands", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu", "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry"],
      countries: ["India", "United States", "Turkey", "France"]
    },
    {
      id: "pushpendra",
      name: "Pushpendra",
      gender: "Male",
      circle: "Office",
      occupation: "Government",
      age: "25-30",
      states: ["Uttar Pradesh", "Haryana", "Punjab", "Himachal Pradesh", "Rajasthan", "West Bengal"],
      uts: ["Delhi", "Chandigarh", "Jammu & Kashmir"],
      countries: ["India"]
    }
  ]
};
