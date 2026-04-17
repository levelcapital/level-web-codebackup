import { Col, Row, Form, Button } from "react-bootstrap";
import React, { useState, useEffect, useRef } from "react";
import { useCookies } from "react-cookie"
import Cookies from "js-cookie";
import ReCAPTCHA from 'react-google-recaptcha';  // Added by Ashwani for LT-22659

export default function ConsultationForm() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [validated, setValidated] = useState(false);
    const ref = useRef();
    const [myValue, setMyValue] = useState("");
    const [cookie, setCookie] = useCookies(["user"])
    const [needToCloseIn, setNeedToCloseIn] = useState("");
       
    // Added the below code by Ashwani for LT-22659
    const [isVerified, setIsVerified] = useState(false);
    const [error, setError] = useState("");

    // Comment the Below Code by Ashwani for LT-22735
    // Added the below code by Ashwani for LT-22693
    // const ORG_SELECTION = {
    //     stage: process.env.STAGE_URL,
    //     prod: process.env.PRODUCTION_URL
    // };
    // const [endPointURL, setEndPointURL] = useState(() => {
    //     return window.location.href.includes("stage")?ORG_SELECTION.stage:ORG_SELECTION.prod;
    // });

    // Added the Below Code by Ashwani for LT-22735
    let tempOrgId = ''; 
    let tempRetURL = '';
    let tempWebtoLeadFormURL = '';
    if(window.location.href.includes(process.env.NEXT_PUBLIC__ORG_NAME)){
        tempOrgId = process.env.NEXT_PUBLIC_UAT_ORG_ID;
        tempRetURL = process.env.NEXT_PUBLIC_STAGE_URL;
        tempWebtoLeadFormURL = process.env.NEXT_PUBLIC_WEB_TO_LEAD_UAT_FORM_URL;
    }else{
        tempOrgId = process.env.NEXT_PUBLIC_PROD_ORG_ID;
        tempRetURL = process.env.NEXT_PUBLIC_PRODUCTION_URL;
        tempWebtoLeadFormURL = process.env.NEXT_PUBLIC_WEB_TO_LEAD_PROD_FORM_URL;
    }

    const [formConfig, setFormConfig] = useState({ 
        orgId: tempOrgId,
        retURL: tempRetURL,
        leadMethodID: process.env.NEXT_PUBLIC_WEB_TO_LEAD_METHOD_ID,
        leadMethodName: process.env.NEXT_PUBLIC_WEB_TO_LEAD_METHOD_NAME,
        leadSourceName: process.env.NEXT_PUBLIC_LEAD_SOURCE_NAME,
        webtoleadFormURL: tempWebtoLeadFormURL,
        leadPotentialFundingDate: process.env.NEXT_PUBLIC_LEAD_POTENTIAL_FUNDING_DATE,
        leadSiteStateName: process.env.NEXT_PUBLIC_LEAD_SITE_STATE_NAME,
        recaptchaSiteKey: process.env.NEXT_PUBLIC__RECAPTCHA_SITE_KEY, 
        requestConsulThankYouMsg: process.env.NEXT_PUBLIC_REQUEST_CONSULATION_THANKYOU_MSG
    });

    const handleChange = event => {         
        if(event.target.name==='tobeclosed'){
            let dateArray=event.target.value.split('-');            
            if(dateArray.length===3){
                let yyyy=dateArray[0];
                let mm=dateArray[1];
                let dd=dateArray[2];; 
                let formatedDate=mm+'/'+dd+'/'+yyyy;
                console.log('formatedDate '+formatedDate);
                setNeedToCloseIn(formatedDate); 
            }
        }else{      
            setMyValue(event.target.value);
        }
    };

    // Added the below function by Ashwani for LT-22659
    const handleCaptchaChange = (value) => {
        // value is null if the captcha expires or is unchecked
        setIsVerified(!!value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault(); // Added by Ashwani for LT-22659
        const form = event.currentTarget;
        if (form.checkValidity() === false) {           
            event.stopPropagation();   
            //event.preventDefault(); // Comment by Ashwani for LT-22659  
        } else {
            // Added the below code by Ashwani for LT-22659
            if (!isVerified) {
                setError("Please complete the reCAPTCHA verification.");
                return;
            }else{
                let date = new Date();
                // UnComment the below line by Ashwani for LT-22693
                Cookies.set("token", date, { expires: new Date(new Date().getTime() + 15 * 60 * 1000) }); //for 15 minutes
                
                // Comment the below line by Ashwani for LT-22693
                //Cookies.set("token", date, { expires: 3}); //for 3 days
                setCookie(Cookies.get('token')); 
                form.submit(); // Added the below line by Ashwani for LT-22659
            }  
        }       
    };
    React.useEffect(() => {
        renderForm();
    }, [cookie])

    const renderForm = () => {
        if (Cookies.get('token') && Cookies.get('token') != null) {
            return (
                <div id="thank-you" className="lcFormSuccessMsg">
                    {/* Comment the below line by Ashwani for LT-22735 */}
                    {/* <span>Thank you for requesting a consultation with Level Capital. We will review your information and reach out to you!</span> */}
                    {/* Updated the below line by Ashwani for LT-22735 */}
                    <span>{formConfig.requestConsulThankYouMsg}</span>
                </div>);
        } else {
            return (
                // Comment the below line by Ashwani for LT-22735
                // <Form onSubmit={handleSubmit} className="lcConsultationForm" action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST">
                
                // Updated the below line by Ashwani for LT-22735
                <Form onSubmit={handleSubmit} className="lcConsultationForm" action={formConfig.webtoleadFormURL} method="POST">   
                    <h4>Request a Consultation</h4>
                    <Row className="lcFormRow">
                        <Col>                         
                            {/* Comment the below code by Ashwani for LT-22735 */}
                            {/* <input type="hidden" name="oid" value="00D2E0000012vq0" /> */}

                            {/* Update the below line by Ashwani for LT-22735 */}
                            <input type="hidden" name="oid" value={formConfig.orgId} />
                            {/* Comment the below code by Ashwani for LT-22693 */}
                            {/* <input type="hidden" id="retURL" name="retURL" value="https://levelcapital.com/" /> */}

                            {/* Set the value as endPointURL variable dynamically because value should be vary based upon the Org by Ashwani for LT-22693  */}
                            {/* Comment the below line by Ashwani for LT-22735 */}
                            {/* <input type="hidden" id="retURL" name="retURL" value={endPointURL} /> */}
                            {/* Update the below line by Ashwani for LT-22735 */}
                            <input type="hidden" id="retURL" name="retURL" value={formConfig.retURL} />
                            
                            {/* Comment the below line by Ashwani for LT-22735 */}
                            {/* <input type="hidden" id="lead_source" name="lead_source" value="Website" /> */}
                            {/* Update the below line by Ashwani for LT-22735 */}
                            <input type="hidden" id="lead_source" name="lead_source" value={formConfig.leadSourceName} />

                            {/* Comment the below line by Ashwani for LT-22735 */}
                            {/* <input type="hidden" id="lead_method" name="00N6R00000JS931" value="Web-to-Lead" /> */}
                             {/* Update the below line by Ashwani for LT-22735 */}

                            {/* Comment the below line by Ashwani for LT-22828 */}
                            {/* <input type="hidden" id="lead_method" name={formConfig.WEB_TO_LEAD_METHOD_ID} value={formConfig.WEB_TO_LEAD_METHOD_NAME} /> */}
                            <input type="hidden" id="lead_method" name={formConfig.leadMethodID} value={formConfig.leadMethodName} />
                        </Col>
                    </Row>
                    <Row className="lcFormRow">
                        <Col>
                            <label htmlFor="first_name">First Name</label>
                            <input id="first_name" maxLength="40" className="form-control" name="first_name" placeholder="First Name *" size="20" type="text" required />
                        </Col>
                        <Col>
                            <label htmlFor="last_name">Last Name</label>
                            <input id="last_name" maxLength="80" className="form-control" name="last_name" placeholder="Last Name *" size="20" type="text" required />
                        </Col>
                    </Row>
                    <Row className="lcFormRow">
                        <Col>
                            <label htmlFor="email">Email</label>
                            <input id="email" className="form-control" maxLength="80" name="email" placeholder="Email Address *" size="20" type="email" required />
                        </Col>
                        <Col>
                            <label htmlFor="phone">Phone</label>
                            <input id="phone" className="form-control" maxLength="40" name="phone" placeholder="Phone Number *" size="20" type="number" required />
                        </Col>
                    </Row>
                    <Row className="lcFormRow">
                        <Col>
                            <label htmlFor="company">Company</label>
                            <input id="company" className="form-control" maxLength="40" name="company" placeholder="Company *" size="20" type="text" required />
                        </Col>
                    </Row>
                    <Row className="lcFormRow">
                        <Col>
                            <span className="dateInput dateOnlyInput">
                            {/* Comment the below code by Ashwani for LT-22735     */}
                            {/* <input id="00N2E00000J9pb2"  name="00N2E00000J9pb2" value={needToCloseIn}  type="hidden" />
                                <input  className="form-control" ref={ref}
                                onFocus={() => (ref.current.type = "date")}
                                    onBlur={() => (ref.current.type = "text")}
                                    onChange={handleChange}  name="tobeclosed"  placeholder="Need to Close In" size="12" type="text" /> */}
                            {/* Updated the below code by Ashwani for LT-22735     */}
                            <input id={formConfig.leadPotentialFundingDate}  name={formConfig.leadPotentialFundingDate} value={needToCloseIn}  type="hidden" />
                                <input  className="form-control" ref={ref}
                                onFocus={() => (ref.current.type = "date")}
                                    onBlur={() => (ref.current.type = "text")}
                                    onChange={handleChange}  name="tobeclosed"  placeholder="Need to Close In" size="12" type="text" />        
                            {/* <input id="00N2E00000J9pb2" className="form-control" onFocus={(e) => e.target.placeholder = "MM/DD/YYYY"} onBlur={(e) => e.target.placeholder = "Need to Close In"} name="00N2E00000J9pb2" placeholder="Need to Close In" size="12" type="text" /> */}
                            </span>
                        </Col>
                        <Col>
                            {/* Comment the below line by Ashwani for LT-22735     */}
                            {/* <select value={myValue} onChange={handleChange} id="00N2E00000JAJNh" className="form-select" name="00N2E00000JAJNh" title="Site State" > */}
                            {/* Updated the below line by Ashwani for LT-22735 */}
                            <select value={myValue} onChange={handleChange} id={formConfig.leadSiteStateName} className="form-select" name={formConfig.leadSiteStateName} title="Site State" >    
                                <option disabled={true} value="">State</option>
                                <option value="AL">AL</option>
                                <option value="AK">AK</option>
                                <option value="AZ">AZ</option>
                                <option value="AR">AR</option>
                                <option value="CA">CA</option>
                                <option value="CO">CO</option>
                                <option value="CT">CT</option>
                                <option value="DE">DE</option>
                                <option value="DC">DC</option>
                                <option value="FL">FL</option>
                                <option value="GA">GA</option>
                                <option value="HI">HI</option>
                                <option value="ID">ID</option>
                                <option value="IL">IL</option>
                                <option value="IN">IN</option>
                                <option value="IA">IA</option>
                                <option value="KS">KS</option>
                                <option value="KY">KY</option>
                                <option value="LA">LA</option>
                                <option value="ME">ME</option>
                                <option value="MD">MD</option>
                                <option value="MA">MA</option>
                                <option value="MI">MI</option>
                                <option value="MN">MN</option>
                                <option value="MS">MS</option>
                                <option value="MO">MO</option>
                                <option value="MT">MT</option>
                                <option value="NE">NE</option>
                                <option value="NV">NV</option>
                                <option value="NH">NH</option>
                                <option value="NJ">NJ</option>
                                <option value="NM">NM</option>
                                <option value="NY">NY</option>
                                <option value="NC">NC</option>
                                <option value="ND">ND</option>
                                <option value="OH">OH</option>
                                <option value="OK">OK</option>
                                <option value="OR">OR</option>
                                <option value="PA">PA</option>
                                <option value="RI">RI</option>
                                <option value="SC">SC</option>
                                <option value="SD">SD</option>
                                <option value="TN">TN</option>
                                <option value="TX">TX</option>
                                <option value="UT">UT</option>
                                <option value="VT">VT</option>
                                <option value="VA">VA</option>
                                <option value="WA">WA</option>
                                <option value="WV">WV</option>
                                <option value="WI">WI</option>
                                <option value="WY">WY</option>
                            </select>
                        </Col>
                    </Row>
                    <Row className="lcFormRow">
                        <Col>
                            <label htmlFor="description">Description</label><textarea className="form-control" placeholder="What would you like to discuss?" name="description"></textarea>
                        </Col>
                    </Row>
                    {/* Added the below code by Ashwani for LT-22659 */}
                    <Row className="lcFormRow">
                        <Col>
                            {/* reCAPTCHA Widget */}
                            {/* Comment the below line by Ashwani for LT-22735 */}
                            {/* <ReCAPTCHA
                            sitekey="6Ld59MwbAAAAAJO9dDM3qMHV9167oLmQKVhkBH54"
                            onChange={handleCaptchaChange} /> */}

                            {/* Updated the below line by Ashwani for LT-22735 */}
                            
                            <ReCAPTCHA
                            sitekey={formConfig.recaptchaSiteKey}
                            onChange={handleCaptchaChange} />
                               
                            {/* Error Message Display */}
                            {error && <p style={{color:'red'}}>{error}</p>}
                        </Col>
                    </Row>
                    <Row className="lcFormRow align-items-center">                  
                        <Col>&nbsp;</Col>
                        <Col>
                            {/* remove the name="submit" attribute by Ashwani for LT-22659 ticket because if we are using the name="submit" we will not able to submit the form manually using the form.submit() method. */}
                            <Button type="submit" className="lc-primaryBtn text-uppercase" variant="dark">Submit</Button>
                        </Col>
                    </Row>        
                </Form>
            );
        }
    }

    return (
        <section className="lcConsultationFormContainer order-md-1"><>{renderForm()} </> </section>
    );
}
