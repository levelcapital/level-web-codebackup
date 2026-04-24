import Head from 'next/head'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"
import classNames from "classnames";
import { Col, Row, Container } from "react-bootstrap";
import Script from 'next/script' // LT-21092
import { useEffect, useState } from 'react'; //LT-22860 

export default function DMCA() {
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
                <title>DMCA : Level Capital</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />
                {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
                <link rel="canonical" href={`${DOMAIN_URL}/dmca/`} />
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
                    <Container fluid className="px-0">
                        <section className="secondaryBg lcSectionSpacer">
                            <Container className="">
                                <Row className="justify-content-md-center">
                                    <Col xs={12} lg={12} className="lc_websiteContent_container">
                                        <h2>DIGITAL MILLENNIUM COPYRIGHT ACT NOTICE</h2>
                                        <h3>Claims of Copyright Infringement &amp; Related Issues (17 USC § 512 et seq.)</h3>
                                        <p>We respect the intellectual property rights of others. Anyone who believes their work has been reproduced in a way that constitutes copyright infringement may notify our agent by providing the following information:</p>
                                        <ul className={classNames("lc_listItem", "lc_listPoint")}>
                                            <li>Identification of the copyrighted work that you claim has been infringed, or, if multiple copyrighted works at a single online site are covered by a single notification, a representative list of such works at the site;</li>
                                            <li>Identification of the material that you claim is infringing and needs to be removed, including a description of where it is located so that the copyright agent can locate it;</li>
                                            <li>Your address, telephone number, and, if available, e-mail address, so that the copyright agent may contact you about your complaint; and</li>
                                            <li>A signed statement that the above information is accurate; that you have a good faith belief that the identified use of the material is not authorized by the copyright owner, its agent, or the law; and, under penalty of perjury, that you are the copyright owner or are authorized to act on the copyright owner’s behalf in this situation.Upon obtaining such knowledge we will act expeditiously to remove, or disable access to, the material. Please be aware that there are substantial penalties for false claims.</li>
                                        </ul>
                                        <p>If a notice of copyright infringement has been wrongly filed against you, you may submit a counter notification to our agent. A valid counter notification is a written communication that incorporates the following elements:</p>
                                        <ul className={classNames("lc_listItem", "lc_listPoint")}>
                                            <li>A physical or electronic signature of the poster;</li>
                                            <li>Identification of the material that has been removed or to which access has been disabled and the location at which the material appeared before it was removed or access to it was disabled;</li>
                                            <li>A statement under penalty of perjury that you have a good faith belief that the material was removed or disabled as a result of mistake or misidentification;</li>
                                            <li>Your name, address, and telephone number; a statement that you consent to the jurisdiction of federal district court for the judicial district in which your address is located, or if your address is outside of the U.S., for any judicial district in which the service provider may be found; and that you will accept service of process from the complainant.</li>
                                        </ul>
                                        <p>Notices of the foregoing copyright issues should be sent as follows:</p>
                                        <p>By mail:</p>
                                        <p>Level Capital, LLC <br />
                                            11250 Kirkland Way <br />
                                            Suite 100 <br />
                                            Kirkland, WA 98033 <br />
                                            United States
                                        </p>
                                        <p>By e-mail: <Link href="mailto:counsel@levelcapital.com" passHref><span className="lcHyperlink">counsel@levelcapital.com</span></Link></p>
                                        <p>If you give notice of copyright infringement by e-mail, an agent may begin investigating the alleged copyright infringement; however, we must receive your signed statement by mail or as an attachment to your e-mail before we are required to take any action. This information should not be construed as legal advice. We recommend you seek independent legal counsel before filing a notification or counter-notification. For further information about the DMCA, please visit the website of the United States Copyright Office at: http://www.copyright.gov/.</p>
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
DMCA.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}