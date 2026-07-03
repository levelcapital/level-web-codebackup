import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Layout/Header/header";
import Footer from "../components/Layout/Footer/footer";
import classNames from "classnames";
import { Col, Row, Container, Button, ListGroup } from "react-bootstrap";
import styles from "../styles/AboutUs.module.scss";
import Script from "next/script"; // LT-21092
import { useEffect, useState } from "react"; //LT-22860

export default function AboutUs() {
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
        {/* <title>About Us</title> */}

        {/* Added the below line by Ashwani for LT-22192 */}
        <title>
          About Us | Residential Construction Financing | Level Capital
        </title>
        {/* Comment the below line by Ashwani for LT-22111 */}
        {/* <meta name="description" content="Level Capital Your Private Portfolio Lender" /> */}

        {/* Added the below updated meta description by Ashwani for LT-22111 */}
        <meta
          name="description"
          content="Level Capital combines financial strength with real estate insight to deliver smarter construction financing solutions. Learn more about our story and values."
        />
        {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
        {/* Comment the below line by Ashwani for LT-23063 */}
        {/* <link rel="canonical" href={`${DOMAIN_URL}/about-us/`} /> */}
        {/* Updated the below line by Ashwani for LT-23063 to remove the trailing slash from the canonical link. */}
        <link rel="canonical" href={`${DOMAIN_URL}/about-us`} />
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
        <main className="main aboutUsPage">
          <Container fluid className="px-0">
            <section className="secondaryBg lcSectionSpacer">
              <Container className={styles.whiteSmokeBg}>
                <Row className="justify-content-md-center align-items-lg-center">
                  <Col xs={12} lg={12} className="pe-md-5 pb-5 pb-md-0">
                    <div className="pe-md-5">
                      <h2 className={styles.lc_pageSubTitle}>
                        Welcome to LEVEL™ – Revolutionizing Residential
                        Construction Financing!
                      </h2>
                      <p className={styles.lcShortInfo}>
                        At LEVEL, we go beyond lending – we support a
                        comprehensive ecosystem focused on the residential
                        construction industry.
                      </p>
                      <ListGroup
                        variant="flush"
                        className={classNames("lcListItems", "lcUlList")}
                      >
                        <ListGroup.Item>
                          <strong>Financing Expertise</strong>: Trust in the
                          expertise of Level Capital LLC, our dedicated
                          financing arm that provides business-purpose loans for
                          residential builders.
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <strong>Internal Efficiency</strong>: Our proprietary
                          Loan Origination and Management System HERO gives us
                          full control over a Loan from its point of inception,
                          all the way to payoff.
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <strong>User-Friendly Builder Platforms</strong>:
                          Simplify the loan application process with our online
                          application LOLA, and easily manage your budgets and
                          draws with our builder portal ELEVATE.
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <strong>Broker Support</strong>: Our ELEVATE Partner
                          portal can be used to refer borrowers, manage leads,
                          and receive updates on referral progress.
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <strong>Cutting-Edge Risk Analysis</strong>: Stay
                          ahead of the game with advanced risk analysis tools
                          like LEVEL’s Market IQ, the AI-enhanced Vertical BAT
                          (Budget Assessment Tool), and the RPM (Risk
                          Performance Monitor) for early risk detection.
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <strong>Comprehensive Support</strong>: Collaborate
                          closely with us throughout every stage of your build
                          projects, ensuring comprehensive support and success.
                        </ListGroup.Item>
                      </ListGroup>
                      <p className={styles.lcShortInfo}>
                        LEVEL’s family of companies also includes LCRE Holdings
                        I, LLC, our loss mitigation and REO asset holding and
                        management company.
                      </p>
                    </div>
                  </Col>
                </Row>
              </Container>
            </section>
          </Container>
        </main>
      </body>
    </>
  );
}
AboutUs.getLayout = function getLayout(page) {
  return (
    <section>
      <Header />
      {page}
      <Footer />
    </section>
  );
};
