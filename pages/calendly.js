import Head from 'next/head'
import Image from 'next/image'
import Script from 'next/script'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"


export default function Calendly() {
    return (
        <>
            <Head>
                <title>Calendly</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />
               
            </Head>
            <main className="main">
                <h2>Calendly</h2>
                {/* Calendly inline widget begin  */}
                <div className="calendly-inline-widget" data-url="https://calendly.com/sarath-levelcapital/30min?text_color=000000&primary_color=1a1a1a" ></div>
                <Script  src="https://assets.calendly.com/assets/external/widget.js" async></Script>
                {/* Calendly inline widget end  */}
            </main>
        </>
    )
}

Calendly.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}