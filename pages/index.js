import Head from "next/head";
import Image from "next/image";
import classNames from "classnames";
import styles from "../styles/Home.module.scss";
import Header from "../components/Layout/Header/header";
import Footer from "../components/Layout/Footer/footer";
import bannerImg from "./../public/assets/images/hero-banner.png";
//import ConsultationForm from '../components/Layout/ConsultationForm/consultationForm1';
import {
  Container,
  Col,
  Row,
  Tabs,
  Tab,
  TabContainer,
  Button,
} from "react-bootstrap";
import dynamic from "next/dynamic";
import Script from "next/script"; // LT-21092
import { useEffect, useState } from "react"; //LT-22860

export default function Home() {
  const Tabs = dynamic(
    import("react-bootstrap").then((mod) => mod.Tabs),
    { ssr: false },
  ); // disable ssr
  const ConsultationForm = dynamic(
    () => import("../components/Layout/ConsultationForm/consultationForm"),
    {
      ssr: false,
    },
  );

  // Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
  const [currentUrl, setCurrentUrl] = useState("");
  useEffect(() => {
    // This only runs in the browser, resolving the 'window is not defined' error
    setCurrentUrl(window.location.href);
  }, []);
  const DOMAIN_URL = currentUrl.includes(process.env.NEXT_PUBLIC__ORG_NAME)
    ? process.env.NEXT_PUBLIC_STAGE_URL
    : process.env.NEXT_PUBLIC_PRODUCTION_URL;

  // Added the below organizationalSchema json format by Ashwani for LT-21721
  const organizationalSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Level Capital, LLC",
    url: "https://levelcapital.com",
    logo: "https://levelcapital.com/_next/image?url=%2Fassets%2Fimages%2FLC-TM_logo.png&w=256&q=75",
    description:
      "Level Capital private portfolio lender provides vertical financing to builders/investors for the construction of pre-sold or spec single family homes, townhomes and small multi-family projects.",
    founder: [
      {
        "@type": "Person",
        name: "Keith Tibbles",
      },
      {
        "@type": "Person",
        name: "Ernie Gehre",
      },
      {
        "@type": "Person",
        name: "Brady Yeager",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "11250 Kirkland Way Suite 100",
      addressLocality: "Kirkland",
      addressRegion: "WA",
      postalCode: "98033",
      addressCountry: "US",
    },
    email: "info@levelcapital.com",
    telephone: "425-406-2277",
    sameAs: [
      "https://www.linkedin.com/company/level-capital-llc",
      "https://www.facebook.com/levelcapital",
      "https://www.instagram.com/levelcapital_ig",
    ],
  };
  return (
    <div className={styles.container}>
      <Head>
        {/* Comment the below line by Ashwani for LT-22192 */}
        {/* <title>Level Capital Your Private Portfolio Lender</title> */}

        {/* Added the below line by Ashwani for LT-22192 */}
        <title>Level Capital | Home Construction Loan Lenders</title>
        {/* Comment the below line by Ashwani for LT-22111 */}
        {/* <meta name="description" content="Level Capital Your Private Portfolio Lender" /> */}

        {/* Added the below updated meta description by Ashwani for LT-22111 */}
        <meta
          name="description"
          content="Build with confidence using flexible home construction loans from experienced builders who tailor to your project needs. Talk to our lending team today."
        />
        <link rel="icon" href="/favicon.ico" />

        {/* // Added the below script for organizationalSchema by Ashwani for LT-21721 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationalSchema),
          }}
        />
        {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
        {/* Comment the below line by Ashwani for LT-23063 */}
        {/* <link rel="canonical" href={`${DOMAIN_URL}/index/`} /> */}
        {/* Updated the below line by Ashwani for LT-23063 to remove the trailing slash from the canonical link. */}
        <link rel="canonical" href={`${DOMAIN_URL}/index`} />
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
        <Container fluid className="px-0">
          {/* Hero Banner with Form Starts   */}
          <section className={styles.lcHeroBannerSection}>
            <Image
              src={bannerImg}
              className="img-fluid"
              layout="responsive"
              alt="Level Capital"
              width={1920}
              height={624}
            />
            <div className={classNames(styles.lcOverlayContent, "container")}>
              <div className={styles.lcHeroBannerCaption}>
                <div>
                  <h3>Construction Loans for Home Builders</h3>
                  {/* comment the below line by Ashwani for LT-21132 */}
                  {/* <Button size="lg" href="https://levelcapital.force.com/elevate/s/getstarted" target="_blank" className="lc-primaryBtn text-uppercase" variant="dark">Apply Now</Button>{' '} */}
                  {/* update the href tag value by Ashwani because force.com is deprecated now for LT-21132 */}
                  <Button
                    size="lg"
                    href="https://leveltech.my.site.com/elevate/s/getstarted"
                    target="_blank"
                    className="lc-primaryBtn text-uppercase"
                    variant="dark"
                  >
                    Apply Now
                  </Button>{" "}
                </div>
              </div>
              <div className={styles.lcHeroBannerFormSection}>
                <div
                  className={classNames(
                    "d-flex",
                    "justify-content-end",
                    styles.lcIconBadge,
                  )}
                >
                  <Image
                    src="/assets/images/16-years.svg"
                    className="img-fluid"
                    alt="Level Capital"
                    width={130}
                    height={130}
                  />
                </div>
                <ConsultationForm />
              </div>
              <div>
                <a
                  href="#our-loans"
                  className={classNames(
                    styles.scrollBtmArrow,
                    styles.bounce,
                    styles.animated,
                  )}
                ></a>
              </div>
            </div>
          </section>
          {/* Hero Banner with Form end   */}

          <section
            id="our-loans"
            className={classNames(
              styles.lcWelcomeSection,
              "lcSectionSpacer",
              "primaryBg",
            )}
          >
            <Container>
              <Row>
                {/* <div className={styles.lcWelcomeBlock}>
                      <h2>Check out our loans here</h2>
                    </div> */}
                <Col sm={12}>
                  <Tabs
                    defaultActiveKey="vertical"
                    className={classNames(
                      "lcCustomTab",
                      "my-5",
                      "justify-content-between",
                    )}
                  >
                    <Tab
                      eventKey="vertical"
                      title={
                        <>
                          <span className="customIcon">
                            {" "}
                            <Image
                              src="/assets/images/Vertical-Construction-Loans-Icon.png"
                              title="Vertical Construction Loan"
                              alt="Level Capital"
                              width={100}
                              height={100}
                            />{" "}
                          </span>{" "}
                          <span>
                            {" "}
                            Vertical <br /> Construction Loan
                          </span>{" "}
                        </>
                      }
                    >
                      <TabContainer eventKey="vertical">
                        <h5
                          className={classNames("d-block", "d-md-none", "mb-4")}
                        >
                          Vertical Construction Loan
                        </h5>
                        <p>
                          With permits in hand, a builder can count on a fast
                          and efficient loan closing, responsive, and flexible
                          draw administration with a team that creates raving
                          fans.
                        </p>
                        <h6>Loan Parameters:</h6>
                        <Row>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Limit</label>
                              <p>Maximum loan amounts vary by market</p>
                            </div>
                          </Col>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Term</label>
                              <p>6 to 18 months</p>
                            </div>
                          </Col>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Property Type</label>
                              <p>
                                Single Family Residential/Townhouse <br />{" "}
                                (attached and detached)
                              </p>
                            </div>
                          </Col>
                        </Row>
                      </TabContainer>
                    </Tab>
                    <Tab
                      eventKey="lot"
                      title={
                        <>
                          <span className="customIcon">
                            {" "}
                            <Image
                              src="/assets/images/Lot-Acquisition-Loans-Icon.png"
                              alt="Level Capital"
                              title="Lot Acquisition Loan"
                              width={100}
                              height={100}
                            />{" "}
                          </span>{" "}
                          <span>
                            {" "}
                            Lot <br /> Acquisition Loan
                          </span>{" "}
                        </>
                      }
                    >
                      <TabContainer eventKey="lot">
                        <h5
                          className={classNames("d-block", "d-md-none", "mb-4")}
                        >
                          Lot Acquisition Loan
                        </h5>
                        <p>
                          Financing is offered to purchase developed and
                          permitted lots.
                        </p>
                        <h6>Loan Parameters:</h6>
                        <Row>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Limit</label>
                              <p>Maximum loan amounts vary by market</p>
                            </div>
                          </Col>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Term</label>
                              <p>6 to 12 months</p>
                            </div>
                          </Col>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Property Type</label>
                              <p>Zoned residential</p>
                            </div>
                          </Col>
                        </Row>
                      </TabContainer>
                    </Tab>
                    <Tab
                      eventKey="bridge"
                      title={
                        <>
                          <span className="customIcon">
                            {" "}
                            <Image
                              src="/assets/images/Bridge-to-Construction-Loans-Icon.png"
                              title="Bridge To Construction Loan"
                              alt="Level Capital"
                              width={100}
                              height={100}
                            />{" "}
                          </span>{" "}
                          <span>
                            {" "}
                            Bridge To <br /> Construction Loan
                          </span>{" "}
                        </>
                      }
                    >
                      <TabContainer eventKey="bridge">
                        <h5
                          className={classNames("d-block", "d-md-none", "mb-4")}
                        >
                          Bridge To Construction Loan
                        </h5>
                        <p>
                          Urban in-fill creates great opportunities for the
                          experienced builder and a fast approval and close can
                          produce a competitive advantage on a case-by-case
                          basis.
                        </p>
                        <h6>Loan Parameters:</h6>
                        <Row>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Limit</label>
                              <p>Maximum loan amounts vary by market</p>
                            </div>
                          </Col>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Term</label>
                              <p>6 to 12 months</p>
                            </div>
                          </Col>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Property Type</label>
                              <p>Flexible/Residential Zoning</p>
                            </div>
                          </Col>
                        </Row>
                      </TabContainer>
                    </Tab>
                    <Tab
                      eventKey="multiFamily"
                      title={
                        <>
                          <span className="customIcon">
                            {" "}
                            <Image
                              src="/assets/images/Multi-Family-Vertical-Construction-Loans-Icon.png"
                              title="Multi-Family Vertical Construction Loan"
                              alt="Level Capital"
                              width={100}
                              height={100}
                            />{" "}
                          </span>{" "}
                          <span>
                            {" "}
                            Multi-Family <br /> Vertical Construction Loan
                          </span>{" "}
                        </>
                      }
                    >
                      <TabContainer eventKey="multiFamily">
                        <h5
                          className={classNames("d-block", "d-md-none", "mb-4")}
                        >
                          Multi-Family Vertical Construction Loan
                        </h5>
                        <p>
                          Begin building that multi-family apartment portfolio.
                          Level Capital offers loans for construction of small
                          multi-family projects on a case-by-case basis.
                        </p>
                        <h6>Loan Parameters:</h6>
                        <Row>
                          <Col sm={12} md={12} lg={4}>
                            <div className={styles.lcLoanParams}>
                              <label>Loan Limit</label>
                              <p>Maximum loan amounts vary by market</p>
                            </div>
                          </Col>
                        </Row>
                      </TabContainer>
                    </Tab>
                  </Tabs>
                </Col>
              </Row>
            </Container>
          </section>

          <section
            className={classNames(
              styles.lcPrimaryInfoSection,
              "lcSectionSpacer",
              "pb-5",
            )}
          >
            <Container>
              <Row className="justify-content-center">
                <Col md={9} sm={12} className="text-center">
                  <h2 className="pb-4">FUNDS TO GET YOU TO THE NEXT STEP </h2>
                  <p>
                    Level Capital private portfolio lender provides vertical
                    financing to builders/investors for the construction of
                    pre-sold or spec single family homes, townhomes and small
                    multi-family projects.
                  </p>
                  <p>
                    Our loan programs are designed to address the specific
                    needs, challenges, and business objectives of small to
                    medium-sized builders and real estate investors. Our team of
                    private portfolio lender professionals provides fast and
                    efficient loan processing, approval, closing, and draw
                    administration of construction funds.
                  </p>
                  {/* comment the below line by Ashwani for LT-21132 */}
                  {/* <Button size="lg" className="lc-primaryBtn text-uppercase mt-5" target="_blank" href="https://levelcapital.force.com/elevate/s/getstarted" variant="dark">CLICK HERE TO GET STARTED!</Button>{' '} */}
                  {/* update the href tag value by Ashwani because force.com is deprecated now for LT-21132 */}
                  <Button
                    size="lg"
                    className="lc-primaryBtn text-uppercase mt-5"
                    target="_blank"
                    href="https://leveltech.my.site.com/elevate/s/getstarted"
                    variant="dark"
                  >
                    CLICK HERE TO GET STARTED!
                  </Button>{" "}
                </Col>
              </Row>
            </Container>
          </section>

          <section
            className={classNames(
              styles.lcProcessStepSection,
              "lcSectionSpacer",
            )}
          >
            <Container>
              <Row
                className={classNames(
                  styles.lcProcessStepContainer,
                  "justify-content-center",
                )}
              >
                <Col md={12} className="text-center">
                  <h2 className={classNames(styles.lcLegendHeader)}>
                    How it works : Fast Loan Processing
                  </h2>
                </Col>
                <Col lg={4} md={4} sm={12} className="mt-2">
                  <div className={styles.lcProcessStep}>
                    <div className={styles.lcProcessStep_content}>
                      <div className={styles.lcStepNo}>
                        <span>1</span>
                      </div>
                      <div className={styles.lcStepTitle}>
                        <h4>Apply</h4>
                      </div>
                      <div className={styles.lcStepInfo}>
                        <p>Complete application through our Elevate Portal</p>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={4} md={4} sm={12} className="mt-2">
                  <div className={styles.lcProcessStep}>
                    <div className={styles.lcProcessStep_content}>
                      <div className={styles.lcStepNo}>
                        <span>2</span>
                      </div>
                      <div className={styles.lcStepTitle}>
                        <h4>Approved</h4>
                      </div>
                      <div className={styles.lcStepInfo}>
                        <p>A team member will process your application</p>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={4} md={4} sm={12} className="mt-2">
                  <div className={styles.lcProcessStep}>
                    <div
                      className={classNames(
                        styles.lcProcessStep_content,
                        styles.last,
                      )}
                    >
                      <div className={styles.lcStepNo}>
                        <span>3</span>
                      </div>
                      <div className={styles.lcStepTitle}>
                        <h4>Build</h4>
                      </div>
                      <div className={styles.lcStepInfo}>
                        <p>Fast draw administration of construction funds.</p>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          <section
            className={classNames(
              styles.lcPrimaryInfoSection,
              "lcSectionSpacer",
              "lightBg",
              "pt-20",
            )}
          >
            <Container>
              <Row>
                <Col md={12} lg={6}>
                  <Image
                    src="/assets/images/UpdatedMap_9_1_22.png"
                    className="img-fluid"
                    alt="Level Capital"
                    width={600}
                    height={325}
                  />
                </Col>
                <Col md={12} lg={6}>
                  <h2 className="pb-4">
                    LEVEL CAPITAL IS GROWING BY LEAPS AND BOUNDS
                  </h2>
                  <p>
                    If we aren’t in your state today, check back often as we are
                    expanding quickly by adding new cities, counties, and states
                    to our innovative lending packages.
                  </p>
                  <p>Are you ready to hammer out the details? </p>
                  {/* Comment the below line by Ashwani for LT-22135 */}
                  {/* <Button size="lg" className="lc-primaryBtn text-uppercase mt-5" href="tel:+14254062277" variant="dark">CALL US TODAY 425-406-2277</Button>{' '} */}
                  {/* Added the below updated contact number by Ashwani for LT-22135 */}
                  <Button
                    size="lg"
                    className="lc-primaryBtn text-uppercase mt-5"
                    href="tel:+12062294567"
                    variant="dark"
                  >
                    CALL US TODAY SALES: 206-229-4567
                  </Button>{" "}
                </Col>
              </Row>
            </Container>
          </section>

          <section
            className={classNames(
              styles.lcReviewsSection,
              "lcSectionSpacer",
              "secondaryBg",
            )}
          >
            <Container>
              <Row>
                <Col md={12} className="text-center">
                  <h2>Testimonials</h2>
                </Col>
                <Col md={6} lg={6} xl={3}>
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsBrandIcon}>
                      <Image
                        src="/assets/images/logo-circle-icon.png"
                        alt="Level Capital"
                        width={80}
                        height={80}
                      />
                    </div>
                    <div className={styles.lcTestimonialsContent}>
                      <div className={styles.lcTestimonialsSubHead}>
                        <h6>Eugene Labunsky</h6>
                        <div
                          className={classNames(
                            "d-flex",
                            "flex-column",
                            "align-items-center",
                          )}
                        >
                          <Image
                            src="/assets/images/review-line-shape.svg"
                            alt="Level Capital"
                            width={100}
                            height={20}
                          />
                          <Image
                            src="/assets/images/star.svg"
                            alt="Level Capital"
                            width={150}
                            height={40}
                          />
                        </div>
                      </div>
                      <p>
                        Level Capital has a very common-sense underwriting
                        process, friendly knowledgeable staff, and
                        state-of-the-art automated draw process. I have worked
                        with many lenders over the past twenty years as a
                        developer and Level Capital is one of the best in the
                        business.
                      </p>
                    </div>
                  </div>
                </Col>
                <Col md={6} lg={6} xl={3}>
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsBrandIcon}>
                      <Image
                        src="/assets/images/logo-circle-icon.png"
                        alt="Level Capital"
                        width={80}
                        height={80}
                      />
                    </div>
                    <div className={styles.lcTestimonialsContent}>
                      <div className={styles.lcTestimonialsSubHead}>
                        <h6>Brodie Calder</h6>
                        <div
                          className={classNames(
                            "d-flex",
                            "flex-column",
                            "align-items-center",
                          )}
                        >
                          <Image
                            src="/assets/images/review-line-shape.svg"
                            alt="Level Capital"
                            width={100}
                            height={20}
                          />
                          <Image
                            src="/assets/images/star.svg"
                            alt="Level Capital"
                            width={150}
                            height={40}
                          />
                        </div>
                      </div>
                      <p>
                        Level Capital has been an amazing lender for builders.
                        Financing that is critical for growth, offering Spec and
                        A&amp;D. With great terms, rates, and exceptional
                        service. Truly a great company which I recommend to all
                        builders I work with.
                      </p>
                    </div>
                  </div>
                </Col>
                <Col md={6} lg={6} xl={3}>
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsBrandIcon}>
                      <Image
                        src="/assets/images/logo-circle-icon.png"
                        alt="Level Capital"
                        width={80}
                        height={80}
                      />
                    </div>
                    <div className={styles.lcTestimonialsContent}>
                      <div className={styles.lcTestimonialsSubHead}>
                        <h6> Jim Stryker</h6>
                        <div
                          className={classNames(
                            "d-flex",
                            "flex-column",
                            "align-items-center",
                          )}
                        >
                          <Image
                            src="/assets/images/review-line-shape.svg"
                            alt="Level Capital"
                            width={100}
                            height={20}
                          />
                          <Image
                            src="/assets/images/star.svg"
                            alt="Level Capital"
                            width={150}
                            height={40}
                          />
                        </div>
                      </div>
                      <p>
                        {" "}
                        Level Capital is comprised of America’s best
                        construction finance executives! I have done millions of
                        dollars in business with Level Capital and I couldn’t be
                        happier. If you are a home builder, call Level Capital
                        today and get started. You have everything to gain.
                      </p>
                    </div>
                  </div>
                </Col>
                <Col md={6} lg={6} xl={3}>
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsBrandIcon}>
                      <Image
                        src="/assets/images/logo-circle-icon.png"
                        alt="Level Capital"
                        width={80}
                        height={80}
                      />
                    </div>
                    <div className={styles.lcTestimonialsContent}>
                      <div className={styles.lcTestimonialsSubHead}>
                        <h6>Devon Hughes</h6>
                        <div
                          className={classNames(
                            "d-flex",
                            "flex-column",
                            "align-items-center",
                          )}
                        >
                          <Image
                            src="/assets/images/review-line-shape.svg"
                            alt="Level Capital"
                            width={100}
                            height={20}
                          />
                          <Image
                            src="/assets/images/star.svg"
                            alt="Level Capital"
                            width={150}
                            height={40}
                          />
                        </div>
                      </div>
                      <p>
                        {" "}
                        Good experience working with Level Capital during these
                        times of restricted lending from big traditional
                        lenders. A breath of fresh air on how easy and smooth
                        the transaction was.
                      </p>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </Container>
      </main>
      {/* </body> */}
    </div>
  );
}

Home.getLayout = function getLayout(page) {
  return (
    <section>
      <Header />
      {page}
      <Footer />
    </section>
  );
};
