import React from 'react'
import './Login.css'
import { Link } from 'react-router-dom'


const Login = () => {
    return (
        <>

            <section className='add'>
                <div class="login">
                    <h3 class="title-log text-center">Login </h3>
                    <form>
                        <div class="mb-3">
                            <label for="email" class="form-label">Email address</label>
                            <input type="email" class="form-control" id="email" placeholder="you@example.com" />
                        </div>
                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" class="form-control" id="password" placeholder="••••••••" />
                        </div>

                        <div class="options mb-3">
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="" />
                                <label class="form-check-label mx-2" for="remember">Remember me</label>
                                <a href="#" class="text-decoration-none  mt-5">Forgot password?</a>

                            </div>

                        </div>
                        <div className='hlo1'>
                            <button type="submit" class="hlo btn mt-2 ms-5">Login</button>


                        </div>


                        <div class="text-center mt-3 text-white">
                            <p>New here? <Link to="/sign" class="text-decoration-none">Sign up</Link></p>
                        </div>
                        <div className='hlo1'>
                            <Link to="/" class="hlo btn mt-2 ms-5 rounded-pill">Back</Link>
                        </div>

                    </form>
                </div>

            </section>


        </>
    )
}

export default Login
