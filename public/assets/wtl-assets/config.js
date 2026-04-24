// This function is used to get the configuration changes like org id and domain url or subdmian url Added by Ashwani for LT-22735
function getEnvironmentConfig(){
    const domain = window.location;
    let settings = {NODE_MODULE_DOMAIN_PREFIX:"stage"};

    if(domain.href.includes(settings.NODE_MODULE_DOMAIN_PREFIX)){
        settings = {
            NODE_MODULE_DOMIAN_URL: "https://level-web-stage.herokuapp.com",
            NODE_MODULE_ORGID: "00DVD000004IdS1",
            NODE_MODULE_FORM_ACTION: "https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8",
        }
    }else{
        settings = {
            NODE_MODULE_DOMIAN_URL: "https://www.levelcapital.com",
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

    settings.NODE_MODULE_LEAD_REFERRAL_CONTACT1_FIRST_NAME = "00N6R00000JJohT";
    settings.NODE_MODULE_LEAD_REFERRAL_CONTACT1_LAST_NAME = "00N6R00000JJohU";
    settings.NODE_MODULE_LEAD_REFERRAL_CONTACT1_EMAIL = "00N2E00000HFO2n";
    settings.NODE_MODULE_LEAD_REFERRAL_CONTACT1_PHONE = "00N2E00000HFO2i";
    settings.NODE_MODULE_LEAD_SITE_STATE = "00N2E00000JAJNh";
    settings.NODE_MODULE_LEAD_PROJECT_DESCRIPTION = "00N6R00000J8Abf";
    settings.NODE_MODULE_LEAD_REFERRAL_CONTACT1_NMLS = getReferralContact1NMLS(domain);
    settings.NODE_MODULE_LEVEL_CAPITAL_THANKYOU_MSG = "A Level Capital LLC team member will be in touch in the next 48 hours.";
    settings.NODE_MODULE_COMMUNICATION_CONSENT_MSG = "By clicking Submit, you are authorizing Level Capital LLC to deliver or cause to be delivered to you (including through agents and authorized third-parties) telemarketing promotions for products or services in addition to those about which you are making a referral for, but that may be of interest to you, using an automatic telephone dialing system or an artificial or prerecorded voice and text messages to the phone numbers you provided above. Accepting this consent is not required to obtain any good or service.";
    settings.NODE_MODULE_HEADER_MSG = getLeadData(domain)[getSubdomain(domain)].HEADER_MSG;
    settings.NODE_MODULE_HEADER_SUB_MSG = getHeaderSubMessage(domain);
    settings.NODE_MODULE_HEADER_SUB_MSG1 = getSubdomain(domain) == "homepoint" || "movementmortgage"?"If your market isn't active yet, sign up to be notified as soon as Level Capital LLC is doing business in your state.":"";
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
    let subDomain = getSubdomain(domain);
    let leadData = {};
    
    if(subDomain == "adair"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Adair Financial Services",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Realtor"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Adair Homes"],
                "HEADER_MSG": "Thanks to a partnership with Level Capital, Adair Homes can offer a construction financing referral for our investor homeowners. Complete the form below to submit a referral to Level Capital."
            }
        }
    }else if(subDomain == "civic"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Civic Financial Services",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Civic Financial Services"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "1099109"],
                "HEADER_MSG": "Thanks to a partnership with Level Capital, Civic Financial Services can offer a construction financing referral. Complete the form below to submit a referral to Level Capital."
            }
        }
    }else if(subDomain == "homeownersfg"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Homeowners Financial Group",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Homeowners Financial Group"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "93718"],
                "HEADER_MSG": "Thanks to a partnership with Level Capital, Homeowners Financial Group can offer a construction financing referral. Complete the form below to submit a referral to Level Capital."
            }
        }
    }else if(subDomain == "homepoint"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Homepoint",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Broker"],
                "REFERRAL_CONTACT2_TYPE": ["00N6R00000JS8RB", ""],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", ""],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", ""],
                "HEADER_MSG": "Homepoint New Build is a great opportunity for you to expand your market presence and achieve sustained business growth. Thanks to a partnership with Level Capital LLC, Homepoint is able to position approved and active wholesale partners as the go-to broker for residential home builders' construction financing needs."
            }
        }
    }else if(subDomain == "movementmortgage"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Movement Mortgage",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Movement Mortgage"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "39179"],
                "HEADER_MSG": "Thanks to a partnership with Level Capital LLC, Movement Mortgage is positioned to address all of your construction financing needs."
            }
        }
    }else if(subDomain == "summit-referral"){
        leadData = {
            [subDomain]: {
                "LEAD_SOURCE": "Summit Funding",
                "REFERRAL_CONTACT1_TYPE": ["00N6R00000JS8R7", "Retail Loan Officer"],
                "REFERRAL_COMPANY": ["00N6R00000J8BB6", "Summit Funding"],
                "REFERRAL_ORG_NMLS": ["00N6R00000JGGo2", "3199"],
                "HEADER_MSG": "Thanks to a partnership with Level Capital, Summit Funding can offer a construction financing referral. Complete the form below to submit a referral to Level Capital."
            }
        }
    }
    return leadData;
}

function getReferralContact1NMLS(domain){
    return (getSubdomain(domain) == "homeownersfg" || "homepoint" || "movementmortgage" || "summit-referral"?"00N6R00000JS8R6":"");
}

function getHeaderSubMessage(domain){
    let subDomainName = getSubdomain(domain);
    if(subDomainName == "homepoint"){
        subDomainName = "Complete the form below to submit a residential home builder referral in your market. Level Capital LLC is currently accepting home builder construction financing loan applications in WA, OR, ID, UT, CO, AZ, TX, FL, and CA — with more on the way.";
    }else if(subDomainName == "movementmortgage"){
        subDomainName = "Complete the form below to submit a residential home builder referral in your market. Level Capital LLC is currently accepting home builder construction financing loan applications in WA, OR, ID, UT, CO, AZ, TX, FL, SC, NC and CA — with more on the way.";
    }
    return subDomainName;
}

export const env = getEnvironmentConfig();

