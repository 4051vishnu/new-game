
import React from 'react'
import './Signip.css'
import { Link } from 'react-router-dom'


const Signup = () => {
    return (
      <>
    <section className='add'>
      <div class="signup">
        <div class="icon-circle">
          <i class="fa-solid fa-users"></i>
        </div>
        <h2>Create Account</h2>
        <p>Join us today</p>

        <form>
          <div class="mb-3 text-start">
            <label for="fullname" className="form-label text-white-50">Full Name</label>
            <input type="text" className="nice form-control" id="fullname" placeholder=" full name" required />
          </div>
          <div class="mb-3 text-start">
            <label for="email" className="form-label text-white-50">Email Address</label>
            <input type="email" className="nice form-control" id="email" placeholder=" email" required />
          </div>


          <div class="mb-3 text-start">
            <label for="dob" className="form-label text-white-50">Date of Birth</label>
            <input type="date" className="nice form-control" id="dob" required />
          </div>

         

          <div class="mb-3 text-start">
            <label for="password" className="form-label text-white-50">Password</label>
            <input type="password" className="form-control" id="password" placeholder="Create password" required />
          </div>

          <div class="mb-3 text-start">
            <label for="confirmPassword" className="form-label text-white-50">Confirm Password</label>
            <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm password" required />
          </div>

          <div class="final form-check text-start mb-3">
            <input class="form-check-input" type="checkbox" id="terms" required />
            <label class="form-check-label ps-2" for="terms">I agree to the </label>  <a href="#">Terms & Conditions</a>
          </div>

          <button type="submit" className="regi btn btn-primary w-100">Register</button>
        </form>

        <div class="final text-center text-white mt-3">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>

    </section>
      


    </>
    )
}

export default Signup
