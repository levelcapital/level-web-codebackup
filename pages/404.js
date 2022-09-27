import Head from 'next/head'
import Script from 'next/script'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"


export default function Custom404() {
    return (
        <>
            <Head>
                <title>404 | Page not found</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />               
            </Head>
            <main className="main justify-content-center custom404">               
               <h2> <label> 404 </label>  THIS PAGE COULD NOT BE FOUND. </h2>   
               <p>Redirecting to <Link href="/"><span className="lcHyperlink">Home Page</span></Link>.</p>            
            </main>
            <Script id="redirect">
                {`
                    document.location.href="/";
                `}
            </Script>
        </>
    )
}

Custom404.getLayout = function getLayout(page) {
    return (
        <section>
            <Header />
            {page}
            <Footer />
        </section>
    )
}