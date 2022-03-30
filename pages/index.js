import Head from 'next/head'
import Image from 'next/image'
import Button from 'react-bootstrap/Button'
import classNames from "classnames";
import Script from 'next/script'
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
        <meta HTTP-EQUIV="Content-type" CONTENT="text/html; charset=UTF-8" />
        <Script src="https://www.google.com/recaptcha/api.js"></Script>
        <Script>
          function timestamp() {'{'} var response = document.getElementById("g-recaptcha-response"); if (response == null || response.value.trim() == "") {'{'}var elems = JSON.parse(document.getElementsByName("captcha_settings")[0].value);elems["ts"] = JSON.stringify(new Date().getTime());document.getElementsByName("captcha_settings")[0].value = JSON.stringify(elems); {'}'} {'}'} setInterval(timestamp, 500);
        </Script>
      </Head>
      <Header />
      <main className="main">
        <Container fluid className="px-0">
          {/* Hero Banner with Form Starts   */}
          <section className={styles.lcHeroBannerSection}>
            <Image src="/assets/images/Level-Capital-Hero-Banner-1.png" className="img-fluid" alt="Level Capital" width={1920} height={873} />
            <div className={classNames(styles.lcOverlayContent, "container")}>
              <div className={styles.lcHeroBannerCaption}>
                <h3>Construction Loans for Home Builders</h3>
                <Button size="lg" className="lc-primaryBtn text-uppercase" variant="dark">Apply Now</Button>{' '}
              </div>
              <div className="lcConsultationFormContainer">
                <h4>Schedule a Consultation</h4>
                <Row>
                  <div className="col-12 col-sm-12 col-md-12">
                    <form className="lcConsultationForm" action="https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST">
                      <input type="hidden" name="captcha_settings" defaultValue="{&quot;keyname&quot;:&quot;reCAPTCHAv2&quot;,&quot;fallback&quot;:&quot;true&quot;,&quot;orgId&quot;:&quot;00D050000004fgX&quot;,&quot;ts&quot;:&quot;&quot;}" />
                      <input type="hidden" name="oid" defaultValue="00D050000004fgX" />
                      <input type="hidden" name="retURL" defaultValue="https://level-web.herokuapp.com/calendly" />
                      {/* ---------------------------------------------------------------------- */}
                      {/* NOTE: These fields are optional debugging elements. Please uncomment */}
                      {/* these lines if you wish to test in debug mode. */}
                      {/* <input type="hidden" name="debug" value=1> */}
                      {/* <input type="hidden" name="debugEmail" */}
                      {/* value="deployments@levelcapital.com"> */}
                      {/* ---------------------------------------------------------------------- */}
                      <Row>
                        <div className="col-12 col-sm-12 col-md-6 mt-3">
                          <label className="form-label" htmlFor="first_name">First Name</label><input className="form-control" id="first_name" maxLength={40} name="first_name" size={20} type="text" required /><br />
                        </div>
                        <div className="col-12 col-sm-12 col-md-6 mt-3">
                          <label className="form-label" htmlFor="last_name">Last Name</label><input className="form-control" id="last_name" maxLength={80} name="last_name" size={20} type="text" required />
                        </div>
                      </Row>
                      <Row>
                        <div className="col-12 col-sm-12 col-md-6 mt-3">
                          <label className="form-label" htmlFor="email">Email</label><input id="email" className="form-control" maxLength={80} name="email" size={20} type="email" required />
                        </div>
                        <div className="col-12 col-sm-12 col-md-6 mt-3">
                          <label className="form-label" htmlFor="phone">Phone</label><input id="phone" className="form-control" maxLength={80} name="phone" size={20} type="number" required />
                        </div>
                      </Row>
                      <div className="col-12 col-sm-12 col-md-12 mt-3">
                        <label className="form-label" htmlFor="company">Company</label><input id="company" className="form-control" maxLength={80} name="company" size={20} type="text" required />
                      </div>
                      <Row>
                        <div className="col-12 col-sm-12 col-md-6 mt-3">
                          <label className="form-label" htmlFor="city">City</label><input id="city" className="form-control" maxLength={40} name="city" size={20} type="text" />
                        </div>
                        <div className="col-12 col-sm-12 col-md-6 mt-3">
                          <label className="form-label" htmlFor="state">State/Province</label><input className="form-control" id="state" maxLength={20} name="state" size={20} type="text" />
                        </div>
                      </Row>
                      <div className="col-12 col-sm-12 col-md-12 mt-3">
                        <label className="form-label" htmlFor="subject">What would you like to discuss?</label><input id="subject" className="form-control" maxLength={100} name="subject" size={20} type="text" />
                      </div>
                      <div className="col-12 col-sm-12 col-md-12 mt-3">
                        <div className="g-recaptcha" data-sitekey="6LcSsAkbAAAAABI0maF70xvgp1HZh5LNl2pxDi0S" /><br />
                      </div>
                      <div className="col-12 col-sm-12 col-md-12 mt-3">                       
                        <button type="submit" className="btn btn-dark" name="submit">Book Now</button>
                      </div>
                    </form>
                  </div>
                </Row>
              </div>
            </div>
          </section>
          {/* Hero Banner with Form end   */}

          <section className={classNames(styles.lcWelcomeSection, "lcSectionSpacer")}>
            <Container>
              <Row>
                <div className={styles.lcWelcomeBlock}>
                  <h5 className="mb-3">Welcome To Level Capital</h5>
                  <h2>Checkout our loans here</h2>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className="lcCard">
                    <Image src="/assets/images/Vertical-Construction-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                    <h2>Vertical <br /> Construction Loans</h2>
                    <p className="shortInfo">With permits in hand a builder can count on a fast and efficient loan closing, responsive and flexible draw</p>
                    <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className="lcCard">
                    <Image src="/assets/images/Lot-Acquisition-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                    <h2>Lot Acquisition <br /> Loans</h2>
                    <p className="shortInfo">Financing is offered to purchase developed and permitted lots.</p>
                    <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className="lcCard">
                    <Image src="/assets/images/Bridge-to-Construction-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                    <h2>Bridge To <br /> Construction Loans</h2>
                    <p className="shortInfo">Urban in-fill creates great opportunities for the experienced builder and a fast approval</p>
                    <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className="lcCard">
                    <Image src="/assets/images/Multi-Family Vertical-Construction-Loans.png" className="img-fluid" alt="Level Capital" width={90} height={90} />
                    <h2>Multi Family Vertical <br /> Construction Loans</h2>
                    <p className="shortInfo">Level Capital offers loans for construction of small multi-family projects on a case-by-case basis.</p>
                    <Button variant="outline-secondary" href="/our-loans">Read More</Button> {' '}
                  </div>
                </div>
              </Row>
            </Container>
          </section>

          <section className={classNames(styles.lcPrimaryInfoSection, "lcSectionSpacer")}>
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
          </section>

          <section className={classNames(styles.lcProcessStepSection, "lcSectionSpacer")}>
            <Container>
              <Row>
                <div className="col-12 col-md-12 text-center">
                  <h5 className={classNames("text-uppercase", "d-flex", "align-items-center", "justify-content-center")}><Image src="/assets/images/level-logo-icon-dark.png" alt="Level Capital" width={30} height={30} /> &nbsp; Level Capital</h5>
                  <h2 className="pb-5 mb-5 mt-3">How it works : Fast Loan Processing</h2>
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
                    <div className={classNames(styles.lcProcessStep_content, styles.last)}>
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
          </section>

          <section className={classNames(styles.lcPrimaryInfoSection, "lcSectionSpacer")}>
            <Container>
              <Row>
                <div className="col-12 col-md-6">
                  <Image src="/assets/images/LC-UpdatedMap.png" className="img-fluid" alt="Level Capital" width={600} height={325} />
                </div>
                <div className="col-12 col-md-6">
                  <h2 className="pb-4">LEVEL CAPITAL IS GROWING BY LEAPS AND BOUNDARIES</h2>
                  <p>If we aren’t in your state today, check back often as we are expanding quickly by adding new cities, counties and states to our innovative lending packages.</p>
                  <p>Are you ready to hammer out the details? </p>
                  <Button size="lg" className="lc-primaryBtn text-uppercase mt-5" href="tel:+14254062277" variant="dark">CALL US TODAY 425-406-2277</Button>{' '}
                </div>
              </Row>
            </Container>
          </section>

          <section className={classNames(styles.lcReviewsSection, "lcSectionSpacer")}>
            <Container>
              <Row>
                <div className="col-12 col-md-12 text-center">
                  <h5 className="mb-3">Our Happy Clients</h5>
                  <h2>Google Reviews</h2>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsContent}>
                      <p>	Level Capital has a very common-sense underwriting process, friendly knowledgeable staff, and state-of-the-art automated draw process. I have worked with many lenders over the past twenty years as a developer and Level Capital is one of the best in the business.</p>
                    </div>
                    <div className={styles.lcTestimonialsProfile}>
                      <div className={styles.lcTestimonialsImg}>
                        <Image src="/assets/images/google-reviews/user.svg" alt="Level Capital" width={60} height={60} />
                      </div>
                      <div className={styles.lcTestimonialsName}>
                        <h5>Eugene Labunsky</h5>
                        <Image src="/assets/images/google-reviews/star.svg" alt="Level Capital" width={120} height={25} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsContent}>
                      <p>Level Capital has been an amazing lender for builders. Financing that is critical for growth, offering Spec and A&D. With great terms, rates, and exceptional service. Truly a great company which I recommend to all builders I work with.</p>
                    </div>
                    <div className={styles.lcTestimonialsProfile}>
                      <div className={styles.lcTestimonialsImg}>
                        <Image src="/assets/images/google-reviews/Brodie.png" alt="Level Capital" width={60} height={60} />
                      </div>
                      <div className={styles.lcTestimonialsName}>
                        <h5>Brodie Calder</h5>
                        <Image src="/assets/images/google-reviews/star.svg" alt="Level Capital" width={120} height={25} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsContent}>
                      <p>	Level Capital is comprised of America’s best construction finance executives! I have done millions of dollars in business with Level Capital and I couldn’t be happier. If you are a home builder, call Level Capital today and get started. You have everything to gain.</p>
                    </div>
                    <div className={styles.lcTestimonialsProfile}>
                      <div className={styles.lcTestimonialsImg}>
                        <Image src="/assets/images/google-reviews/Jim.png" alt="Level Capital" width={60} height={60} />
                      </div>
                      <div className={styles.lcTestimonialsName}>
                        <h5>Jim Stryker</h5>
                        <Image src="/assets/images/google-reviews/star.svg" alt="Level Capital" width={120} height={25} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <div className={styles.lcTestimonialsCard}>
                    <div className={styles.lcTestimonialsContent}>
                      <p>	Good experience working with Level Capital during these times of restricted lending from big traditional lenders. A breath of fresh air on how easy and smooth the transaction was.</p>
                    </div>
                    <div className={styles.lcTestimonialsProfile}>
                      <div className={styles.lcTestimonialsImg}>
                        <Image src="/assets/images/google-reviews/user.svg" alt="Level Capital" width={60} height={60} />
                      </div>
                      <div className={styles.lcTestimonialsName}>
                        <h5>Devon hughes</h5>
                        <Image src="/assets/images/google-reviews/star.svg" alt="Level Capital" width={120} height={25} />
                      </div>
                    </div>
                  </div>
                </div>
              </Row>
            </Container>
          </section>

        </Container>
      </main>
      <Footer />
    </div>
  )
}
