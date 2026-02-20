import React from 'react'
import './Fight1.css'
import { Link } from 'react-router-dom'
import fightmaps from './Fightmap'
import Nav from '../nav/Nav'


const Fight1 = () => {
    return (
        <>
            <Nav />
            <div className="container">
                {
                    fightmaps.map(
                        (fight1) => (
                            <section key={fight1.id}>
                                <h1 className="mb-4 note fw-bold">{fight1.name}</h1>
                                <div className="game-card">
                                    <img src={fight1.image} alt="" />
                                </div>
                                <section className='top mt-5'>
                                    <div className="blody">
                                        <h2 className="blody-title">{fight1.p1}</h2>
                                        <div className="middle text-start">
                                            <p><strong>{fight1.p2}</strong> <span className="score">{fight1.p2a}</span></p>
                                            <p><strong>{fight1.p3}</strong> {fight1.p3a}</p>
                                            <p><strong>{fight1.p4}</strong> {fight1.p4a}</p>
                                            <p><strong>{fight1.p5}</strong> {fight1.p5a}</p>
                                            <p><strong>{fight1.p6}</strong>
                                                <span className="badge-custom">{fight1.p6a}</span>
                                                <span className="badge-custom">{fight1.p6b}</span>
                                                <span className="badge-custom">{fight1.p6c}</span>
                                            </p>
                                            <p><strong>{fight1.p7}</strong> {fight1.p7a}</p>
                                        </div>
                                    </div>
                                </section>
                                <section className='top-final mt-5'>
                                    <div className="big-lines">
                                        <h2 className="title-lines">{fight1.p8}</h2>
                                        <div className="don">
                                            <p className='text-white'>
                                                <span className="highlight">{fight1.p1}</span> {fight1.p9}
                                            </p>
                                            <p className='text-white'>
                                                {fight1.p10}
                                                <span className="highlight ps-2">{fight1.p10a}</span>.
                                            </p>
                                            <p className='text-white'>
                                                <span className="highlight ps-2">{fight1.p11}</span>.
                                                {fight1.p12}
                                            </p>
                                            <p className='text-white'>
                                                <span className="highlight ps-2">{fight1.p13}</span>
                                                {fight1.p14}
                                            </p>
                                        </div>
                                    </div>
                                </section>
                            </section>
                        )
                    )
                }
            </div>
            {/* <div className='hr text-center'>
                <Link to="/" className='btn'>Home</Link>
            </div> */}
        </>
    )
}

export default Fight1
