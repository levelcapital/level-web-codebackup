import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Layout/Header/header";
import Footer from "../components/Layout/Footer/footer";
import styles from "../styles/YourTeam.module.scss";
import {
  Col,
  Row,
  Container,
  ListGroup,
  Card,
  Modal,
  Button,
  Figure,
} from "react-bootstrap";
import { useEffect, useState } from "react";
import classNames from "classnames";
import bannerImg from "./../public/assets/images/your-team-banner.png";
import teamsData from "../data/team.json";
import Script from "next/script"; // LT-21092

function MoreInfoModal(props) {
  const { data } = props || {};
  const {
    name,
    designation,
    photo,
    description,
    email,
    emailMask,
    emailName,
    emailDomain,
    phone,
    cell,
  } = data || {};

  const reset = (e, val) => {
    setTimeout(() => {
      e.target.href = val;
    }, 0);
  };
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
          {name} <span className="designation">{designation}</span>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className={classNames("lcProfileInfo")}>
          <div className="profileImg">
            <Image
              src={`/assets/images/team/${photo}`}
              width={300}
              height={300}
              alt="Level Capital"
            />
          </div>
          <div>
            {description.map((item, i) => (
              <p key={i.toString()}>{item}</p>
            ))}

            {/* <a className="lcHyperlink" href={`mailto:${email}`}>{email}</a>  */}
            {/* <a className="lcHyperlink" href={`mailto:${emailMask}`} onClick={(e) => { e.target.href = e.target.href.replace(/AT/,'@').replace(/DOT/,'.')}}>{email}</a> */}
            {email && (
              <p>
                <strong>Email:&nbsp;</strong>{" "}
                <a
                  className="lcHyperlink"
                  href={`mailto:${emailMask}`}
                  onClick={(e) => {
                    e.target.href = e.target.href
                      .replace(/AT/, "@")
                      .replace(/DOT/, ".");
                    reset(e, `mailto:${emailMask}`);
                  }}
                >
                  {emailName}
                  <span className="lc_emailSymbol"></span>
                  {emailDomain}
                </a>
              </p>
            )}

            {phone && (
              <p>
                <strong>Direct: </strong>
                {phone}
              </p>
            )}
            {cell && (
              <p>
                <strong>Cell: </strong>
                {cell}
              </p>
            )}
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button
          className="lc-primaryBtn text-uppercase"
          variant="dark"
          onClick={props.onHide}
        >
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
function TeamCard(props) {
  const [modalShow, setModalShow] = useState(false);
  const { info } = props || {};
  const { name, designation, photo } = info || {};
  return (
    <>
      <div onClick={() => setModalShow(true)} className="lcProfileCard card">
        <section className="cardImg">
          <Image
            src={`/assets/images/team/${photo}`}
            width={300}
            height={300}
            alt="Level Capital Team"
          />
        </section>
        <section className="card-body">
          <div className="card-title h5">{name}</div>
          <div className="card-text">{designation}</div>
        </section>
      </div>
      <MoreInfoModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        data={info}
      />
    </>
  );
}
export default function YourTeam() {
  // console.log(teamsData);
  const [teamList, setTeamList] = useState([]);
  const { team } = teamsData;
  const [tabName, setTabName] = useState("all");

  // Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
  const [currentUrl, setCurrentUrl] = useState("");
  useEffect(() => {
    const data = team.filter((item) =>
      tabName === "all" ? item : item.category === tabName,
    );
    setTeamList([...data]);
    // This only runs in the browser, resolving the 'window is not defined' error
    setCurrentUrl(window.location.href); // LT-22860
  }, [tabName]);

  // Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
  const DOMAIN_URL = currentUrl.includes(process.env.NEXT_PUBLIC__ORG_NAME)
    ? process.env.NEXT_PUBLIC_STAGE_URL
    : process.env.NEXT_PUBLIC_PRODUCTION_URL;
  return (
    <>
      <Head>
        {/* Comment the below line by Ashwani for LT-22192 */}
        {/* <title>Your Team</title> */}

        {/* Added the below line by Ashwani for LT-22192 */}
        <title>Our Leadership Team | Home Builder Loans | Level Capital</title>
        {/* Comment the below line by Ashwani for LT-22111 */}
        {/* <meta name="description" content="Your management team includes many experienced professionals with dozens of years of financial service and real estate experience." /> */}

        {/* Added the below updated meta description by Ashwani for LT-22111 */}
        <meta
          name="description"
          content="Backed by decades of experience in finance and real estate, our team provides lending solutions built on expertise and trust. Meet our management team here."
        />
        {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
        {/* Comment the below line by Ashwani for LT-23063 */}
        {/* <link rel="canonical" href={`${DOMAIN_URL}/your-team/`} /> */}
        {/* Updated the below line by Ashwani for LT-23063 to remove the trailing slash from the canonical link. */}
        <link rel="canonical" href={`${DOMAIN_URL}/your-team`} />
      </Head>
      <Script id="gtm" strategy="afterInteractive">
        {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) */}
        {/* update the GTM Number from GTM-MQX6MXMB to GTM-KDTF3ND in below code by Ashwani for LT-21328 */}
        {`
                    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','GTM-KDTF3ND');
                `}
        {/* End Google Tag Manager */}
      </Script>

      {/* <body> */}
      {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) (Google Tag Manager (noscript)) */}
      {/* update the GTM Number from GTM-MQX6MXMB to GTM-KDTF3ND in below code by Ashwani for LT-21328 */}
      <noscript
        dangerouslySetInnerHTML={{
          __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KDTF3ND" height="0" width="0" style="display:none;visibility:hidden"/>`,
        }}
      />
      {/* End Google Tag Manager (noscript) */}
      <main className="main">
        <section className={styles.lcHeaderBannerSection}>
          <Image
            src={bannerImg}
            className="img-fluid"
            layout="responsive"
            width={1920}
            height={400}
            alt="Level Capital"
          />
        </section>
        <Container fluid className="px-0">
          <section className="primaryBg lcSectionSpacer">
            <Container>
              <Row>
                <Col xs={12} md={7} className="pe-md-5 pb-5 pb-md-0">
                  <div className="pe-md-5">
                    <h2>MEET THE LEVEL CAPITAL TEAM</h2>
                    <p className={styles.lcShortInfo}>
                      Level Capital was founded in 2011 by Keith Tibbles, Ernie
                      Gehre, and Brady Yeager. As partners, Tibbles, Gehre, and
                      Yeager have founded several nationally and regionally
                      recognized companies:
                    </p>
                    <ListGroup variant="flush" className="lcListItems">
                      <ListGroup.Item>
                        Cobalt Mortgage in 2002 – a premier national mortgage
                        banker
                      </ListGroup.Item>
                      <ListGroup.Item>
                        CardTapp Inc. in 2012 – a leading mobile technology
                        company
                      </ListGroup.Item>
                      <ListGroup.Item>
                        Azure Northwest in 2014 – an award-winning regional
                        builder/developer
                      </ListGroup.Item>
                    </ListGroup>
                  </div>
                </Col>
                <Col
                  xs={12}
                  md={5}
                  className={classNames(
                    "d-flex",
                    "align-items-center",
                    "ps-md-5",
                    styles.borderLeft1x,
                  )}
                >
                  <p className={classNames(styles.lcMediumFont, "ps-md-5")}>
                    The Level Capital management team includes experienced
                    professionals with a deep background in the financial
                    services and real estate industries.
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
                      <li
                        className={tabName === "all" ? styles.active : ""}
                        onClick={() => setTabName("all")}
                      >
                        All
                      </li>
                      <li
                        className={tabName === "Executive" ? styles.active : ""}
                        onClick={() => setTabName("Executive")}
                      >
                        Executive
                      </li>
                      <li
                        className={tabName === "Sales" ? styles.active : ""}
                        onClick={() => setTabName("Sales")}
                      >
                        Sales
                      </li>
                    </ul>
                  </div>
                </Col>
                <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
                  {teamList.map((item) => {
                    return (
                      <Col key={item.orderId}>
                        <TeamCard info={item} />
                      </Col>
                    );
                  })}
                </Row>
              </Row>
            </Container>
          </section>
        </Container>
      </main>
      {/* </body> */}
    </>
  );
}
YourTeam.getLayout = function getLayout(page) {
  return (
    <section>
      <Header />
      {page}
      <Footer />
    </section>
  );
};
