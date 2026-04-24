import Head from 'next/head'
import Script from 'next/script'
import Link from 'next/link'
import Header from "../components/Layout/Header/header"
import Footer from "../components/Layout/Footer/footer"
import { useEffect, useState } from "react" // Added the useState import by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
import { useRouter } from "next/router"

export default function Custom404() {
    const router = useRouter()

    // Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable.
    const [currentUrl, setCurrentUrl] = useState('');
    useEffect(() => {
      router.replace("/")
      // This only runs in the browser, resolving the 'window is not defined' error
      setCurrentUrl(window.location.href);
    }, []);
    const DOMAIN_URL = (currentUrl.includes(process.env.NEXT_PUBLIC__ORG_NAME) ? process.env.NEXT_PUBLIC_STAGE_URL : process.env.NEXT_PUBLIC_PRODUCTION_URL);

    return (
        <>
            <Head>
                <title>404 | Page not found</title>
                <meta name="description" content="Level Capital Your Private Portfolio Lender" />
                {/* Added the below line by Ashwani for LT-22860 to set the canonical link dynamically based on environment variable. */}
                <link rel="canonical" href={`${DOMAIN_URL}/404/`} /> 
            </Head>
            <Script id="gtm" strategy="afterInteractive">
                {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) */}
                {/* update the GTM Number from GTM-MQX6MXMB to GTM-KDTF3ND in below code by Ashwani for LT-21328 */}
                {`
                    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','GTM-KDTF3ND'); 
                `}
                {/* End Google Tag Manager */}
            </Script>

            <body>
                {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) (Google Tag Manager (noscript)) */}
                {/* update the GTM Number from GTM-MQX6MXMB to GTM-KDTF3ND in below code by Ashwani for LT-21328 */}
                <noscript
                    dangerouslySetInnerHTML={{
                    __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KDTF3ND" height="0" width="0" style="display:none;visibility:hidden"/>`,
                    }}
                />
                {/* End Google Tag Manager (noscript) */}
                <main className="main justify-content-center custom404">               
                <h2> <label> 404 </label>  THIS PAGE COULD NOT BE FOUND. </h2>   
                <p>Redirecting to <Link href="/" passHref><span className="lcHyperlink">Home Page</span></Link>.</p>            
                </main>        
            </body>
                 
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