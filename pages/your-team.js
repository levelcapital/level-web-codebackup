import Head from 'next/head'
import Image from 'next/image'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"

export default function YourTeam (){
    return (
        <>
            <Head>
                <title>Your Team</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />               
            </Head>
            <main className="main">
              <h2>Your Team</h2>
            </main>
        </>
    )
}
YourTeam.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}