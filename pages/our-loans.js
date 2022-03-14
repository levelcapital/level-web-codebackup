import Head from 'next/head'
import Image from 'next/image'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"

export default function OurLoans() {
    return (
        <>
            <Head>
                <title>Our Loans</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />               
            </Head>
            <main className="main">
              <h2>Our Loans</h2>
            </main>
        </>
    )
}

OurLoans.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}