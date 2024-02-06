import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"
import classNames from "classnames";
import { Col, Row, Container, Button, ListGroup } from "react-bootstrap";
import styles from "../styles/AboutUs.module.scss"; 


export default function AboutUs() {
    return (
        <>
            <Head>
                <title>About Us</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />
            </Head>
            <main className="main aboutUsPage">               
                <Container fluid className="px-0">
                    <section className="secondaryBg lcSectionSpacer">
                        <Container className={styles.whiteSmokeBg}>
                            <Row className="justify-content-md-center align-items-lg-center">
                                <Col xs={12} lg={12} className="pe-md-5 pb-5 pb-md-0">
                                <div className="pe-md-5">
                                        <h2 className={styles.lc_pageSubTitle}>Welcome to LEVEL™ – Revolutionizing Residential Construction Financing!</h2>
                                        <p className={styles.lcShortInfo}>At LEVEL, we go beyond lending – we support a comprehensive ecosystem focused on the residential construction industry.</p>
                                        <ListGroup variant="flush" className={classNames("lcListItems", "lcUlList")}>
                                            <ListGroup.Item><strong>Financing Expertise</strong>: Trust in the expertise of Level Capital LLC, our dedicated financing arm that provides business-purpose loans for residential builders.</ListGroup.Item>
                                            <ListGroup.Item><strong>Internal Efficiency</strong>: Our proprietary Loan Origination and Management System HERO gives us full control over a Loan from its point of inception, all the way to payoff.</ListGroup.Item>
                                            <ListGroup.Item><strong>User-Friendly Builder Platforms</strong>: Simplify the loan application process with our online application LOLA, and easily manage your budgets and draws with our builder portal ELEVATE.</ListGroup.Item>
                                            <ListGroup.Item><strong>Broker Support</strong>: Our ELEVATE Partner portal can be used to refer borrowers, manage leads, and receive updates on referral progress.</ListGroup.Item>
                                            <ListGroup.Item><strong>Cutting-Edge Risk Analysis</strong>: Stay ahead of the game with advanced risk analysis tools like LEVEL’s Market IQ, the AI-enhanced Vertical BAT (Budget Assessment Tool), and the RPM (Risk Performance Monitor) for early risk detection.</ListGroup.Item>
                                            <ListGroup.Item><strong>Comprehensive Support</strong>: Collaborate closely with us throughout every stage of your build projects, ensuring comprehensive support and success.</ListGroup.Item>
                                        </ListGroup>
                                        <p className={styles.lcShortInfo}>LEVEL’s family of companies also includes LCRE Holdings I, LLC, our loss mitigation and REO asset holding and management company.</p>
                                    </div>

                                  
                                </Col>
                              
                            </Row>
                           
                        </Container>
                    </section>
                </Container>
            </main>
        </>
    )
}
AboutUs.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}