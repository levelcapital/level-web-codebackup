import { Container } from "react-bootstrap";
import Link from 'next/link'
import Image from 'next/image'
import styles from './footer.module.scss'

export default function Footer(){
    return(
        <footer className="footer">
        <Container className="d-flex justify-content-between flex-wrap">
          <section className="lc-footInfo">
            <div className="lc-addressInfo">
              <p className="lc-companyName">Level Capital, LLC</p>
              <p className="lc-companyLocation">11250 Kirkland Way Suite 100 Kirkland, WA 98033</p>
            </div>
            <div className="lc-footerLinks my-5 mb-0">
              <p className="lc-contactNo">425-406-2277</p>
              <p>LOAN OPTIONS and LEGAL</p>
              <ul>
                <li><Link href="/"><a>Home</a></Link></li>
                <li><Link href="/our-loans"><a>Our Loans</a></Link></li>
                <li><Link href="/your-team"><a>Your Team</a></Link></li>
                <li><Link href="https://levelcapital.force.com/elevate/s/getstarted" target="_blank"><a>Builder Application</a></Link></li>
                <li><Link href="https://levelcapital.force.com/elevate/s/ws-get-started" target="_blank"><a>Broker Login</a></Link></li>
                <li><Link href="https://levelcapital.force.com/elevate/s/login/" target="_blank"><a>Elevate Portal</a></Link></li>
                <li><Link href="/contact"><a>Contact</a></Link></li>
              </ul>
              <ul>
                <li><Link href="/our-loans#vertical-construction-loan"><a>Vertical Construction Loan</a></Link></li>
                <li><Link href="/our-loans#bridge-construction-loan"><a>Bridge To Construction Loan </a></Link></li>
                <li><Link href="/our-loans#lot-acquisition-loan"><a>Lot Acquisition Loan </a></Link></li>
                <li><Link href="/our-loans#multi-family-loan"><a>Multi-Family Vertical Construction Loans</a></Link></li>
              </ul>
              <ul>
                <li><Link href="/website-terms-of-use"><a>Terms of Use </a></Link></li>
                <li><Link href="/privacy-policy"><a>Privacy Policy</a></Link></li>
                <li><Link href="/dmca"><a>DMCA </a></Link></li>
                <li><Link href="#"><a>NMLS 1916531</a></Link></li>
              </ul>
            </div>
          </section>
          <section className="lc-socialLinks my-3">
            <ul>
              <li><Link href="https://www.facebook.com/levelcapital/?ref=bookmarks" target="_blank">
                <a><Image src="/assets/images/fb.jpg" alt="Level Capital" width={30} height={30} /></a>
              </Link>
              </li>
              <li><Link href="https://twitter.com/LevelCapital" target="_blank">
                <a><Image src="/assets/images/twitter.jpg" alt="Level Capital" width={30} height={30} /></a>
              </Link>
              </li>
              <li><Link href="https://www.instagram.com/levelcapital_ig/" target="_blank">
                <a><Image src="/assets/images/instagram.jpg" alt="Level Capital" width={30} height={30} /></a>
              </Link>
              </li>
              <li><Link href="https://www.facebook.com/levelcapital/?ref=bookmarks" target="_blank">
                <a><Image src="/assets/images/linkedIn.jpg" alt="Level Capital" width={30} height={30} /></a>
              </Link>
              </li>
            </ul>
          </section>
        </Container>
      </footer>
    );
}