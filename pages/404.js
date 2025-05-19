import Head from 'next/head'
import Script from 'next/script'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"
import { useEffect } from "react"
import { useRouter } from "next/router"


export default function Custom404() {
    const router = useRouter()

    useEffect(() => {
      router.replace("/")
    })
    return (
        <>
            <Head>
                <title>404 | Page not found</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />               
            </Head>
            <main className="main justify-content-center custom404">               
               <h2> <label> 404 </label>  THIS PAGE COULD NOT BE FOUND.  </h2>   
               <p>Redirecting to <Link href="/" passHref><span className="lcHyperlink">Home Page</span></Link>.</p>            
            </main>      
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