import { Col, Row, Form, Button } from "react-bootstrap";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import ReCAPTCHA from "react-google-recaptcha";
import "react-datepicker/dist/react-datepicker.css";


export default function Webtolead() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [company, setCompany] = useState('');
    const [description, setDescription] = useState('');
    const [oid, setOID] = useState('00D3F000000rHGX');
    const [retURL, setRetURL] = useState('https://level-web.herokuapp.com/');

    const handleSubmit = (e) => {
        e.preventDefault();
        const webtolead = {firstName, lastName, email, phone, company, description, oid, retURL};
        console.log('-------------------');
        fetch('https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8', {
            method : 'POST',
            headers : {"Access-Control-Allow-Origin":"*"},
            body : JSON.stringify(webtolead)
        }).then(() =>{
            console.log('-----> Success');
        }).catch((e) => {
            console.log('-----> failure' + JSON.stringify(e));
        })
    };
  
    return (
        <section className="lcConsultationFormContainer order-md-1">
            ----------------------------------------
            <h4>Request a Consultation.........</h4>
            <form className="lcConsultationForm" onSubmit={handleSubmit}>
            {/* <form className="lcConsultationForm" action="https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST">               */}
                <Row className="lcFormRow">
                <Col>
                    {/* <input type="hidden" name='captcha_settings' value='{"keyname":"reCaptch_v2_9_30_2022","fallback":"true","orgId":"00D3F000000rHGX","ts":""}' /> */}
                    <input type="hidden" name="oid" value="00D3F000000rHGX" />
                    <input type="hidden" id="retURL" name="retURL" value="https://level-web.herokuapp.com/" />                    
                    {/* <input type="hidden" name="debug" value="1" />                            
                    <input type="hidden" name="debugEmail" value="deployments@levelcapital.com" /> */}
                </Col>
                </Row>
                <Row className="lcFormRow">
                    <Col>
                        <label htmlFor="first_name">First Name</label>
                        <input value={firstName} 
                            onChange={(e) => setFirstName(e.target.value)}
                            id="first_name" maxLength="40" className="form-control" name="first_name" placeholder="First Name *" size="20" type="text" required />
                    </Col>
                    <Col>
                        <label htmlFor="last_name">Last Name</label>
                        <input value={lastName} 
                            onChange={(e) => setLastName(e.target.value)}
                            id="last_name" maxLength="80" className="form-control" name="last_name" placeholder="Last Name *" size="20" type="text" required />
                    </Col>
                </Row>
                <Row className="lcFormRow">
                    <Col>
                        <label htmlFor="email">Email</label>
                        <input value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            id="email" className="form-control" maxLength="80" name="email"  placeholder="Email Address *" size="20" type="email" required />
                    </Col>
                    <Col>
                        <label htmlFor="phone">Phone</label>
                        <input value={phone} 
                            onChange={(e) => setPhone(e.target.value)}
                            id="phone" className="form-control" maxLength="40" name="phone" placeholder="Phone Number *" size="20" type="number" required />
                    </Col>
                </Row>
                <Row className="lcFormRow">
                    <Col>
                        <label htmlFor="company">Company</label>
                        <input value={company} 
                            onChange={(e) => setCompany(e.target.value)}
                            id="company" className="form-control" maxLength="40" name="company" placeholder="Company *" size="20" type="text" required />
                    </Col>
                </Row>
                <Row className="lcFormRow">
                    <Col>
                        <span className="dateInput dateOnlyInput">
                            <input id="00N2E00000J9pb2" className="form-control" name="00N2E00000J9pb2" placeholder="Need to Close In" size="12" type="date" /></span>
                    </Col>
                    <Col>
                        <select id="00N2E00000JAJNh" className="form-select" name="00N2E00000JAJNh" title="Site State"><option value="state">State</option><option value="AL">AL</option>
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
                        <label htmlFor="description">Description</label>
                        <textarea value={description} 
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-control" placeholder="What would you like to discuss?" name="description"></textarea>
                    </Col>
                </Row>
                <Row className="lcFormRow align-items-center">
                   
                    <Col>&nbsp;</Col>
                    <Col>
                        <Button type="submit" className="lc-primaryBtn text-uppercase" variant="dark" name="submit">Submit</Button>
                    </Col>
                </Row>
            </form>
            <div id="thank-you" className="lcFormSuccessMsg d-none">
                <span>Thank you for requesting a consultation with Level Capital. We will review your information and reach out to you!</span>
            </div>
        </section>
    );
}