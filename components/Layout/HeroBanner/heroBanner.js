import Image from 'next/image'
import { Container, Button, Modal } from "react-bootstrap";
import styles from './heroBanner.module.scss'
import headerBannerImg from '../../../public/assets/images/subPageHeaderBanner.png'
import { useState } from 'react';
import ConsultationForm from "../ConsultationForm/consultationForm"
import Head from 'next/head'; // LT-21092
import Script from 'next/script'; // LT-21092

export default function Header({ children }) {
    const [modalShow, setModalShow] = useState(false);
    return (
        <section className={styles.lcHeaderBannerSection}>
            <Head></Head>
            <Script id="gtm" strategy="afterInteractive">
                {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) */}
                {`
                    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','GTM-MQX6MXMB');
                `}
                {/* End Google Tag Manager */}
            </Script>
            <body>
                {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager (noscript)) */}
                <noscript
                    dangerouslySetInnerHTML={{
                    __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MQX6MXMB" height="0" width="0" style="display:none;visibility:hidden"/>`,
                    }}
                />
                {/* End Google Tag Manager (noscript) */} 
                <Image src={headerBannerImg} className="img-fluid" alt="Level Capital" layout="responsive" width={1920} height={400} />
                <Container className={styles.lcOverlayContent}>
                    <div className={styles.lcHeroBannerCaption}>
                        <h3>Construction Loans for <br /> Home Builders</h3>
                        <div className={styles.lcButtonRow}>
                            <Button onClick={() => setModalShow(true)} size="lg" className="lc-primaryBtn text-uppercase" variant="dark">REQUEST A CONSULTATION</Button>{' '}

                            {/* comment the below line by Ashwani for LT-21132 */}
                            {/* <Button size="lg" href="https://levelcapital.force.com/elevate/s/getstarted" target="_blank" className="lc-primaryBtn text-uppercase mx-4" variant="dark">Apply Now</Button>{' '} */}

                            {/* update the href tag value by Ashwani because force.com is deprecated now for LT-21132 */}
                            <Button size="lg" href="https://leveltech.my.site.com/elevate/s/getstarted" target="_blank" className="lc-primaryBtn text-uppercase mx-4" variant="dark">Apply Now</Button>{' '}
                        </div>
                        <MoreInfoModal
                            show={modalShow}
                            onHide={() => setModalShow(false)}
                        />
                    </div>
                </Container>     
            </body>
            
        </section>
    )
}
function MoreInfoModal(props) {
    return (
        <Modal
            {...props}
            size="md"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            className="lcCustomModal lcConsultingFormModal"
        >
            <Modal.Header closeButton>
                
            </Modal.Header>
            <Modal.Body>             
               <ConsultationForm />
            </Modal.Body>
          
        </Modal>
    );
}