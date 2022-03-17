import Head from 'next/head'
import Image from 'next/image'
import Button from 'react-bootstrap/Button'
import Tabs from 'react-bootstrap/Tabs'
import Tab from 'react-bootstrap/Tab'
import classNames from "classnames";
import styles from '../styles/Home.module.scss'
import Header from '../components/Layout/Header/header';
import Footer from '../components/Layout/Footer/footer';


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
            <div className={styles.lcConsultationForm}>
              <h4>Schedule a Consultation</h4>
            
            </div>
          </div>
        </section>
        {/* Hero Banner with Form end   */}


        <section className="container lcTabView">
          <Tabs defaultActiveKey="home" className="my-4">
            <Tab eventKey="vertical" title="Vertical Construction Loan">
              Test 1
            </Tab>
            <Tab eventKey="la" title="Lot Acquisition Loans">
              Test 2
            </Tab>
            <Tab eventKey="btoc" title="Bridge To Construction Loans">
              Test 3
            </Tab>
            <Tab eventKey="mfv" title="Multi-Family Vertical Construction Loans">
              Test 4
            </Tab>
          </Tabs>
        </section>
      </main>
      <Footer />
    </div>
  )
}
