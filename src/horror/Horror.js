import React from 'react'
import './Horror.css'
import { Link } from 'react-router-dom'


const Horror = () => {
    return (
        <>
            <section className=''>
                <div class="access ">
                    <div class="head-horror-1 fw-bold">
                        <h1 className='display-4'>
                            The World of Horror Games
                        </h1> <br></br>
                        <Link to='/horror1'> <span className=' btn'>DArk WOrld</span></Link>

                    </div>

                    <div class="main-content-horror ">

                        <h3>What Are Horror Games?</h3>
                        <p>
                            Horror games immerse players in fear-filled worlds where survival depends on quick thinking and courage.
                            Dark visuals, eerie soundscapes, and twisted storylines create a constant sense of dread and suspense.
                            Each encounter tests the limit of human fear, merging psychological tension with interactive gameplay.
                            From haunting atmospheres to shocking revelations, horror gaming delivers an unforgettable thrill.
                        </p>
                        <h3>Key Features of Horror Games</h3>
                        <p>
                            - <strong class="text-danger">Atmosphere:</strong> "Dark, shadowy corners, flickering lights, and unsettling
                            ambient sounds create a chilling atmosphere that grips the senses."<br />
                            - <strong cl ass="text-danger">Storytelling:</strong> "Intriguing plots, shocking psychological turns, and
                            cryptic tales keep players immersed in suspense."<br />
                            - <strong class="text-danger">Gameplay:</strong> "Survival challenges, scarce supplies, and sudden dangers
                            heighten the sense of tension throughout the experience."<br />
                            - <strong class="text-danger">Community:</strong> Horror games spark lively fan theories, deep discussions,
                            and memorable shared experiences among players.
                        </p>
                        <h3>Why Horror Games Are Popular</h3>
                        <p>
                            “Chills and Thrills: The Evolving World of Horror Gaming.
                            Where fear fuels excitement and every heartbeat tells a story."
                        </p>
                    </div>

                </div>

            </section>


        </>
    )
}

export default Horror
