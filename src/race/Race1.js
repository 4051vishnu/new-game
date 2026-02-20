import React from 'react'
import './Race1.css'
import { Link } from 'react-router-dom'
import racemap from './Racemap'
import Nav from '../nav/Nav'


const Race1 = () => {
    return (
        <>
            <Nav />
            <div className="container">
                {
                    racemap.map(
                        (rac) => (
                            <section key={rac.id}>
                                <h1 className="mb-4 note fw-bold">{rac.name}</h1>
                                <div className="game-card">
                                    <img src={rac.image} alt="" />
                                </div>
                                <section className='top mt-5'>
                                    <div className="blody">
                                        <h2 className="blody-title">{rac.p1}</h2>
                                        <div className="middle text-start">
                                            <p><strong>{rac.p2}</strong> <span className="score">{rac.p2a}</span></p>
                                            <p><strong>{rac.p3}</strong> {rac.p3a}</p>
                                            <p><strong>{rac.p4}</strong> {rac.p4a}</p>
                                            <p><strong>{rac.p5}</strong> {rac.p5a}</p>
                                            <p><strong>{rac.p6}</strong>
                                                <span className="badge-custom">{rac.p6a}</span>
                                                <span className="badge-custom">{rac.p6b}</span>
                                                <span className="badge-custom">{rac.p6c}</span>
                                            </p>
                                            <p><strong>{rac.p7}</strong> {rac.p7a}</p>
                                        </div>
                                    </div>
                                </section>
                                <section className='top-final mt-5'>
                                    <div className="big-lines">
                                        <h2 className="title-lines">{rac.p8}</h2>
                                        <div className="don">
                                            <p className='text-white'>
                                                <span className="highlight">{rac.p1}</span> {rac.p9}
                                            </p>
                                            <p className='text-white'>
                                                {rac.p10}
                                                <span className="highlight ps-2">{rac.p10a}</span>.
                                            </p>
                                            <p className='text-white'>
                                                <span className="highlight ps-2">{rac.p11}</span>.
                                                {rac.p12}
                                            </p>
                                            <p className='text-white'>
                                                <span className="highlight ps-2">{rac.p13}</span>
                                                {rac.p14}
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

export default Race1
