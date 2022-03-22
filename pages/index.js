import Head from 'next/head'
import Image from 'next/image'
import Button from 'react-bootstrap/Button'
import classNames from "classnames";
import styles from '../styles/Home.module.scss'
import Header from '../components/Layout/Header/header';
import Footer from '../components/Layout/Footer/footer';
import { Container, Row } from "react-bootstrap";


export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Level Capital Your Private Portfolio Lender</title>
        <meta name="description" content="Level Capital Your Private Portfolio Lender" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <main className="main px-0">

        {/* Hero Banner with Form Starts   */}
        <section className={styles.lcHeroBannerSection}>
          <Image src="/assets/images/Level-Capital-Hero-Banner.png" className="img-fluid" alt="Level Capital" width={1920} height={873} />
          <div className={classNames(styles.lcOverlayContent, "container")}>
            <div className={styles.lcHeroBannerCaption}>
              <h3>Construction Loans for Home Builders</h3>
              <Button size="lg" className="lc-primaryBtn text-uppercase" variant="dark">Apply Now</Button>{' '}
            </div>
            <div className="lcConsultationForm">
              <h4>Schedule a Consultation</h4>

            </div>
          </div>
        </section>
        {/* Hero Banner with Form end   */}

        <Container className={classNames(styles.lcWelcomeSection, "lcSectionSpacer")}>
          <Row>
            <div className={styles.lcWelcomeBlock}>
              <h5 className="mb-3">Welcome To Level Capital</h5>
              <h2>Checkout our loans here</h2>
            </div>
            <div className="col-6 col-md-3">
              <div className="lcCard">
                <Image src="/assets/images/Vertical-Construction-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                <h2>Vertical <br /> Construction Loans</h2>
                <p className="shortInfo">With permits in hand a builder can count on a fast and efficient loan closing, responsive and flexible draw</p>
                <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="lcCard">
                <Image src="/assets/images/Lot-Acquisition-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                <h2>Lot Acquisition <br /> Loans</h2>
                <p className="shortInfo">Financing is offered to purchase developed and permitted lots.</p>
                <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="lcCard">
                <Image src="/assets/images/Bridge-to-Construction-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                <h2>Bridge To <br /> Construction Loans</h2>
                <p className="shortInfo">Urban in-fill creates great opportunities for the experienced builder and a fast approval</p>
                <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="lcCard">
                <Image src="/assets/images/Multi-Family Vertical-Construction-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                <h2>Multi Family Vertical <br /> Construction Loans</h2>
                <p className="shortInfo">Level Capital offers loans for construction of small multi-family projects on a case-by-case basis.</p>
                <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
              </div>
            </div>
          </Row>
        </Container>

        <Container fluid className={classNames(styles.lcPrimaryInfoSection, "lcSectionSpacer")}>
          <Container>
            <Row>
              <div className="col-12 col-md-6">
                <h2 className="pb-4">FUNDS TO GET YOU TO THE NEXT STEP – LEVEL CAPITAL</h2>
                <p>Level Capital private portfolio lender provides vertical financing to builders/investors for the construction of pre-sold or spec single family homes, townhomes and small multi-family projects.</p>
                <p>Our loan programs are designed to address the specific needs, challenges and business objectives of small to medium sized builders and real estate investors.</p>
                <p>Our team of private portfolio lender professionals provides fast and efficient loan processing, approval, closing and draw administration of construction funds.</p>
                <Button size="lg" className="lc-primaryBtn text-uppercase mt-5" target="_blank" href="https://levelcapital.force.com/elevate/s/getstarted" variant="dark">CLICK HERE TO GET STARTED!</Button>{' '}
              </div>
              <div className="col-12 col-md-6 text-center text-md-end">
                <Image src="/assets/images/Level-small-banner.jpg" className={classNames("img-fluid", "lcImgFrame")} alt="Level Capital" width={600} height={397} />
              </div>
            </Row>
          </Container>
        </Container>

        <Container fluid className={classNames(styles.lcProcessStepSection, "lcSectionSpacer")}>
          <Container>
            <Row>
              <div className="col-12 col-md-12 text-center">
                <h5 className={classNames("text-uppercase", "d-flex", "align-items-center", "justify-content-center")}><Image src="/assets/images/level-logo-icon.png" alt="Level Capital" width={30} height={30} /> Level Capital</h5>
                <h2 className="pb-5 mb-5">How it works : Fast Loan Processing</h2>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mt-2">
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
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mt-2">
                  <div className={styles.lcProcessStep}>
                  <div className={styles.lcProcessStep_content}>
                    <div className={styles.lcStepNo}>
                      <span>2</span>
                    </div>
                    <div className={styles.lcStepTitle}>
                      <h4>Approved</h4>
                    </div>
                    <div className={styles.lcStepInfo}>
                      <p>A Team member will process your Application</p>
                    </div>
                  </div>
                  </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mt-2">
                  <div className={styles.lcProcessStep}>
                  <div className={styles.lcProcessStep_content} className={classNames(styles.lcProcessStep_content, styles.last, "last")}>
                    <div className={styles.lcStepNo}>
                      <span>3</span>
                    </div>
                    <div className={styles.lcStepTitle}>
                      <h4>Build</h4>
                    </div>
                    <div className={styles.lcStepInfo}>
                      <p>Fast draw administration of construction funds</p>
                    </div>
                  </div>
                  </div>
              </div>
              <div className="col-12 col-md-12 text-center">
              <Button size="lg" className="lc-primaryBtn text-uppercase mt-5" target="_blank" href="https://levelcapital.force.com/elevate/s/getstarted" variant="dark">CLICK HERE TO GET STARTED!</Button>{' '}
              </div>
            </Row>
          </Container>
        </Container>

      </main>
      <Footer />
    </div>
  )
}
