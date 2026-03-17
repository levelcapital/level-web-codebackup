// Add and Edit the below code by Ashwani for LT-22735
const oid = '';
const baseURL = '';
if(window.location.href.includes("stage")){
    oid = process.env.UAT_ORG_ID;
    baseURL= process.env.STAGE_URL
}else{
    oid = process.env.PROD_ORG_ID;
    baseURL = process.env.PRODUCTION_URL;
}
//UAT 00D3F000000rHGX PROD 00D2E0000012vq0  -- UAT and prod id's for reference
//thank you urls or all pages
// const retURLwade = 'https://levelcapital.com/wade#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLwade = baseURL+'wade#thankyou'; // Updated the line by Ashwani for LT-22735

// const retURLadair = 'https://levelcapital.com/adair#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLadair = baseURL+'adair#thankyou'; // Updated the line by Ashwani for LT-22735

// const retURLcivic = 'https://levelcapital.com/civic#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLcivic = baseURL+'civic#thankyou'; // Updated the line by Ashwani for LT-22735

// const retURLhoFG = 'https://levelcapital.com/homeownersfg#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLhoFG = baseURL+'homeownersfg#thankyou'; // Updated the line by Ashwani for LT-22735

// const retURLhomepoint = 'https://levelcapital.com/homepoint#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLhomepoint = baseURL+'homepoint#thankyou'; // Updated the line by Ashwani for LT-22735

// const retURLmovementmortg = 'https://levelcapital.com/movementmortgage#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLmovementmortg = baseURL+'movementmortgage#thankyou'; // Updated the line by Ashwani for LT-22735

// const retURLsummitRefr = 'https://levelcapital.com/summit-referral#thankyou'; // Comment the line by Ashwani for LT-22735
const retURLsummitRefr = baseURL+'summit-referral#thankyou'; // Updated the line by Ashwani for LT-22735

export {oid, retURLwade, retURLadair, retURLcivic, retURLhoFG, retURLhomepoint, retURLmovementmortg, retURLsummitRefr};