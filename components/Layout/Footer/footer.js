import { Container } from "react-bootstrap";
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from "next/router";

export default function Footer(){
  const router = useRouter();  
    return(
        <footer className="footer lcSectionSpacer">
          <Container className="d-flex justify-content-between flex-wrap">
            <section className="lc-footInfo">
              <div className="lc-addressInfo">
                <p className="lc-companyName">Level Capital, LLC</p>
                <p className="lc-companyLocation">11250 Kirkland Way Suite 100 Kirkland, WA 98033</p>

                {/* Updated the Office in below line by Ashwani for LT-22135 */}
                <p className="lc-contactNo">Office: 425-406-2277</p>
                
                {/* Added the below Sales contact number line by Ashwani for LT-22135 */}
                {/* Comment the below line by Ashwani for LT-22651 */}
                {/* <p className="lc-contactNo">Sales: 206-229-4567</p> */}
                {/* Update the Sales: 206-229-4567 Phone Number to 425-216-6790 by Ashwani for LT-22651 */}
                <p className="lc-contactNo">Sales: 425-216-6790</p>
              </div>
              <div className="lc-footerLinks mb-0">
                <ul>
                  <li className={router.pathname == "/" ? "active-link" : ""}><Link href="/"><a>Home</a></Link></li>
                  <li className={router.pathname == "/our-loans" ? "active-link" : ""}><Link href="/our-loans"><a>Our Loans</a></Link></li>
                  <li className={router.pathname == "/your-team" ? "active-link" : ""}><Link href="/your-team"><a>Your Team</a></Link></li>
                  <li><Link href="https://leveltech.my.site.com/elevate/s/getstarted" target="_blank"><a>Builder Application</a></Link></li>
                  <li><Link href="https://leveltech.my.site.com/elevate/s/ws-get-started" target="_blank"><a>Broker Portal</a></Link></li>
                  <li><Link href="https://leveltech.my.site.com/elevate/s/login/" target="_blank"><a>Elevate Login</a></Link></li>
                  <li className={router.pathname == "/contact" ? "active-link" : ""}><Link href="/contact"><a>Contact</a></Link></li>

                  {/* Added by Ashwani for LT-18678 */ }
                  <li className={router.pathname == "/about-us" ? "active-link" : ""}><Link href="/about-us"><a>About Us</a></Link></li>
                </ul>
              
                <ul>
                  <li className={router.pathname == "/website-terms-of-use" ? "active-link" : ""}><Link href="/website-terms-of-use"><a>Terms of Use </a></Link></li>
                  <li className={router.pathname == "/privacy-policy" ? "active-link" : ""}><Link href="/privacy-policy"><a>Privacy Policy</a></Link></li>
                  <li className={router.pathname == "/dmca" ? "active-link" : ""}><Link href="/dmca"><a>DMCA </a></Link></li>
                  <li>NMLS 1916531</li>
                </ul>
              </div>
            </section>
            <section className="lc-socialLinks my-3">
              <ul>
                <li><Link href="https://www.facebook.com/levelcapital/?ref=bookmarks">
                  <a target="_blank"><Image src="/assets/images/Facebook.png" title="facebook" alt="Facebook Level Capital" width={60} height={60} /></a>
                </Link>
                </li>           
                <li><Link href="https://www.instagram.com/levelcapital_ig/">
                  <a target="_blank"><Image src="/assets/images/Instagram.png" title="Instagram" alt="Instagram Level Capital" width={60} height={60} /></a>
                </Link>
                </li>
                <li><Link href="https://www.linkedin.com/company/level-capital-llc/">
                  <a target="_blank"><Image src="/assets/images/Linkedin.png" title="Linked In" alt="Linked In Level Capital" width={60} height={60} /></a>
                </Link>
                </li>
              </ul>
              <section className="text-center">
                      <Image src="/assets/images/nahb-logo.png" alt="Level Capital" width={98} height={68} />
                  </section>
            </section>
          </Container>      
      </footer>
    );
}