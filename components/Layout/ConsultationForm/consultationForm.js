import { Col, Row, Form, Button } from "react-bootstrap";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ConsultationForm() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    return (
        <section className="lcConsultationFormContainer order-md-1">
            <h4>Request a Consultation</h4>
            <Form className="lcConsultationForm">
                <Row className="mb-4">
                    <Form.Group as={Col} controlId="firstName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control placeholder="First Name *" required />
                    </Form.Group>
                    <Form.Group as={Col} controlId="lastName">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control placeholder="Last Name *" required />
                    </Form.Group>
                </Row>

                <Row className="mb-4">
                    <Form.Group as={Col} controlId="formGridEmail">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control type="email" placeholder="Email Address *" required />
                    </Form.Group>
                    <Form.Group as={Col} controlId="formGridPassword">
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control type="number" placeholder="Phone Number *" required />
                    </Form.Group>
                </Row>

                <Row className="mb-4">
                    <Form.Group controlId="company">
                        <Form.Label>Company</Form.Label>
                        <Form.Control placeholder="Company *" required />
                    </Form.Group>
                </Row>

                <Row className="mb-4">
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
                            <option>...</option>
                        </Form.Select>
                    </Form.Group>
                </Row>

                <Row className="mb-4">
                    <Form.Group controlId="subject">
                        <Form.Label>What would you like to discuss?</Form.Label>
                        <Form.Control placeholder="What would you like to discuss?" />
                    </Form.Group>
                </Row>

                <Row className="mb-4 align-items-center">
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