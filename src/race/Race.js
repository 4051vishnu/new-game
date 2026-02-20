import React from 'react'
import './Race.css'
import { Link } from 'react-router-dom'

const Race = () => {
    return (
        <>
            <section className="py-5 horror-section text-light">
                <div className="container">

                    <div className="text-center mb-5">
                        <h1 className="display-4 fw-bold racing-title">
                            The World of Racing Games
                        </h1>
                        <Link to="/race1">
                            <span className="btn racing-btn mt-3 px-4 py-2">
                                Speed Zone
                            </span>
                        </Link>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-10">

                            <div className="content-box p-4 mb-4">
                                <h3 className="fw-bold text-danger">What Are Racing Games?</h3>
                                <p className="mt-2">
                                    Racing games put players behind the wheel, delivering high-speed action,
                                    adrenaline-packed challenges, and precision-based control. Whether drifting
                                    around corners, competing in tournaments, or navigating realistic tracks,
                                    racing games combine speed, skill, and strategy for an electrifying experience.
                                </p>
                            </div>

                            <div className="content-box p-4 mb-4">
                                <h3 className="fw-bold text-danger">Key Features of Racing Games</h3>
                                <ul className="mt-2">
                                    <li><strong className="text-danger">Speed & Thrill:</strong> High-velocity races, fast reflex challenges, and intense excitement.</li>
                                    <li><strong className="text-danger">Realistic Physics:</strong> Drifting, acceleration, braking, and vehicle handling mechanics.</li>
                                    <li><strong className="text-danger">Game Modes:</strong> Career mode, multiplayer races, time trials, and open-world exploration.</li>
                                    <li><strong className="text-danger">Customization:</strong> Upgrading engines, tuning performance, and designing custom liveries.</li>
                                </ul>
                            </div>

                            <div className="content-box p-4 mb-4">
                                <h3 className="fw-bold text-danger">Why Racing Games Are Popular</h3>
                                <p>
                                    “Speed, competition, and mastery—racing games deliver pure adrenaline and
                                    keep players pushing for better lap times and ultimate victory.”
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Race
