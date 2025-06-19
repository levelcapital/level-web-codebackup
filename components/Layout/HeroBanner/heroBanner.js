import Image from 'next/image'
import { Container, Button, Modal } from "react-bootstrap";
import styles from './heroBanner.module.scss'
import headerBannerImg from '../../../public/assets/images/subPageHeaderBanner.png'
import { useState } from 'react';
import ConsultationForm from "../ConsultationForm/consultationForm"

export default function Header({ children }) {
    const [modalShow, setModalShow] = useState(false);
    return (
        <section className={styles.lcHeaderBannerSection}>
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