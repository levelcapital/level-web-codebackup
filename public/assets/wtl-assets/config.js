// This function is used to get the configuration changes like org id and domain url or subdmian url Added by Ashwani for LT-22735
function getEnvironmentConfig(){
    const domain = window.location;
    let settings = {NODE_MODULE_DOMAIN_PREFIX:"stage"};

    if(domain.href.includes(settings.NODE_MODULE_DOMAIN_PREFIX)){
        settings = {
            NODE_MODULE_DOMIAN_URL: "https://level-web-stage.herokuapp.com/",
            NODE_MODULE_ORGID: "00DVD000004IdS1",
            NODE_MODULE_FORM_ACTION: "https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8",
        }
    }else{
        settings = {
            NODE_MODULE_DOMIAN_URL: "https://levelcapital.com/",
            NODE_MODULE_ORGID: "00D2E0000012vq0",
            NODE_MODULE_FORM_ACTION: "https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8"
        }
    }
    settings.NODE_MODULE_RETURN_URL = getReturnURL(domain, settings.NODE_MODULE_DOMIAN_URL);
    settings.NODE_MODULE_THANKYOU_MSG = getReturnURL(domain, settings.NODE_MODULE_DOMIAN_URL)+"#thankyou";
    settings.NODE_MODULE_RECORT_TYPE = "0122E000001AshU";
    settings.NODE_MODULE_LEAD_SOURCE = getLeadData(domain)[getSubdomain(domain)].LEAD_SOURCE;
    settings.NODE_MODULE_LEAD_METHOD = ["00N6R00000JS931", "Web-to-Lead"];
    settings.NODE_MODULE_REFERRAL_COMPANY = getLeadData(domain)[getSubdomain(domain)].REFERRAL_COMPANY;
    settings.NODE_MODULE_REFERRAL_CONTACT1_TYPE = getLeadData(domain)[getSubdomain(domain)].REFERRAL_CONTACT1_TYPE;
    settings.NODE_MODULE_REFERRAL_ORG_NMLS =  getLeadData(domain)[getSubdomain(domain)].REFERRAL_ORG_NMLS;
    settings.NODE_MODULE_REFERRAL_CONTACT2_TYPE = getLeadData(domain)[getSubdomain(domain)].REFERRAL_CONTACT2_TYPE;
    return settings;
}

function getSubdomain(domain){
    return domain.pathname.split('/').filter(Boolean)[0];
}
// Get the subdomain name by Ashwani for LT-22735
function getReturnURL(domain, baseURL){
    return baseURL+''+getSubdomain(domain);
}

function getLeadData(domain){
    debugger;
    let subDomain = getSubdomain(domain);
    let leadData = {};
    
    if(subDomain == "adair"){
        console.log('--subDomain--'+subDomain);
        debugger;
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Adair Financial Services",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Realtor"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Adair Homes"]
            }
        }
    }else if(subDomain == "civic"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Civic Financial Services",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Civic Financial Services"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "1099109"]
            }
        }
    }else if(subDomain == "homeownersfg"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Homeowners Financial Group",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Homeowners Financial Group"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "93718"]
            }
        }
    }else if(subDomain == "homepoint"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Homepoint",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Broker"],
                "REFERRAL_CONTACT2_TYPE": ["00N6R00000JS8RB", ""]
            }
        }
    }else if(subDomain == "movementmortgage"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Movement Mortgage",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Movement Mortgage"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "39179"]
            }
        }
    }else if(subDomain == "summit-referral"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Summit Funding",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Summit Funding"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "3199"]
            }
        }
    }
    return leadData;
}

export const env = getEnvironmentConfig();

