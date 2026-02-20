import React from "react";
import "./Fight.css";
import { Link } from "react-router-dom";

const Fight = () => {
    return (
        <>
            <section className="fight-section py-5 text-light">
                <div className="container">

                    {/* HEADER */}
                    <div className="text-center mb-5">
                        <h1 className="display-4 fw-bold fight-title">
                            The World of Fight Games
                        </h1>
                        <p className="lead mt-3 text-light-50">
                            Dynamic battles, unique characters, and intense competitive gameplay.
                        </p>
                        <Link to="/fight1">
                            <span className="btn fight-btn mt-3 px-4 py-2">
                                Enter Battle Arena
                            </span>
                        </Link>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-10">

                            <div className="fight-box p-4 mb-4">
                                <h3 className="fw-bold text-warning">What Are Fighting Games?</h3>
                                <p className="mt-2">
                                    Fighting games emphasize competitive one-on-one combat supported by mechanics such as combo execution,
                                    timing, counter techniques, and character-specific abilities. Matches require calculated strategy,
                                    mechanical precision, and rapid decision-making.
                                </p>
                            </div>

                            {/* KEY FEATURES */}
                            <div className="fight-box p-4 mb-4">
                                <h3 className="fw-bold text-warning">Key Features</h3>
                                <ul className="mt-2">
                                    <li><strong className="text-warning">Unique Characters:</strong> Fighters with special moves, combos, and abilities.</li>
                                    <li><strong className="text-warning">Combo-Based Combat:</strong> Chain attacks together for powerful hits.</li>
                                    <li><strong className="text-warning">PvP Battles:</strong> Local or online competitive fights.</li>
                                    <li><strong className="text-warning">Training Modes:</strong> Practice timing, moves, and expert combos.</li>
                                </ul>
                            </div>

                            {/* POPULARITY */}
                            <div className="fight-box p-4 mb-4">
                                <h3 className="fw-bold text-warning">Why Fighting Games Are Popular</h3>
                                <p>
                                    “Fighting games deliver pure adrenaline, intense matchups, and skill-based combat
                                    that rewards mastery and competitive spirit.”
                                </p>
                            </div>

                            {/* POPULAR GAMES SECTION */}
                            {/* <div className="fight-box p-4 mb-4">
                                <h3 className="fw-bold text-warning">Popular Fighting Games</h3>
                                <div className="row mt-3">
                                    <div className="col-md-4 mb-3">
                                        <div className="fight-card">
                                            <h5 className="text-center text-light">Tekken 8</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <div className="fight-card">
                                            <h5 className="text-center text-light">Street Fighter 6</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <div className="fight-card">
                                            <h5 className="text-center text-light">Mortal Kombat 1</h5>
                                        </div>
                                    </div>
                                </div>
                            </div> */}

                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default Fight;
