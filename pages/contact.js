import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"
import classNames from "classnames";
import { Col, Row, Container, Button } from "react-bootstrap";
import styles from "../styles/Contact.module.scss";
import bannerImg from "./../public/assets/images/contact-banner.png"
import lobbyImg from "./../public/assets/images/level-capital-lobby.png"
import Script from 'next/script' // LT-21092
import { useEffect, useState } from 'react'; //LT-22860 

export default function Contact() {
    // Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
    const [currentUrl, setCurrentUrl] = useState('');
    useEffect(() => {
        // This only runs in the browser, resolving the 'window is not defined' error
        setCurrentUrl(window.location.href);
    }, []);
    const DOMAIN_URL = (currentUrl.includes(process.env.NEXT_PUBLIC__ORG_NAME) ? process.env.NEXT_PUBLIC_STAGE_URL : process.env.NEXT_PUBLIC_PRODUCTION_URL);

    return (
        <>
            <Head>
                {/* Comment the below line by Ashwani for LT-22192 */}
                {/* <title>Level Capital : Contact</title> */}

                {/* Added the below line by Ashwani for LT-22192 */}
                <title>Contact Us | Email, Phone & Office Address | Level Capital</title>
                {/* Comment the below line by Ashwani for LT-22111 */}
                {/* <meta name="description" content="Level Capital Your Private Portfolio Lender" /> */}

                {/* Added the below updated meta description by Ashwani for LT-22111 */}
                <meta name="description" content="We’re here to use our expertise to answer questions, discuss your project, and help you plan your next build. Get in touch with our lending team today." />
                {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
                <link rel="canonical" href={`${DOMAIN_URL}/contact/`} />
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
                    <main className="main">
                    <section className={styles.lcHeaderBannerSection}>
                        <Image src={bannerImg} layout="responsive" className="img-fluid" alt="Level Capital" />
                    </section>
                    <Container fluid className="px-0">
                        <section className="secondaryBg lcSectionSpacer">
                            <Container className={styles.whiteSmokeBg}>
                                <Row className="justify-content-md-center align-items-lg-center">
                                    <Col xs={12} lg={5} className="pe-md-5 pb-5 pb-md-0">
                                        <div className={classNames(styles.contactInfo, "pe-md-5", "text-lg-end")}>
                                            <h5>Washington Contact:</h5>
                                            <p>Level Capital, LLC</p>
                                            <p>11250 Kirkland Way, Suite 100 <br /> Kirkland, WA 98033</p>

                                            {/* Added the Office: in below line by Ashwani for LT-22135 */}
                                            <p className={styles.phoneNo}><Link href="tel:4254062277"><a className="lcHyperlink">Office: 425-406-2277</a></Link></p>

                                            {/* Added the below Sales Phone Number line by Ashwani for LT-22135 */}
                                            {/* Comment the below line by Ashwani for LT-22651 */}
                                            {/* <p className={styles.phoneNo}><Link href="tel:2062294567"><a className="lcHyperlink">Sales: 206-229-4567</a></Link></p> */}
                                            {/* Update the Sales: 206-229-4567 Phone Number to 425-216-6790 and href tel:2062294567 to 4252166790  by Ashwani for LT-22651 */}
                                            <p className={styles.phoneNo}><Link href="tel:4252166790"><a className="lcHyperlink">Sales: 425-216-6790</a></Link></p>
                                            <p className={styles.emailId}><Link href="mailto:info@levelcapital.com"><a className="lcHyperlink">info@levelcapital.com</a></Link></p>
                                        </div>
                                        
                                        {/* comment the below code by Ashwani for LT-17118 */}
                                        {/* <div className={classNames(styles.borderBtm, "my-5", "float-lg-end")}></div> */}
                                        {/* <div className={classNames(styles.contactInfo, "pe-md-5", "text-lg-end")}> */}
                                            {/* <h5>Arizona Contact:</h5>
                                            <p>Level Capital, LLC</p> */}
                                            {/* <p>3561 E. Sunrise Drive, Suite 100 <br /> Tucson, AZ 85718</p> comment by Ashwani for LT-16535 */}
                                            {/* <p>3561 E. Sunrise Drive, Suite 125 <br /> Tucson, AZ 85718</p> updated by Ashwani for LT-16535 */}
                                            
                                            {/* comment the below code by Ashwani for LT-16535 */}
                                            {/* <p className={styles.phoneNo}><Link href="tel:9288135965"><a className="lcHyperlink">928-813-5965</a></Link></p> */}
                                            {/* <p className={styles.emailId}><Link href="mailto:info@levelcapital.com"><a className="lcHyperlink">info@levelcapital.com</a></Link></p> */}
                                        {/* </div> */}
                                    </Col>
                                    <Col xs={12} lg={6} className="pe-md-5 pb-5 pb-md-0">
                                        <div className="pe-md-5">
                                            <Image src={lobbyImg} alt="Level Capital" />
                                        </div>
                                    </Col>
                                </Row>
                                <Row className="justify-content-md-center">
                                    <Col xs={12} lg={8}>
                                        <div className={styles.contactBtmNote}>                                            
                                                <Button size="lg" href="/your-team" className="lc-primaryBtn lc-fontMedium" variant="dark">Click here for a list of key personnel</Button>{' '}
                                            <p className="mt-5">Proud members of the NMLS – National Mortgage Licensing System 1916531</p>
                                            </div> 
                                    </Col>
                                </Row>
                            </Container>
                        </section>
                    </Container>
                </main>        
            </body>
        </>
    )
}
Contact.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}
