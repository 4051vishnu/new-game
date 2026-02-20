import React from 'react'
import './Nav.css'
import { Link } from 'react-router-dom'
// import Middle from '../middle/Middle'


const Nav = () => {
    return (
        <>

            <div className="container-fluid ">
                <header className="d d-flex flex-wrap align-items-center justify-content-between mx-5">
                    {/* <Link to="/" className='arrow '> */}
                    <span className="NAV fs-4 fw-bold text-white mb-4 "><i className='fa-brands fa-github-alt text-dark pe-4'></i>Criticplay Reviewer</span>


                    {/* </Link> */}
                    <button className="colab btn d-md-none"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsibleMenu"
                        aria-expanded="false"
                        aria-controls="collapsibleMenu">
                        <i className="fa fa-bars"></i>
                        {/* <i class="fa-solid fa-hand-middle-finger"></i> */}
                    </button>
                    <div className="collapse d-md-block" id="collapsibleMenu">
                        <ul className="list-inline   text-center text-md-end">
                            <li className="list-inline-item mx-2  "><Link className="text-decoration-none  py-2 px-3 shadow-sm" to="/about">About</Link></li>

                            <li className="list-inline-item mx-2 "><Link className="text-decoration-none py-2 px-3  shadow-sm" to="/contact">Contact</Link></li>

                            <li className="list-inline-item mx-2  "><Link className="text-decoration-none py-2 px-3  shadow-sm" to="/blog">Blog</Link></li>
                            <li className="list-inline-item mx-2 "><Link className="text-decoration-none py-2 px-3 shadow-sm" to="/login"><i className="fa-solid fa-user"></i> Log in</Link></li>
                        </ul>
                    </div>
                </header>
            </div>

            {/* <Middle /> */}

        </>

    )
}

export default Nav
