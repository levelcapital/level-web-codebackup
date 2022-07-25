import Image from 'next/image'
import { Container, Button } from "react-bootstrap";
import styles from './heroBanner.module.scss'
import headerBannerImg from '../../../public/assets/images/subPageHeaderBanner.png'

export default function Header({ children }) {
    return (
        <section className={styles.lcHeaderBannerSection}>
            <Image src={headerBannerImg} className="img-fluid" alt="Level Capital" width={1920} height={400} />
            <Container className={styles.lcOverlayContent}>
                <div className={styles.lcHeroBannerCaption}>
                    <h3>Construction Loans for <br /> Home Builders</h3>
                    <div className={styles.lcButtonRow}>
                        <Button size="lg" href="#" className="lc-primaryBtn text-uppercase" variant="dark">Schedule A Consultation</Button>{' '}
                        <Button size="lg" href="https://levelcapital.force.com/elevate/s/getstarted" target="_blank" className="lc-primaryBtn text-uppercase mx-4" variant="dark">Apply Now</Button>{' '}
                    </div>
                </div>
            </Container>
        </section>
    )
}