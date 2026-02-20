import React from 'react'
import './Middle.css'
import { Map1 } from '../mapsjoint/Map1'
import { Map2 } from '../mapsjoint/Map2'
import { Map3 } from '../mapsjoint/Map3'
import { Link } from 'react-router-dom'
import Nav from '../nav/Nav'




const Middle = () => {
    return (
        <>
            <Nav />

            <div className='container-fluid'>

                <div className='row mx-2'>

                    {
                        Map1.map(
                            (one1) => (
                                <div className='zoom col-12 col-md-4 mb-2'>
                                    <img src={one1.image} className='ima img-fluid rounded-pill' alt="" />
                                </div>

                            )
                        )
                    }

                </div>
                <div className='container-fluid sticky '>
                    <h1 className='top display-1 fw-bolder text-center d-none d-xxl-block   animate__animated animate__lightSpeedInLeft'>Game Review Hub</h1>
                    <h1 className=' text-center d-xl-none d-none d-xxl-block  animate__animated animate__lightSpeedInRight'>Provides reviews of popular games</h1>
                </div>
                <div className='container-fluid sticky'>
                    <h1 className='top1 display-1 fw-bolder text-center d-none d-xl-block d-xxl-none'>Game Review Hub</h1>
                    <h1 className=' text-center d-none d-xl-block d-xxl-none'>Provides reviews of popular games</h1>
                </div>
                <div className='container-fluid sticky'>
                    <h1 className='top2 display-2 fw-bolder text-center d-none d-lg-block d-xl-none'>Game Review Hub</h1>
                    <h1 className=' text-center d-none d-none d-lg-block d-xl-none'>Provides reviews of popular games</h1>
                </div>

                <div className='container-fluid sticky'>
                    <h1 className='top3 display-2 fw-bolder text-center d-none d-sm-block d-md-none'>Game Review Hub</h1>
                    <h1 className=' text-center d-none d-sm-block d-md-none'>Provides reviews of popular games</h1>
                </div>
                <div className='container-fluid sticky'>
                    <h1 className='top4 display-3 fw-bolder text-center d-none d-md-block d-lg-none'>Game Review Hub</h1>
                    <h1 className=' text-center d-none d-md-block d-lg-none'>Provides reviews of popular games</h1>
                </div>
                <div className='container-fluid sticky'>
                    <h1 className='top5 display-4 fw-bolder text-center d-block d-sm-none'>Game Review Hub</h1>
                    <h3 className=' text-center d-block d-sm-none text-white'>Provides reviews of popular games</h3>
                </div>
                <div className='d-flex justify-content-center my-3'>
                    <Link to="above">
                        <button className="btn-v btn rounded-pill  px-4 py-2 ">Explore More</button>
                    </Link>

                </div>

                <div className='row mx-2 my-4'>
                    {
                        Map2.map(
                            (two1) => (
                                <div className='zoom col-12 col-md-4 mt-3'>
                                    <img src={two1.image} className='ima img-fluid rounded-pill' alt="" />
                                </div>
                            )
                        )
                    }

                </div>

            </div>


            {/* avatarimages */}
            <div className='container-fluid my-5 ms-5  '>
                <div className="">
                    <h1 className='display-5 mt-5'>Your Ultimate Gaming Review Hub</h1>
                    <h4 className='h5 mt-4'>Unbiased Reviews, Expert Insights, and the Latest News in Gaming</h4>
                </div>

            </div>
            <div className='container-fluid'>
                <div className="game my-5">
                    <h1 className="text-center mb-4 color-text">Gaming Cards</h1>
                    <div className='vanakam card '>
                        <div className="row p-3 mb-4">

                            {
                                Map3.map(
                                    (three1) => (
                                        <div class="zoom col-12 col-md-4 mt-2">
                                            <span className="horror btn text-decoration-none text-white py-2 px-3 shadow-sm " to="">{three1.name}</span>

                                            <Link to={three1.link}><img src={three1.image} className="ava img-fluid mt-4" alt="Fantasy Landscape with red trees and rocks" /></Link>

                                        </div>

                                    )
                                )
                            }
                        </div>

                    </div>


                </div>
            </div>
            <div className='container-fluid'>
                <div className='clear'>
                    <footer className="vill2 d d-flex flex-wrap align-items-center justify-content-between mx-5">
                        <span className="NAV fs-4 fw-bold text-white mb-4 mt-2"><i className='fa-brands fa-github-alt text-dark pe-4'></i>Criticplay Reviewer</span>


                        <div className='vill mb-3 '>
                            <Link className="text-decoration-none py-2 px-1 shadow-sm" to=""><i class="fa-brands fa-facebook-f"></i></Link>

                            <Link className="text-decoration-none py-2 px-1 shadow-sm" to=""><i class="fa-brands fa-twitter"></i></Link>

                            <Link className="text-decoration-none py-2 px-1 shadow-sm" to=""><i class="fa-brands fa-google-plus-g"></i></Link>
                            <Link className="text-decoration-none py-2 px-1 shadow-sm" to=""> <i class="fa-brands fa-pinterest"></i></Link>
                            <Link className="text-decoration-none py-2 px-1 shadow-sm" to=""><i class="fa-brands fa-linkedin-in"></i> </Link>
                            {/* <Link className="text-decoration-none py-2 px-1 shadow-sm" to=""><i class="fa-brands fa-youtube"></i></Link> */}


                        </div>
                    </footer>

                </div>

            </div>



        </>
    )
}

export default Middle
