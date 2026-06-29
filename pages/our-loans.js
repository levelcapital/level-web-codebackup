import Head from "next/head";
import Image from "next/image";
import Header from "../components/Layout/Header/header";
import Footer from "../components/Layout/Footer/footer";
import HeroBanner from "../components/Layout/HeroBanner/heroBanner";
import { Col, Row, Container, Figure, ListGroup } from "react-bootstrap";
import styles from "../styles/OurLoans.module.scss";
import classNames from "classnames";
import Script from "next/script"; // LT-21092
import { useEffect, useState } from "react"; //LT-22860

export default function OurLoans() {
  // Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
  const [currentUrl, setCurrentUrl] = useState("");
  useEffect(() => {
    // This only runs in the browser, resolving the 'window is not defined' error
    setCurrentUrl(window.location.href);
  }, []);
  const DOMAIN_URL = currentUrl.includes(process.env.NEXT_PUBLIC__ORG_NAME)
    ? process.env.NEXT_PUBLIC_STAGE_URL
    : process.env.NEXT_PUBLIC_PRODUCTION_URL;

  return (
    <>
      <Head>
        {/* Comment the below line by Ashwani for LT-22192 */}
        {/* <title>Our Loans</title> */}

        {/* Added the below line by Ashwani for LT-22192 */}
        <title>Home Builder Construction Loans | Level Capital</title>
        {/* Comment the below line by Ashwani for LT-22111 */}
        {/* <meta name="description" content="Level Capital Your Private Portfolio Lender" /> */}

        {/* Added the below updated meta description by Ashwani for LT-22111 */}
        <meta
          name="description"
          content="Explore loan options built for home builders — flexible, fast, and backed by decades of lending expertise. Connect with a loan officer to get started."
        />
        {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
        {/* Comment the below line by Ashwani for LT-23063 */}
        {/* <link rel="canonical" href={`${DOMAIN_URL}/our-loans/`} /> */}
        {/* Updated the below line by Ashwani for LT-23063 to remove the trailing slash from the canonical link. */}
        <link rel="canonical" href={`${DOMAIN_URL}/our-loans`} />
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

      <body>
        {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) (Google Tag Manager (noscript)) */}
        {/* update the GTM Number from GTM-MQX6MXMB to GTM-KDTF3ND in below code by Ashwani for LT-21328 */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KDTF3ND" height="0" width="0" style="display:none;visibility:hidden"/>`,
          }}
        />
        {/* End Google Tag Manager (noscript) */}
        <main className="main" id="vertical-construction-loan">
          <HeroBanner />
          <Container fluid className="px-0">
            <section className="primaryBg lcSectionSpacer">
              <Container>
                {/* Vertical Construction Loan Section Starts */}
                <Row xs={1} md={1} xl={2} className="py-5">
                  <Col className={classNames(styles.lcLoanType)}>
                    <h2>Vertical Construction Loan</h2>
                    <Figure
                      className={classNames(
                        styles.lcLoanInfo,
                        "d-flex",
                        "align-items-center",
                        "flex-wrap",
                        "flex-md-nowrap",
                      )}
                    >
                      <Figure.Image
                        width={180}
                        height={180}
                        alt="Vertical Construction Loan"
                        src="/assets/images/Vertical-Construction-Loans-Icon.png"
                      />
                      <Figure.Caption
                        className={classNames(
                          styles.lcLoanDetail,
                          "text-white",
                        )}
                      >
                        With permits in hand a builder can count on a fast and
                        efficient loan closing, responsive, and flexible draw
                        administration with a team that creates raving fans.
                      </Figure.Caption>
                    </Figure>
                  </Col>
                  <Col className={classNames("text-white")}>
                    <div
                      className={classNames(styles.lcLoanParameters, "h-100")}
                    >
                      <h3>Loan Parameters</h3>
                      <ul className={styles.listItems}>
                        <li>
                          <label>Loan Limit:</label>{" "}
                          <span>Maximum loan amount vary by market</span>
                        </li>
                        <li>
                          <label>Loan Term:</label> <span>6 to 18 months</span>
                        </li>
                        <li>
                          <label>Property Type:</label>{" "}
                          <span>
                            Single Family Residential/Townhouse <br /> (attached
                            and detached)
                          </span>
                        </li>
                      </ul>
                    </div>
                  </Col>
                </Row>
                {/* Vertical Construction Loan Section End */}
              </Container>
            </section>

            {/* Lot Acquisition Loan */}
            <section
              id="lot-acquisition-loan"
              className="secondaryBg lcSectionSpacer"
            >
              <Container>
                <Row xs={1} md={1} xl={2} className="py-5">
                  <Col className={classNames(styles.lcLoanType)}>
                    <h2>Lot Acquisition Loan</h2>
                    <Figure
                      className={classNames(
                        styles.lcLoanInfo,
                        "d-flex",
                        "align-items-center",
                        "flex-wrap",
                        "flex-md-nowrap",
                      )}
                    >
                      <Figure.Image
                        width={180}
                        height={180}
                        alt="Lot Acquisition Loan"
                        src="/assets/images/Lot-Acquisition-Loans.png"
                      />
                      <Figure.Caption
                        className={classNames(
                          styles.lcLoanDetail,
                          "text-black",
                        )}
                      >
                        Financing is offered to purchase developed and permitted
                        lots.
                      </Figure.Caption>
                    </Figure>
                  </Col>
                  <Col className={classNames("text-black")}>
                    <div
                      className={classNames(styles.lcLoanParameters, "h-100")}
                    >
                      <h3>Loan Parameters</h3>
                      <ul className={styles.listItems}>
                        <li>
                          <label>Loan Limit: </label>{" "}
                          <span>Maximum loan amounts vary by market</span>
                        </li>
                        <li>
                          <label>Loan Term: </label> <span>6 to 12 months</span>
                        </li>
                        <li>
                          <label>Property Type: </label>{" "}
                          <span>Zoned residential</span>
                        </li>
                      </ul>
                    </div>
                  </Col>
                </Row>
              </Container>
            </section>
            {/* Lot Acquisition Loan */}
            {/* Bridge to Construction Loan Starts */}
            <section
              id="bridge-to-construction-loan"
              className="primaryBg lcSectionSpacer"
            >
              <Container>
                <Row xs={1} md={1} xl={2} className="py-5">
                  <Col className={classNames(styles.lcLoanType)}>
                    <h2>Bridge to Construction Loan</h2>
                    <Figure
                      className={classNames(
                        styles.lcLoanInfo,
                        "d-flex",
                        "align-items-center",
                        "flex-wrap",
                        "flex-md-nowrap",
                      )}
                    >
                      <Figure.Image
                        width={180}
                        height={180}
                        alt="Bridge to Construction Loans"
                        src="/assets/images/Bridge-to-Construction-Loans-Icon.png"
                      />
                      <Figure.Caption
                        className={classNames(
                          styles.lcLoanDetail,
                          "text-white",
                        )}
                      >
                        Urban in-fill creates great opportunities for the
                        experienced builder and a fast approval and close can
                        produce a competitive advantage on a case-by-case basis.
                      </Figure.Caption>
                    </Figure>
                  </Col>
                  <Col className={classNames("text-white")}>
                    <div
                      className={classNames(styles.lcLoanParameters, "h-100")}
                    >
                      <h3>Loan Parameters</h3>
                      <ul className={styles.listItems}>
                        <li>
                          <label>Loan Limit: </label>{" "}
                          <span>Maximum loan amounts vary by market</span>
                        </li>
                        <li>
                          <label>Loan Term: </label> <span>6 to 12 months</span>
                        </li>
                        <li>
                          <label>Property Type: </label>{" "}
                          <span>Flexible/Residential Zoning</span>
                        </li>
                      </ul>
                    </div>
                  </Col>
                </Row>
              </Container>
            </section>
            {/* Bridge to Construction Loan End */}
            {/* Bridge to Construction Loan Starts */}
            <section
              id="multi-family-vertical-construction-loan"
              className="secondaryBg lcSectionSpacer"
            >
              <Container>
                <Row xs={1} md={1} xl={2} className="py-5">
                  <Col className={classNames(styles.lcLoanType)}>
                    <h2>Multi-Family Vertical Construction Loan</h2>
                    <Figure
                      className={classNames(
                        styles.lcLoanInfo,
                        "d-flex",
                        "align-items-center",
                        "flex-wrap",
                        "flex-md-nowrap",
                      )}
                    >
                      <Figure.Image
                        width={180}
                        height={180}
                        alt="Multi-Family Vertical Construction Loan"
                        src="/assets/images/Multi-Family-Vertical-Construction-Loans.png"
                      />
                      <Figure.Caption
                        className={classNames(
                          styles.lcLoanDetail,
                          "text-black",
                        )}
                      >
                        Begin building that multi-family apartment portfolio.
                        Level Capital offers loans for construction of small
                        multi-family projects on a case-by-case basis.
                      </Figure.Caption>
                    </Figure>
                  </Col>
                  <Col className={classNames("text-black")}>
                    <div
                      className={classNames(styles.lcLoanParameters, "h-100")}
                    >
                      <h3>Loan Parameters</h3>
                      <ul className={styles.listItems}>
                        <li>
                          <label>Loan Limit: </label>{" "}
                          <span>Maximum loan amounts vary by market</span>
                        </li>
                      </ul>
                    </div>
                  </Col>
                </Row>
              </Container>
            </section>
            {/* Bridge to Construction Loan End */}
          </Container>
        </main>
      </body>
    </>
  );
}

OurLoans.getLayout = function getLayout(page) {
  return (
    <section>
      <Header />
      {page}
      <Footer />
    </section>
  );
};
