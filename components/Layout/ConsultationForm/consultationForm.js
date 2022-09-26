import { Col, Row, Form, Button } from "react-bootstrap";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ConsultationForm() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [validated, setValidated] = useState(false);

    const handleSubmit = (event) => {
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        }

        setValidated(true);
    };

    return (
        <section className="lcConsultationFormContainer order-md-1">
            <h4>Request a Consultation</h4>
            <Form noValidate validated={validated} onSubmit={handleSubmit} className="lcConsultationForm">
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
                    <Form.Group as={Col} controlId="formGridEmail">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control type="email" placeholder="Email Address *" required />
                        <Form.Control.Feedback type="invalid">
                            Please provide valid email.
                        </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group as={Col} controlId="formGridPassword">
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

                    <Form.Group as={Col} controlId="formGridState">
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
            </Form>
        </section>
    );
}