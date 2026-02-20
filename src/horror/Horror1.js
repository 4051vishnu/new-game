import React from 'react'
import './Horror1.css'
import { Link } from 'react-router-dom'
import { Map4 } from '../horror/Horrormap'
import Nav from '../nav/Nav'


const Horror1 = () => {
    return (
        <>
            <Nav />
            <div class=" container">

                {
                    Map4.map(
                        (horro) => (
                            <section>
                                <h1 class="mb-4 note fw-bold ">{horro.name}</h1>
                                <div class="game-card ">
                                    <img src={horro.image} alt="" />
                                </div>
                                <section className='top mt-5'>
                                    <div class="blody ">
                                        <h2 class="blody-title">{horro.p1}
                                        </h2>
                                        <div class="middle text-start   ">
                                            <p><strong>{horro.p2}</strong> <span class="score">{horro.p2a}</span></p>
                                            <p><strong>{horro.p3}</strong> {horro.p3a}</p>
                                            <p><strong>{horro.p4}</strong> {horro.p4a}</p>
                                            <p><strong>{horro.p5}</strong> {horro.p5a}</p>
                                            <p><strong>{horro.p6}</strong>
                                                <span class="badge-custom">{horro.p6a}</span>
                                                <span class="badge-custom">{horro.p6b}</span>
                                                <span class="badge-custom">{horro.p6c}</span>
                                            </p>
                                            <p><strong>{horro.p7}</strong> {horro.p7a} </p>
                                        </div>
                                    </div>
                                </section>
                                <section className='top-final mt-5'>
                                    <div class="big-lines ">
                                        <h2 class="title-lines">{horro.p8}
                                        </h2>

                                        <div class=" don">
                                            <p className='text-white'>
                                                <span class="highlight">{horro.p1}</span> {horro.p9}
                                            </p>
                                            <p className='text-white'>
                                                {horro.p10}
                                                <span class="highlight ps-2">{horro.p10a}</span>.
                                            </p>
                                            <p className='text-white'>
                                                <span class="highlight ps-2">{horro.p11}</span>.
                                                {horro.p12}
                                            </p>
                                            <p className='text-white'>
                                                <span class="highlight ps-2">{horro.p13}</span>
                                                {horro.p14}
                                            </p>

                                        </div>
                                    </div>
                                </section>


                            </section>

                        )
                    )
                }

            </div>
            {/* <div className='hr text-center '>
                <Link to="/" className='btn'>Home</Link>
            </div> */}
        </>
    )
}

export default Horror1
