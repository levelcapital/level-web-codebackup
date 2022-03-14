import Head from 'next/head'
import Image from 'next/image'
import Button from 'react-bootstrap/Button'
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
        <section className={styles.lcHeroBannerSection}>
          <Image src="/assets/images/Level-Capital-Hero-Banner.png" className="img-fluid" alt="Level Capital" width={1920} height={873} />
          <div className="container">
            <div className={styles.lcHeroBannerCaption}>
              <h3>Construction Loan for Home Builders</h3>
              <Button size="lg" className="lc-primaryBtn" variant="dark">Apply Now</Button>{' '}
            </div>
           
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
