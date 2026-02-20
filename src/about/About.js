import React from 'react'
import './About.css'
import { Link } from 'react-router-dom'


const About = () => {
  return (
     <>
            <div className='vish'>
                <div class="container about-section">
                    <h1 class="text-center title mb-3"> Gaming Review Hub</h1>
                    <div class="line"></div>
                    <div class="row justify-content-center">
                        <div class="col-lg-8">
                            <div class="content">
                                <h4>Where Gamers Find the Truth</h4>
                                <p>
                                    Gaming Review Hub is built by gamers, for gamers. We’re a tight-knit team of lifelong players and industry insiders who live and breathe games. Our mission is simple — to give you honest reviews, practical tips, and the latest gaming news from every major platform. No hype, no bias, just genuine insights from people who share the same love for gaming as you do.
                                </p>
                                <h5 class="mt-4">Why Trust Us?</h5>
                                <ul>
                                    <li>Our reviews come from real gamers with hands-on experience.</li>
                                    <li>We stay honest and unbiased, focusing only on what matters to players.</li>
                                    <li>Every article is written with research, testing, and genuine passion.</li>
                                    <li>We value transparency and always explain our reasoning in reviews.</li>
                                </ul>
                                <h5 class="mt-4">What We Offer</h5>
                                <ul>
                                    <li>Latest game reviews, news, and walkthroughs for PC, PlayStation, Xbox, Nintendo, and mobile</li>
                                    <li>Stay updated with the freshest game reviews and news across all platforms.</li>
                                    <li>Celebrate a gaming community that’s diverse, inclusive, and welcoming to all players.</li>
                                    <li>Discover inspiring stories and interviews from gaming’s top creators.</li>
                                </ul>
                                <h5 class="mt-4">Join Our Community</h5>
                                <p>
                                    Come join our gaming family, where every player is welcomed, every voice is heard, and together we create unforgettable gaming experiences.
                                </p>
                                <div className="dark text-center mt-5">
                                    <li className='li'><Link to="/" className="btn btn-lg">Home</Link></li>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>


        </>
  )
}

export default About
