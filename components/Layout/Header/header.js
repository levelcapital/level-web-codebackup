import Image from 'next/image'
import Navbar from 'react-bootstrap/Navbar'
import { Container, Nav } from "react-bootstrap";
import styles from './header.module.scss'

export default function Header({ children }) {
    return (
        <header>
            <Navbar collapseOnSelect expand="lg" variant="dark" fixed="top" className="lcNav">
                <Container>
                    <Navbar.Brand href="/"><Image src="/assets/images/level-logo-icon.png" alt="Level Capital" width={53} height={53} /></Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="/our-loans">Our Loans</Nav.Link>
                            <Nav.Link href="/your-team">Your Team</Nav.Link>
                            <Nav.Link href="https://levelcapital.force.com/elevate/s/getstarted" target="_blank">Builder Application</Nav.Link>
                            <Nav.Link href="https://levelcapital.force.com/elevate/s/ws-get-started" target="_blank">Broker Login</Nav.Link>
                            <Nav.Link href="https://levelcapital.force.com/elevate/s/login/" target="_blank">Elevate Portal</Nav.Link>
                            <Nav.Link href="/contact">Contact</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                    <section>
                        <Image src="/assets/images/nahb-logo.png" alt="Level Capital" width={98} height={68} />
                    </section>
                </Container>
            </Navbar>
        </header>
    )
}