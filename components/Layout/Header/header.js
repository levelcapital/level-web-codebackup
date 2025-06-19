import Image from 'next/image'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Container, Nav} from "react-bootstrap";
import classNames from "classnames";
import styles from './header.module.scss';
import {useState} from 'react';
import { useRouter } from "next/router";
import Head from 'next/head'; // LT-21092
import Script from 'next/script'; // LT-21092

export default function Header({ children }) { 
    const router = useRouter();      
    return (
        <header className={classNames(styles.lcMainHeader, "sticky-top")}>
            <Head></Head>
            <Script id="gtm" strategy="afterInteractive">
                {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager) */}
                {`
                    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','GTM-MQX6MXMB');
                `}
                {/* End Google Tag Manager */}
            </Script>
            <body>
            {/* Added the below script by Ashwani for LT-21092 (Google Tag Manager (noscript)) */}
            <noscript
                dangerouslySetInnerHTML={{
                __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MQX6MXMB" height="0" width="0" style="display:none;visibility:hidden"/>`,
                }}
            />
            {/* End Google Tag Manager (noscript) */} 
                <Container className={classNames(styles.maxWidth100, "position-relative")}>
                    <Navbar collapseOnSelect expand="lg" variant="dark" className={classNames(styles.maxWidth100, "lcNav", "container")}>
                        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                        <Navbar.Brand href="/"><Image src="/assets/images/LC-TM_logo.png" alt="Level Capital" width={146} height={65} /></Navbar.Brand>
                        <Navbar.Collapse id="responsive-navbar-nav">
                            <Nav className="me-auto">
                            <Nav.Link className={router.pathname == "/our-loans" ? "active-link" : ""} href="/our-loans">Our Loans</Nav.Link>                     
                            <Nav.Link className={router.pathname == "/your-team" ? "active-link" : ""} href="/your-team">Your Team</Nav.Link>
                            <Nav.Link href="https://leveltech.my.site.com/elevate/s/getstarted" target="_blank">Builder Application</Nav.Link>
                            <Nav.Link href="https://leveltech.my.site.com/elevate/s/ws-get-started" target="_blank">Broker Portal</Nav.Link>
                            <Nav.Link href="https://leveltech.my.site.com/elevate/s/login/" target="_blank">Elevate Login</Nav.Link>
                            <Nav.Link className={router.pathname == "/contact" ? "active-link" : ""} href="/contact">Contact</Nav.Link>
                            
                            {/* Added by Ashwani for LT-18678 */ }
                            <Nav.Link className={router.pathname == "/about-us" ? "active-link" : ""} href="/about-us">About Us</Nav.Link>    
                            </Nav>
                        </Navbar.Collapse>
                    </Navbar>
                </Container>       
            </body>        
        </header>
    )
}