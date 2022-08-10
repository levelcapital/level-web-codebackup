import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"
import styles from "../styles/YourTeam.module.scss";
import { Col, Row, Container, ListGroup, Card, Modal, Button, Figure } from "react-bootstrap";
import { useState } from 'react';
import classNames from "classnames";
import bannerImg from "./../public/assets/images/your-team-banner.png"
import keith from './../public/assets/images/team/KeithTibbles.jpg';
import envelope from './../public/assets/images/envelope.png';
import newWindow from './../public/assets/images/newWindow.png';

function MoreInfoModal(props) {
    return (
        <Modal
            {...props}
            size="xl"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className="lcCustomModal"
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Keath Tibbles <span className="designation">Partner</span>
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Figure className={classNames("lcProfileInfo", "d-flex", "flex-wrap", "justify-content-center", "flex-lg-nowrap")}>
                    <Figure.Image
                        width={300}
                        height={300}
                        alt="Keath Tibbles"                          
                        src='./assets/images/team/KeithTibbles.jpg'
                    />
                    <Figure.Caption>
                        <p>Keith has over 30 years of experience in mortgage and construction lending, serving the industry as a Director of Pacifica Bank, President of the Washington Mortgage Lenders Association, and as an Advisory Board Member for Fannie Mae. He has also served on several task forces for the Mortgage Bankers Association nationally.</p>
                        <p>Keith is a lifelong resident of Washington State, where he attended the University of Washington and majored in Business Administration and Finance. Away from work, he spends his time with family and friends as an avid golfer, hiker and fly fisherman.</p>
                        <p><strong>Email:</strong> <Link href="mailto:keith@levelcapital.com"><a className="lcHyperlink">keith@levelcapital.com</a></Link></p>
                    </Figure.Caption>
                </Figure>
            </Modal.Body>
            <Modal.Footer>
                <Button className="lc-primaryBtn text-uppercase" variant="dark" onClick={props.onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}

export default function YourTeam() {
    const [modalShow, setModalShow] = useState(false);
    return (
        <>
            <Head>
                <title>Your Team</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />
            </Head>
            <main className="main">
                <section className={styles.lcHeaderBannerSection}>
                    <Image src={bannerImg} alt="Level Capital" />
                </section>
                <Container fluid className="px-0">
                    <section className="primaryBg lcSectionSpacer">
                        <Container>
                            <Row>
                                <Col xs={12} md={7} className="pe-md-5 pb-5 pb-md-0">
                                    <div className="pe-md-5">
                                        <h2>MEET THE LEVEL CAPITAL TEAM</h2>
                                        <p className={styles.lcShortInfo}>Level capital was founded in 2011 by Keith Tibbles, Ernie Gehre, and Brady Yeager. As partners, Tibbles, Gehre, and Yeager have founded several nationally and regionally recognized companies:</p>
                                        <ListGroup variant="flush" className="lcListItems">
                                            <ListGroup.Item>Cobalt Mortgage in 2002 – a premier national mortgage banker</ListGroup.Item>
                                            <ListGroup.Item>CardTapp Inc. in 2012 – a leading mobile technology company</ListGroup.Item>
                                            <ListGroup.Item>Azure Northwest in 2014 – an award-winning regional builder/developer</ListGroup.Item>
                                        </ListGroup>
                                    </div>
                                </Col>
                                <Col xs={12} md={5} className={classNames("d-flex", "align-items-center", "ps-md-5", styles.borderLeft1x)}>
                                    <p className={classNames(styles.lcMediumFont, "ps-md-5")}>
                                        The Level Capital management team includes experienced professionals with a deep background in the financial services and real estate industries.
                                    </p>
                                </Col>
                            </Row>
                        </Container>
                    </section>
                    <section className="secondaryBg lcSectionSpacer">
                        <Container>
                            <Row>
                                <Col md={12}>
                                    <div className={styles.lcTeamFilter}>
                                        <ul>
                                            <li className={styles.active}>All</li>
                                            <li>Executive</li>
                                            <li>Sales</li>
                                        </ul>
                                    </div>
                                </Col>
                                <Row xs={1} md={5} className="g-3">
                                    <Col>
                                        <Card className="lcProfileCard">
                                            <Card.Img variant="top" as={Image} src={keith} />
                                            <Card.Body>
                                                <Card.Title>Keath Tibbles</Card.Title>
                                                <Card.Text>Partner</Card.Text>
                                                <Card.ImgOverlay>
                                                    <Image onClick={() => setModalShow(true)} src={newWindow} className="iconPrimaryBg" alt="Popup Icon" width={50} height={50} />
                                                    <Card.Link href="mailto:keith@levelcapital.com"> <Image src={envelope} alt="Email Icon" className="iconPrimaryBg" width={50} height={50} /> </Card.Link>
                                                </Card.ImgOverlay>
                                            </Card.Body>
                                        </Card>
                                        <MoreInfoModal
                                            show={modalShow}
                                            onHide={() => setModalShow(false)}
                                        />
                                    </Col>
                                </Row>
                            </Row>
                        </Container>
                    </section>
                </Container>
            </main>
        </>
    )
}
YourTeam.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}