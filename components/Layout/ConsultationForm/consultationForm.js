import { Col, Row, Form, Button } from "react-bootstrap";
import React, { useState, useEffect, useRef } from "react";
import { useCookies } from "react-cookie"
import Cookies from "js-cookie";
import Head from "next/head"; // LT-21092
import Script from 'next/script' // LT-21092

export default function ConsultationForm() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [validated, setValidated] = useState(false);
    const ref = useRef();
    const [myValue, setMyValue] = useState("");
    const [cookie, setCookie] = useCookies(["user"])
    const [needToCloseIn, setNeedToCloseIn] = useState("");
    //const recaptchaRef = React.createRef();
    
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

    const handleSubmit = async (event) => {
        // event.preventDefault();
        const form = event.currentTarget;
        if (form.checkValidity() === false) {           
            event.stopPropagation();   
            event.preventDefault();       
        } else {       
            let date = new Date();
            //Cookies.set("token", date, { expires: new Date(new Date().getTime() + 15 * 60 * 1000) }); //for 15 minutes
            Cookies.set("token", date, { expires: 3}); //for 3 days
            setCookie(Cookies.get('token')); 
        }       
       
    };
    React.useEffect(() => {
        renderForm();
    }, [cookie])

    const renderForm = () => {
        if (Cookies.get('token') && Cookies.get('token') != null) {
            return (
                <div id="thank-you" className="lcFormSuccessMsg">
                    <span>Thank you for requesting a consultation with Level Capital. We will review your information and reach out to you!</span>
                </div>);
        } else {
            return (
                <Form onSubmit={handleSubmit} className="lcConsultationForm" action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST">
                    <Head></Head>
                    <Script id="gtm" strategy="afterInteractive">
                        {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) */}
                        {`
                            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                            })(window,document,'script','dataLayer','GTM-MQX6MXMB');
                        `}
                        {/* End Google Tag Manager */}
                    </Script>
                    <body>
                        {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager (noscript)) */}
                        <noscript
                            dangerouslySetInnerHTML={{
                            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MQX6MXMB" height="0" width="0" style="display:none;visibility:hidden"/>`,
                            }}
                        />
                        {/* End Google Tag Manager (noscript) */}
                        <h4>Request a Consultation</h4>
                        <Row className="lcFormRow">
                            <Col>                         
                                <input type="hidden" name="oid" value="00D2E0000012vq0" />
                                <input type="hidden" id="retURL" name="retURL" value="https://levelcapital.com/" /> 
                                <input type="hidden" id="lead_source" name="lead_source" value="Website" />
                                <input type="hidden" id="lead_method" name="00N6R00000JS931" value="Web-to-Lead" />
                                {/* <input type="hidden" name="debug" value="1" />                            
                                <input type="hidden" name="debugEmail" value="deployments@levelcapital.com" />*/}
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
                                <input id="00N2E00000J9pb2"  name="00N2E00000J9pb2" value={needToCloseIn}  type="hidden" />
                                    <input  className="form-control" ref={ref}
                                    onFocus={() => (ref.current.type = "date")}
                                        onBlur={() => (ref.current.type = "text")}
                                        onChange={handleChange}  name="tobeclosed"  placeholder="Need to Close In" size="12" type="text" />
                                {/* <input id="00N2E00000J9pb2" className="form-control" onFocus={(e) => e.target.placeholder = "MM/DD/YYYY"} onBlur={(e) => e.target.placeholder = "Need to Close In"} name="00N2E00000J9pb2" placeholder="Need to Close In" size="12" type="text" /> */}
                                </span>
                            </Col>
                            <Col>
                                <select value={myValue} onChange={handleChange} id="00N2E00000JAJNh" className="form-select" name="00N2E00000JAJNh" title="Site State" >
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
                        <Row className="lcFormRow align-items-center">                  
                            <Col>&nbsp;</Col>
                            <Col>
                                <Button type="submit" className="lc-primaryBtn text-uppercase" variant="dark" name="submit">Submit</Button>
                            </Col>
                        </Row>        
                    </body>
                </Form>
            );
        }
    }

    return (
        <section className="lcConsultationFormContainer order-md-1"><>{renderForm()} </> </section>
    );
}
