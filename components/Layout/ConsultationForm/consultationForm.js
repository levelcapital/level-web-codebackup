import { Col, Row, Form, Button } from "react-bootstrap";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import ReCAPTCHA from "react-google-recaptcha";
import "react-datepicker/dist/react-datepicker.css";


export default function ConsultationForm() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [validated, setValidated] = useState(false);
    const [myValue, setMyValue] = useState("");    
    //const recaptchaRef = React.createRef();

    const handleChange = event => {
        // console.log(event.target.value);
        setMyValue(event.target.value);
    };
    // const handleSubmit = (event) => {
    //     event.preventDefault();
    //     // Execute the reCAPTCHA when the form is submitted
    //     recaptchaRef.current.execute();
    //   };

    const verifyCallback = (recaptchaToken) => {
        // Here you will get the final recaptchaToken!!!  
        document.getElementById('recaptcha_filled').value = "1";

    }

    const onReCAPTCHAChange = (captchaCode) => {
        // If the reCAPTCHA code is null or undefined indicating that
        // the reCAPTCHA was expired then return early
        if (!captchaCode) {
            return;
        }
        // Else reCAPTCHA was executed successfully so proceed with the 
        // alert
        alert(`Hey, test`);
        // Reset the reCAPTCHA so that it can be executed again if user 
        // submits another email.
        recaptchaRef.current.reset();
    }


    const handleSubmit = async (event) => {
       // event.preventDefault();

        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.stopPropagation();
            event.preventDefault();
        } else {
          //  event.stopPropagation();         
           // recaptchaRef.current.execute();
         //   document.getElementsByTagName("form").submit();

            // // Get data from the form.
            // const data = {
            //     firstName: event.target.firstName.value,
            //     lastName: event.target.lastName.value,
            //     email: event.target.email.value,
            //     phone: event.target.phone.value,
            //     company: event.target.company.value,
            //     //closeIn: event.target.closeIn.value,
            //     state: event.target.state.value,
            //     oid: event.target.oid.value,
            //     recordType: event.target.recordType.value
            // }

            // // Send the data to the server in JSON format.
            // const JSONdata = JSON.stringify(data)

            // // API endpoint where we send form data.
            // const endpoint = 'https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8'

            // // Form the request for sending data to the server.
            // const options = {
            //     // The method is POST because we are sending data.
            //     method: 'POST',
            //     // Tell the server we're sending JSON.
            //     headers: {
            //     'Content-Type': 'application/json',
            //     },
            //     // Body of the request is the JSON data we created above.
            //     body: JSONdata,
            // }

            // // Send the form data to our forms API on Vercel and get a response.
            // const response = await fetch(endpoint, options)

            // // Get the response data from server as JSON.
            // // If server returns the name submitted, that means the form works.
            // const result = await response.json()
            // alert(`Is this your full name: ${result.data}`)


        }

        setValidated(true);
    };

    return (
        <section className="lcConsultationFormContainer order-md-1">
            <h4>Request a Consultation</h4>
            {/* <Form method="POST" action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" noValidate validated={validated} className="lcConsultationForm">
                <input type="hidden" id="oid" name="oid" value="00D3F000000rHGX" />
                <input type="hidden" id="recordType" name="recordType" value="0122E000001AshU" />
                <Row className="lcFormRow">
                    <Form.Group as={Col} controlId="firstName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control type="text" placeholder="First Name *" required />
                        <Form.Control.Feedback type="invalid">
                            Please provide your first name
                        </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group as={Col} controlId="lastName">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control type="text" placeholder="Last Name *" required />
                        <Form.Control.Feedback type="invalid">
                            Please provide your last name
                        </Form.Control.Feedback>
                    </Form.Group>
                </Row>

                <Row className="lcFormRow">
                    <Form.Group as={Col} controlId="email">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control type="email" placeholder="Email Address *" required />
                        <Form.Control.Feedback type="invalid">
                            Please provide valid email.
                        </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group as={Col} controlId="phone">
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control type="number" placeholder="Phone Number *" required />
                        <Form.Control.Feedback type="invalid">
                            Please provide phone number.
                        </Form.Control.Feedback>
                    </Form.Group>
                </Row>

                <Row className="lcFormRow">
                    <Form.Group controlId="company">
                        <Form.Label>Company</Form.Label>
                        <Form.Control placeholder="Company *" required />
                        <Form.Control.Feedback type="invalid">
                            Please provide company.
                        </Form.Control.Feedback>
                    </Form.Group>
                </Row>

                <Row className="lcFormRow">
                    <Form.Group as={Col} controlId="closeIn">
                        <Form.Label>Need to Close In</Form.Label>
                        <DatePicker
                            selected={startDate}
                            onChange={(date) => setStartDate(date)}
                            minDate={new Date()}
                            maxDate={(date) => setEndDate(date)}
                            showDisabledMonthNavigation
                            placeholderText="Need to Close In"
                            className="form-control"
                            calendarClassName="lcDatePicker"
                        />

                    </Form.Group>

                    <Form.Group as={Col} controlId="state">
                        <Form.Label>State</Form.Label>
                        <Form.Select defaultValue="State">
                            <option>State</option>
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
                        </Form.Select>
                    </Form.Group>
                </Row>

                <Row className="lcFormRow">
                    <Form.Group controlId="subject">
                        <Form.Label>What would you like to discuss?</Form.Label>
                        <Form.Control type="text" placeholder="What would you like to discuss?" />
                    </Form.Group>
                </Row>

                <Row className="lcFormRow align-items-center">
                    <Form.Group as={Col} controlId="gCaptcha">
                        <span>Google Captcha</span>
                    </Form.Group>
                    <Form.Group as={Col} controlId="submitBtn">
                        <Button className="lc-primaryBtn text-uppercase" variant="dark" type="submit">
                            SUBMIT
                        </Button>
                    </Form.Group>
                </Row>
            </Form> */}
             <Form noValidate validated={validated} onSubmit={handleSubmit} className="lcConsultationForm" action="https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST">              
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
                        <input id="email" className="form-control" maxLength="80" name="email"  placeholder="Email Address *" size="20" type="email" required />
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
                            <input id="00N2E00000J9pb2" className="form-control" onFocus={(e) => e.target.placeholder = "MM/DD/YYYY"} onBlur={(e) => e.target.placeholder = "Need to Close In"} name="00N2E00000J9pb2" placeholder="Need to Close In" size="12" type="text" />
                        </span>
                    </Col>
                    <Col>
                        <select value={myValue} onChange={handleChange} id="00N2E00000JAJNh" className="form-select" name="00N2E00000JAJNh" title="Site State" required>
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
                    {/* <Col>
                        <input type="hidden" id="recaptcha_filled" name="recaptcha_filled" value="1"></input>
                        <ReCAPTCHA size="normal" sitekey="6Ld59MwbAAAAAJO9dDM3qMHV9167oLmQKVhkBH54" onChange={onReCAPTCHAChange} verifyCallback={verifyCallback} />
                    </Col> */}
                    <Col>&nbsp;</Col>
                    <Col>
                        <Button type="submit" className="lc-primaryBtn text-uppercase" variant="dark" name="submit">Submit</Button>
                    </Col>
                </Row>
            </Form>
          <div id="thank-you" className="lcFormSuccessMsg d-none">
                <span>Thank you for requesting a consultation with Level Capital. We will review your information and reach out to you!</span>
            </div>


        </section>
    );
}