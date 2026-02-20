import React from 'react'
import './Blog.css'
import { Link } from 'react-router-dom'
import { save } from '../blog/Blogmap'



const Blog = () => {
  return (
     <>
            <header>
                <h1>GAMING HUB</h1>
                <p >Explore the future of gaming with deep dives, epic reviews, and exclusive content</p>
            </header>

            <div class="blog-grid position-relative">

                {
                    save.map(
                        (new1) => (
                            <div class="blog-card" >

                                <div class="blog-content">
                                    <h2 class="blog-title">{new1.tittle}</h2>
                                    <p class="blog-p">{new1.parag}</p>
                                    <div class="blog-meta">
                                        <span><i class="fa-solid fa-calendar-days"></i>{new1.date} </span>
                                        <span><i class="fa-solid fa-user-tie"></i> Overseer
                                        </span>
                                    </div>
                                    <a href="#" class="read-more-btn">{new1.click}</a>
                                </div>
                            </div>

                        )
                    )
                }
                                            <Link to="/"> <button type="submit" class="btn-b ">Back</button></Link> 


                {/* <!-- Neon Decorative Shapes --> */}
                {/* <div class="neon-shape shape-1"></div>
                <div class="neon-shape shape-2"></div>
                <div class="neon-shape shape-3"></div> */}

               
                  


            </div>

        </>
  )
}

export default Blog
