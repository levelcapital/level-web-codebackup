import Image from 'next/image'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Container, Nav} from "react-bootstrap";
import classNames from "classnames";
import styles from './header.module.scss';
import {useState} from 'react';

export default function Header({ children }) {   
    const [show, setShow] = useState(false);
    const showDropdown = (e) => {
        setShow(!show);
    }
    const hideDropdown = e => {
        setShow(false);
    }
    return (
        <header className={classNames(styles.lcMainHeader, "sticky-top")}>
            <Container className={classNames(styles.maxWidth100, "position-relative")}>
                <Navbar collapseOnSelect expand="lg" variant="dark" className={classNames(styles.maxWidth100, "lcNav", "container")}>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Brand href="/"><Image src="/assets/images/level-logo-icon.png" alt="Level Capital" width={65} height={65} /></Navbar.Brand>
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                        <Nav.Link href="/our-loans">Our Loans</Nav.Link>
                            {/* <NavDropdown title="Our Loans" role="menuitem" className="lc-dropDownMenu"
                             show={show} onMouseEnter={showDropdown} onMouseLeave={hideDropdown}>
                                <NavDropdown.Item href="/our-loans#vertical-construction-loan">Vertical Construction Loan</NavDropdown.Item>
                                <NavDropdown.Divider /><NavDropdown.Item href="/our-loans#lot-acquisition-loan">Lot Acquisition Loan</NavDropdown.Item>
                                <NavDropdown.Divider /><NavDropdown.Item href="/our-loans#bridge-to-construction-loan">Bridge To Construction Loan</NavDropdown.Item>
                                <NavDropdown.Divider /><NavDropdown.Item href="/our-loans#multi-family-vertical-construction-loan">Multi-Family Vertical Construction Loan</NavDropdown.Item>
                            </NavDropdown> */}
                            <Nav.Link href="/your-team">Your Team</Nav.Link>
                            <Nav.Link href="https://levelcapital.force.com/elevate/s/getstarted" target="_blank">Builder Application</Nav.Link>
                            <Nav.Link href="https://levelcapital.force.com/elevate/s/ws-get-started" target="_blank">Broker Login</Nav.Link>
                            <Nav.Link href="https://levelcapital.force.com/elevate/s/login/" target="_blank">Elevate Portal</Nav.Link>
                            <Nav.Link href="/contact">Contact</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Navbar>
                <section className={styles.lcPartnerLogoSection}>
                    <Image src="/assets/images/nahb-logo.png" alt="Level Capital" width={98} height={68} />
                </section>
            </Container>
        </header>
    )
}