import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '/favicon.png';
import LogoText from '/logoText.png';
import Marker from '../assets/marker.png';
import Pic1 from '../assets/pic1.svg';
import Pic2 from '../assets/pic2.svg';
import Pic3 from '../assets/pic3.svg';
import Pic4 from '../assets/pic4.svg';
import Pic5 from '../assets/pic5.svg';
import Pic6 from '../assets/pic6.svg';
import Pic7 from '../assets/pic7.svg';
import Pic8 from '../assets/Pic8.svg';
import Pic9 from '../assets/Pic9.svg';
import FaBook from '../assets/facebook.svg';
import Insta from '../assets/instagram.svg';
import x from '../assets/x.svg';
// import In from '../assets/linkedIn.svg';
// import Yt from '../assets/youtube.svg';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';
import lightWFlow from '../assets/Webflow/WebflowLight.svg';
import darkWFlow from '../assets/Webflow/WebflowDark.svg';
import styles from '../styles/LandingPage.module.css';
import { title } from '../hooks/title';

function LandingPage() {
  const isLoggedIn = localStorage.getItem('user')
  const [ isOpen, setIsOpen ] = useState(false)
  const [ isROpen, setIsROpen ] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isDark } = useTheme()
  const dropdownRef = useRef(null)
  const dropdownRRef = useRef(null)
  const dropdownBtnRef = useRef(null)
  const headerRef = useRef(null)
  const mobileMenuRef = useRef(null)

  title("Function")
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && dropdownBtnRef.current && !dropdownBtnRef.current.contains(event.target) && headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    function handleRClickOutside(event) {
      if (dropdownRRef.current && !dropdownRRef.current.contains(event.target) && dropdownBtnRef.current && !dropdownBtnRef.current.contains(event.target) && headerRef.current && !headerRef.current.contains(event.target)) {
        setIsROpen(false)
      }
    }
    function handleMClickOutside(event) {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && dropdownBtnRef.current && !dropdownBtnRef.current.contains(event.target) && headerRef.current && !headerRef.current.contains(event.target)) {
        setIsROpen(false)
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    function handleRKeyDown(event) {
      if (event.key === 'Escape' && isROpen) {
        setIsROpen(false)
      }
    }
    function handleMKeyDown(event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
      }
    }
    
    // Add event listener when dropdown is open
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }
    if (isROpen) {
      document.addEventListener('mousedown', handleRClickOutside)
      document.addEventListener('keydown', handleRKeyDown)
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleMClickOutside)
      document.addEventListener('keydown', handleMKeyDown)
    }
    
    // Cleanup event listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleRClickOutside)
      document.removeEventListener('keydown', handleRKeyDown)
      document.removeEventListener('mousedown', handleMClickOutside)
      document.removeEventListener('keydown', handleMKeyDown)
    }
  }, [isOpen, isROpen, menuOpen])

  const toggleDropdown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsOpen(!isOpen)
  }
  const mobileRRemove = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsROpen(!isROpen)
  }
  return (
    <>
      <header ref={headerRef} className={styles.header}>
        <div className={styles.top}>
          <div className={styles.leftTop}>
            <div style={{ display: 'flex' }}>
              <a href="/">
                <img src={Logo} alt="Swiss Bank Logo" />
                <img src={LogoText} alt="Swiss Bank Logo" style={{ scale: 0.8 }} />
              </a>
            </div>
            <nav>
              <ul>
                <li>
                  <Link to="/about">About us</Link>
                </li>
                <li>
                  <Link to="/services">Services</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li>
                  <Link ref={dropdownBtnRef} style={{ display: 'flex', alignItems: 'center', textAlign: 'center' }} onClick={toggleDropdown} to='#'>
                    Resources
                    <svg 
                      className={`${styles.arrow} ${isOpen ? styles.arrowUp : ''}`}
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="#0a0402" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className={styles.rightTop}>
            <ThemeToggle/>
            {isLoggedIn ? <Link to='/login'>Dashboard</Link> 
            : <>
                <Link to='/login'>Sign In</Link>
                <Link to='/register' className={styles.reg}>Register</Link>
              </>}
            <button onClick={() => setMenuOpen(!menuOpen)} className={styles.mobileMenu}>
              <div>
                {menuOpen ?
                  <svg
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <line x1="1" y1="1" x2="24" y2="24" />
                    <line x1="1" y1="24" x2="24" y2="1" />
                  </svg>
                :
                <>
                  <div></div>
                  <div></div>
                  <div></div>
                </>
                }
              </div>
            </button>
          </div>
        </div>
        { menuOpen && (
          <>
            <nav className={styles.leftTopM} ref={mobileMenuRef}>
              <ul>
                <li>
                  <Link to="/about">About us</Link>
                </li>
                <li>
                  <Link to="/services">Services</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li>
                  <Link ref={dropdownBtnRef} style={{ display: 'flex', alignItems: 'center', textAlign: 'center' }} onClick={mobileRRemove} to='#'>
                    Resources
                    <svg 
                      className={`${styles.arrow} ${isROpen ? styles.arrowUp : ''}`}
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="#0a0402" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Link>
                </li>
              </ul>
              { isROpen && (
                <div className={`${styles.dropDown} ${isROpen ? styles.dropDownEffect : ''}`} ref={dropdownRRef}>
                  <div className={styles.columns}>
                    <h3>Getting started</h3>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Open account</h2>
                        <p>Start banking in minutes with our app</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Mobile banking</h2>
                        <p>Manage money from anywhere anytime</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Our platform</h2>
                        <p>Built for speed and security</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Security features</h2>
                        <p>Your funds protected always</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.columns}>
                    <h3>Banking essentials</h3>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Accounts</h2>
                        <p>Choose the right account for you</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Transfers</h2>
                        <p>Send money fast and easy</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Payments</h2>
                        <p>Pay bills without the hassle</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Savings</h2>
                        <p>Grow your money over time</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.columns}>
                    <h3>Learn more</h3>
                    <div className={styles.options}>
                      <img src={Marker} alt=">" />
                      <div>
                        <h2>Digital banking</h2>
                        <p>Everything you need in one place</p>
                      </div>
                    </div>
                    <div className={styles.options}>
                        <img src={Marker} alt=">" />
                        <div>
                          <h2>Insights</h2>
                          <p>Track spending and save smarter</p>
                        </div>
                    </div>
                    <div className={styles.options}>
                        <img src={Marker} alt=">" />
                        <div>
                          <h2>Support</h2>
                          <p>Help when you need it most</p>
                        </div>
                    </div>
                    <div className={styles.options}>
                        <img src={Marker} alt=">" />
                        <div>
                          <h2>Contact us</h2>
                          <p>Reach our team anytime</p>
                        </div>
                    </div>
                  </div>
                </div>
              )}
              <div className={styles.rightTop}>
                {isLoggedIn ? <Link to='/login'>Dashboard</Link> 
                : <>
                    <Link to='/login'>Sign In</Link>
                    <Link to='/register' className={styles.reg}>Register</Link>
                  </>}
              </div>
            </nav>
          </>)}
        { isOpen && (
          <div className={`${styles.dropDown} ${isOpen ? styles.dropDownEffect : ''}`} ref={dropdownRef}>
            <div className={styles.columns}>
              <h3>Getting started</h3>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Open account</h2>
                  <p>Start banking in minutes with our app</p>
                </div>
              </div>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Mobile banking</h2>
                  <p>Manage money from anywhere anytime</p>
                </div>
              </div>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Our platform</h2>
                  <p>Built for speed and security</p>
                </div>
              </div>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Security features</h2>
                  <p>Your funds protected always</p>
                </div>
              </div>
            </div>
            <div className={styles.columns}>
              <h3>Banking essentials</h3>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Accounts</h2>
                  <p>Choose the right account for you</p>
                </div>
              </div>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Transfers</h2>
                  <p>Send money fast and easy</p>
                </div>
              </div>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Payments</h2>
                  <p>Pay bills without the hassle</p>
                </div>
              </div>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Savings</h2>
                  <p>Grow your money over time</p>
                </div>
              </div>
            </div>
            <div className={styles.columns}>
              <h3>Learn more</h3>
              <div className={styles.options}>
                <img src={Marker} alt=">" />
                <div>
                  <h2>Digital banking</h2>
                  <p>Everything you need in one place</p>
                </div>
              </div>
              <div className={styles.options}>
                  <img src={Marker} alt=">" />
                  <div>
                    <h2>Insights</h2>
                    <p>Track spending and save smarter</p>
                  </div>
              </div>
              <div className={styles.options}>
                  <img src={Marker} alt=">" />
                  <div>
                    <h2>Support</h2>
                    <p>Help when you need it most</p>
                  </div>
              </div>
              <div className={styles.options}>
                  <img src={Marker} alt=">" />
                  <div>
                    <h2>Contact us</h2>
                    <p>Reach our team anytime</p>
                  </div>
              </div>
            </div>
          </div>
        )}
      </header>
      <section className={styles.intro}>
        <div className={styles.container}>
          <div className={styles.structure}>
            <div>
              <h2>Banking that moves with you</h2>
              <p>Manage your money from anywhere. Swiss International Bank puts your finances in your pocket with a mobile-first platform built for the modern world.</p>
            </div>
            <div className={styles.btns}>
              <Link className={styles.reg} to={'/login'}>Get started</Link>
              <Link to='/about'>Learn more</Link>
            </div>
          </div>
          <img src={Pic1} alt="" />
        </div>
      </section>
      <section className={styles.features}>
        <div className={styles.topF}>
          <h3>Features</h3>
          <h1>What make us different</h1>
          <p>Bank with complete control from you phone, anytime and anywhere you need it.</p>
        </div>
        <div className={styles.bottomF}>
          <div className={styles.first}>
            <div className={styles.text}>
              <h3>Security</h3>
              <h2>Secure mobile banking</h2>
              <p>Your money stays protected with military-grade encryption and biometric authentication.</p>
              <Link to={'/about'}>
                Learn
                <svg 
                    className={styles.arrow}
                    width="14" 
                    height="14" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="#0a0402" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="10 5 16 13 10 20" />
                  </svg>
              </Link>
            </div>
            <img src={Pic2} alt="" />
          </div>
          <div className={styles.second}>
            <div className={styles.texts}>
              <h3>Transfers</h3>
              <h2>Instant transfers</h2>
              <p>Send money across borders in seconds without waiting for traditional banking delays.</p>
              <Link to={'/about'}>
                Learn
                <svg 
                    className={styles.arrow}
                    width="14" 
                    height="14" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="#0a0402" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="10 5 16 13 10 20" />
                  </svg>
              </Link>
            </div>
            <img src={Pic3} alt="" />
          </div>
          <div className={styles.second}>
            <div className={styles.texts}>
              <h3>Access</h3>
              <h2>Global access</h2>
              <p>Manage your accounts from any country with full functionality at your fingertips.</p>
              <Link to={'/about'}>
                Learn
                <svg 
                    className={styles.arrow}
                    width="14" 
                    height="14" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="#0a0402" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="10 5 16 13 10 20" />
                  </svg>
              </Link>
            </div>
            <img src={Pic4} alt="" />
          </div>
        </div>
      </section>
      <section className={styles.growth}>
        <div className={styles.topG}>
          <div className={styles.topGLeft}>
            <h2>Growth</h2>
            <h1>Numbers that speak for themselves</h1>
          </div>
          <div className={styles.topGRight}>
            <p>Swiss International Bank has grown rapidly because people trust us with their money. Our customers move millions everyday through a platform designed for simplicity and speed.</p>
            <Link to={isLoggedIn ? '/home' : '/login'}>Explore</Link>
          </div>
        </div>
        <div className={styles.bottomG}>
          <div className={styles.first}>
            <h1>500K</h1>
            <h4>Active users worldwide</h4>
          </div>
          <div className={styles.second}>
            <div className={styles.image}>
              <img src={Pic5} alt="" />
            </div>
            <div className={styles.text}>
              <h1>2.3B</h1>
              <h4>Transactions processed</h4>
            </div>
          </div>
          <div className={styles.second}>
            <div className={styles.text}>
              <h1>4.8</h1>
              <h4>App store rating</h4>
            </div>
            <div className={styles.image}>
              <img src={Pic6} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className={styles.steps}>
        <div className={styles.step}>
          <div className={styles.one}>
            <header className={styles.head}>
              <h3>01</h3>
              <h2>Real control</h2>
            </header>
            <div className={styles.main}>
              <div className={styles.text}>
                <h3>Control</h3>
                <h1>You decide how your money moves</h1>
                <p>Set spending limits, freeze cards instantly, and monitor every transaction in real time. No waiting for customer service. No bureaucracy.</p>
                <div className={styles.btns}>
                  <Link className={styles.reg} to={isLoggedIn ? '/home' : '/login'}>Discover</Link>
                  <Link to={'/about'}>
                    Learn
                    <svg 
                      className={styles.arrow}
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="10 5 16 13 10 20" />
                    </svg>
                  </Link>
                </div>
              </div>
              <img src={Pic7} alt="" />
            </div>
          </div>
          <div className={styles.one}>
            <header className={styles.head}>
              <h3>02</h3>
              <h2>No fees</h2>
            </header>
            <div className={styles.main}>
              <div className={styles.text}>
                <h3>Savings</h3>
                <h1>Banking without the hidden charges</h1>
                <p>We built this bank to be honest. No surprise fees, no minimum balances, no tricks. You keep what you earn.</p>
                <div className={styles.btns}>
                  <Link className={styles.reg} to={isLoggedIn ? '/home' : '/login'}>Discover</Link>
                  <Link to={'/about'}>
                    Learn
                    <svg 
                      className={styles.arrow}
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="10 5 16 13 10 20" />
                    </svg>
                  </Link>
                </div>
              </div>
              <img src={Pic7} alt="" />
            </div>
          </div>
          <div className={styles.one}>
            <header className={styles.head}>
              <h3>03</h3>
              <h2>Fast setup</h2>
            </header>
            <div className={styles.main}>
              <div className={styles.text}>
                <h3>Speed</h3>
                <h1>Open an account in minutes</h1>
                <p>No paperwork. No waiting. Download the app, verify your identity, and start banking immediately. It's that simple.</p>
                <div className={styles.btns}>
                  <Link className={styles.reg} to={isLoggedIn ? '/home' : '/login'}>Discover</Link>
                  <Link to={'/about'}>
                    Learn
                    <svg 
                      className={styles.arrow}
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="10 5 16 13 10 20" />
                    </svg>
                  </Link>
                </div>
              </div>
              <img src={Pic7} alt="" />
            </div>
          </div>
          <div className={styles.one}>
            <header className={styles.head}>
              <h3>04</h3>
              <h2>Customer service</h2>
            </header>
            <div className={styles.main}>
              <div className={styles.text}>
                <h3>Support</h3>
                <h1>Help when you need it most</h1>
                <p>Our team works around the clock to answer your question and solve problems. Banking never sleeps, and neither do we.</p>
                <div className={styles.btns}>
                  <Link className={styles.reg} to={isLoggedIn ? '/home' : '/login'}>Discover</Link>
                  <Link to={'/about'}>
                    Learn
                    <svg 
                      className={styles.arrow}
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="10 5 16 13 10 20" />
                    </svg>
                  </Link>
                </div>
              </div>
              <img src={Pic7} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className={styles.ratings}>
        <img src={Pic7} alt="" />
        <div className={styles.review}>
          <h1>"I switched to Swiss International Bank and never looked back. The app is clean, fast, and I actually understand what's happening with my money."</h1>
          <div className={styles.cred}>
            <div className={styles.name}>
              <h3>Maria Rossi</h3>
              <p>Entrepreneur, Milan</p>
            </div>
            <hr />
            <img src={isDark ? lightWFlow : darkWFlow} alt="" />
          </div>
        </div>
      </section>
      <section className={styles.start}>
        <div className={styles.top}>
          <h1>Start banking today</h1>
          <p>Join thousands of users who've taken control of their finances with Swiss International Bank.</p>
          <div>
            <Link className={styles.reg} to='/login'>Login</Link>
            <Link to='/about'>Learn more</Link>
          </div>
        </div>
        <img src={Pic8} alt="" />
      </section>
      <section className={styles.loop}>
        <div className={styles.top}>
          <h1>Stay in the loop</h1>
          <p>Get banking tips and product updates delivered straight to your inbox.</p>
          <div>
            <input type="text" placeholder='Enter your email' />
            <button id="subscribe" className={styles.reg}>Subscribe</button>
          </div>
          <small>We respect your privacy. Unsubscribe anytime from any email.</small>
        </div>
        <img src={Pic9} alt="" />
      </section>
      <footer>
        <div className={styles.main}>
          <div className={styles.one}>
            <img src={Logo} alt="" />
            <p>Stay informed with Swiss International Bank updates.</p>
            <div className={styles.form}>
              <input type="text" placeholder='Email address' />
              <button id="subscribe">Subscribe</button>
            </div>
            <small>By subscribing you agree to our <Link to={'/privacy-policy'}><small>Privacy Policy</small></Link> and consent to receive updates.</small>
          </div>
          <div className={styles.two}>
            <div className={styles.linkList}>
              <h3>Company</h3>
              <ul>
                <li><Link to='/about'>About us</Link></li>
                <li><Link to='/services'>Services</Link></li>
                <li><Link to='/blog'>Blog</Link></li>
                <li><Link to='/contact'>Contact</Link></li>
                <li><Link to='/careers'>Careers</Link></li>
              </ul>
            </div>
            <div className={styles.linkList}>
              <h3>Support</h3>
              <ul>
                <li><Link to='/help'>Help center</Link></li>
                <li><Link to='/faq'>FAQ</Link></li>
                <li><Link to='/security'>Security</Link></li>
                <li><Link to='/status'>Status</Link></li>
                <li><Link to='/documentation'>Documentation</Link></li>
              </ul>
            </div>
            <div className={styles.linkList}>
              <h3>Company</h3>
              <ul>
                <li>
                  <Link to='https://www.facebook.com'>
                    {/* <img src={FaBook} alt="" /> */}
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link to='/https://www.instagram.com'>
                    {/* <img src={Insta} alt="" /> */}
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link to='https://www.x.com'>
                    {/* <img src={x} alt="" /> */}
                    X
                  </Link>
                </li>
                <li>
                  <Link to='https://www.linkedin.com'>
                    {/* <img src={In} alt="" /> */}
                    LinkedIn
                  </Link>
                </li>
                <li>
                  <Link to='https://www.youtube.com'>
                    {/* <img src={Yt} alt="" /> */}
                    YouTube
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.foot}>
          <p>© 2026 Swiss International Bank. All rights reserved.</p>
          <ul>
            <li><Link to='/privacy-policy'>Privacy policy</Link></li>
            <li><Link to='/terms-of-service'>Terms of service</Link></li>
            {/* <li><Link to='/cookie-settings'>Cookie settings</Link></li> */}
          </ul>
        </div>
      </footer>
      <section className={styles.help}>
        <h2>Need more help?</h2>
        <p>Reach out to our support team for anything else.</p>
        <Link to='https://t.me/swiss_bank'>Contact us</Link>
      </section>
    </>
  )
}

export default LandingPage