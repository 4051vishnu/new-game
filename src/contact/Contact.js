import React from 'react'
import './Contact.css'
import { Link } from 'react-router-dom'


const Contact = () => {
  return (
      <>
            <section className='add'>
                <div class="contact-card ">
                    <div class="contact-info">
                        <h2>Contact with Gaming Hub</h2>
                        <p>Whether you want to share feedback, collaborate, or get support, we’re here to level up with you. Drop us a line and let’s make something great together.</p>
                        <ul class="contact-data">
                            <li><i class="fa-solid fa-envelope"></i> support@gaminghub.com</li>
                            <li><i class="fa-solid fa-mobile"></i> +91 98765 43210</li>
                            <li><i class="fa-solid fa-location-dot"></i> 456 Gamer Lane, Pixel City</li>
                        </ul>
                        <Link to="/"> <button type="submit" class="btn-a">Back</button></Link>

                    </div>


                    <div class="contact-form">
                        <form>
                            <label for="userName">Name *</label>
                            <input className='text-white' type="text" id="userName" placeholder="Typr Name" required />

                            <label for="userEmail">Email *</label>
                            <input className='text-white' type="email" id="userEmail" placeholder="mail@example.com" required />

                            <label for="subject">Subject</label>
                            <input className='text-white' type="text" id="subject" placeholder="Feedback, Support" />

                            <label for="message">Message *</label>
                            <textarea className='text-white' id="message" rows="5" placeholder=" message here..." required></textarea>

                            <button type="submit" class="btn-submit">Send Message</button>
                        </form>
                    </div>
                </div>

            </section>


        </>
  )
}

export default Contact
