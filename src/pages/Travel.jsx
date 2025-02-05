import React from 'react'
function Travel() {
    return (
        <>
            <main>
                <article>

                    {/* #HERO */}

                    <section className="hero" id="home">
                        <div className="container">

                            <h2 className="h1 hero-title">Journey to explore world</h2>

                            <p className="hero-text">
                                Ac mi duis mollis. Sapiente? Scelerisque quae, penatibus? Suscipit class corporis nostra rem quos
                                voluptatibus habitant?
                                Fames, vivamus minim nemo enim, gravida lobortis quasi, eum.
                            </p>

                            <div className="btn-group">
                                <button className="btn btn-primary">Learn more</button>

                                <button className="btn btn-secondary">Book now</button>
                            </div>

                        </div>
                    </section>





                     
        {/* - #TOUR SEARCH */}
    

                    <section className="tour-search">
                        <div className="container">

                            <form action="" className="tour-search-form">

                                <div className="input-wrapper">
                                    <label htmlFor="destination" className="input-label">Search Destination*</label>

                                    <input type="text" name="destination" id="destination" required placeholder="Enter Destination"
                                        className="input-field" />
                                </div>

                                <div className="input-wrapper">
                                    <label htmlFor="people" className="input-label">Pax Number*</label>

                                    <input type="number" name="people" id="people" required placeholder="No.of People" className="input-field" />
                                </div>

                                <div className="input-wrapper">
                                    <label htmlFor="checkin" className="input-label">Checkin Date**</label>

                                    <input type="date" name="checkin" id="checkin" required className="input-field" />
                                </div>

                                <div className="input-wrapper">
                                    <label htmlFor="checkout" className="input-label">Checkout Date*</label>

                                    <input type="date" name="checkout" id="checkout" required className="input-field" />
                                </div>

                                <button type="submit" className="btn btn-secondary">Inquire now</button>

                            </form>

                        </div>
                    </section>






                    {/* - #POPULAR*/}

                    <section className="popular" id="destination">
                        <div className="container">

                            <p className="section-subtitle">Uncover place</p>

                            <h2 className="h2 section-title">Popular destination</h2>

                            <p className="section-text">
                                Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque laudantium.
                                Sit ornare
                                mollitia tenetur, aptent.
                            </p>

                            <ul className="popular-list">

                                <li>
                                    <div className="popular-card">

                                        <figure className="card-img">
                                            <img src="/images/home/popular-1.jpg" alt="" loading="lazy" />
                                        </figure>

                                        <div className="card-content">

                                            <div className="card-rating">
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                            </div>

                                            <p className="card-subtitle">
                                                <a href="/">Italy</a>
                                            </p>

                                            <h3 className="h3 card-title">
                                                <a href="/">San miguel</a>
                                            </h3>

                                            <p className="card-text">
                                                Fusce hic augue velit wisi ips quibusdam pariatur, iusto.
                                            </p>

                                        </div>

                                    </div>
                                </li>

                                <li>
                                    <div className="popular-card">

                                        <figure className="card-img">
                                            <img src="/images/home/popular-2.jpg" alt="" loading="lazy" />
                                        </figure>

                                        <div className="card-content">

                                            <div className="card-rating">
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                            </div>

                                            <p className="card-subtitle">
                                                <a href="/">Dubai</a>
                                            </p>

                                            <h3 className="h3 card-title">
                                                <a href="/">Burj khalifa</a>
                                            </h3>

                                            <p className="card-text">
                                                Fusce hic augue velit wisi ips quibusdam pariatur, iusto.
                                            </p>

                                        </div>

                                    </div>
                                </li>

                                <li>
                                    <div className="popular-card">

                                        <figure className="card-img">
                                            <img src="/images/home/popular-3.jpg" alt="" loading="lazy" />
                                        </figure>

                                        <div className="card-content">

                                            <div className="card-rating">
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                                <ion-icon name="star"></ion-icon>
                                            </div>

                                            <p className="card-subtitle">
                                                <a href="/">Japan</a>
                                            </p>

                                            <h3 className="h3 card-title">
                                                <a href="/">Kyoto temple</a>
                                            </h3>

                                            <p className="card-text">
                                                Fusce hic augue velit wisi ips quibusdam pariatur, iusto.
                                            </p>

                                        </div>

                                    </div>
                                </li>

                            </ul>

                            <button className="btn btn-primary">More destintion</button>

                        </div>
                    </section>





                    {/*  #PACKAGE */}

                    <section className="package" id="package">
                        <div className="container">

                            <p className="section-subtitle">Popular Packeges</p>

                            <h2 className="h2 section-title">Checkout Our Packeges</h2>

                            <p className="section-text">
                                Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque laudantium.
                                Sit ornare
                                mollitia tenetur, aptent.
                            </p>

                            <ul className="package-list">

                                <li>
                                    <div className="package-card">

                                        <figure className="card-banner">
                                            <img src="/images/home/packege-1.jpg" alt="" loading="lazy" />
                                        </figure>

                                        <div className="card-content">

                                            <h3 className="h3 card-title">Experience The Great Holiday On Beach</h3>

                                            <p className="card-text">
                                                Laoreet, voluptatum nihil dolor esse quaerat mattis explicabo maiores, est aliquet porttitor! Eaque,
                                                cras, aspernatur.
                                            </p>

                                            <ul className="card-meta-list">

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="time"></ion-icon>

                                                        <p className="text">7D/6N</p>
                                                    </div>
                                                </li>

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="people"></ion-icon>

                                                        <p className="text">pax: 10</p>
                                                    </div>
                                                </li>

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="location"></ion-icon>

                                                        <p className="text">Malaysia</p>
                                                    </div>
                                                </li>

                                            </ul>

                                        </div>

                                        <div className="card-price">

                                            <div className="wrapper">

                                                <p className="reviews">(25 reviews)</p>

                                                <div className="card-rating">
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                </div>

                                            </div>

                                            <p className="price">
                                                $750
                                                <span>/ per person</span>
                                            </p>

                                            <button className="btn btn-secondary">Book Now</button>

                                        </div>

                                    </div>
                                </li>

                                <li>
                                    <div className="package-card">

                                        <figure className="card-banner">
                                            <img src="/images/home/packege-2.jpg" alt="" loading="lazy" />
                                        </figure>

                                        <div className="card-content">

                                            <h3 className="h3 card-title">Summer Holiday To The Oxolotan River</h3>

                                            <p className="card-text">
                                                Laoreet, voluptatum nihil dolor esse quaerat mattis explicabo maiores, est aliquet porttitor! Eaque,
                                                cras, aspernatur.
                                            </p>

                                            <ul className="card-meta-list">

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="time"></ion-icon>

                                                        <p className="text">7D/6N</p>
                                                    </div>
                                                </li>

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="people"></ion-icon>

                                                        <p className="text">pax: 10</p>
                                                    </div>
                                                </li>

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="location"></ion-icon>

                                                        <p className="text">Malaysia</p>
                                                    </div>
                                                </li>

                                            </ul>

                                        </div>

                                        <div className="card-price">

                                            <div className="wrapper">

                                                <p className="reviews">(20 reviews)</p>

                                                <div className="card-rating">
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                </div>

                                            </div>

                                            <p className="price">
                                                $520
                                                <span>/ per person</span>
                                            </p>

                                            <button className="btn btn-secondary">Book Now</button>

                                        </div>

                                    </div>
                                </li>

                                <li>
                                    <div className="package-card">

                                        <figure className="card-banner">
                                            <img src="/images/home/packege-3.jpg" alt="" loading="lazy" />
                                        </figure>

                                        <div className="card-content">

                                            <h3 className="h3 card-title">Santorini Island's Weekend Vacation</h3>

                                            <p className="card-text">
                                                Laoreet, voluptatum nihil dolor esse quaerat mattis explicabo maiores, est aliquet porttitor! Eaque,
                                                cras, aspernatur.
                                            </p>

                                            <ul className="card-meta-list">

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="time"></ion-icon>

                                                        <p className="text">7D/6N</p>
                                                    </div>
                                                </li>

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="people"></ion-icon>

                                                        <p className="text">pax: 10</p>
                                                    </div>
                                                </li>

                                                <li className="card-meta-item">
                                                    <div className="meta-box">
                                                        <ion-icon name="location"></ion-icon>

                                                        <p className="text">Malaysia</p>
                                                    </div>
                                                </li>

                                            </ul>

                                        </div>

                                        <div className="card-price">

                                            <div className="wrapper">

                                                <p className="reviews">(40 reviews)</p>

                                                <div className="card-rating">
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                    <ion-icon name="star"></ion-icon>
                                                </div>

                                            </div>

                                            <p className="price">
                                                $660
                                                <span>/ per person</span>
                                            </p>

                                            <button className="btn btn-secondary">Book Now</button>

                                        </div>

                                    </div>
                                </li>

                            </ul>

                            <button className="btn btn-primary">View All Packages</button>

                        </div>
                    </section>





                    {/* #GALLERY*/}

                    <section className="gallery" id="gallery">
                        <div className="container">

                            <p className="section-subtitle">Photo Gallery</p>

                            <h2 className="h2 section-title">Photo's From Travellers</h2>

                            <p className="section-text">
                                Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque laudantium.
                                Sit ornare
                                mollitia tenetur, aptent.
                            </p>

                            <ul className="gallery-list">

                                <li className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-1.jpg" alt="" />
                                    </figure>
                                </li>

                                <li className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-2.jpg" alt="" />
                                    </figure>
                                </li>

                                <li className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-3.jpg" alt="" />
                                    </figure>
                                </li>

                                <li className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-4.jpg" alt="" />
                                    </figure>
                                </li>

                                <li className="gallery-item">
                                    <figure className="gallery-image">
                                        <img src="/images/home/gallery-5.jpg" alt="" />
                                    </figure>
                                </li>

                            </ul>

                        </div>
                    </section>

                    <section className="about" id="About">
                        <div className="about-content">
                            <h2>About US</h2>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse a sapien justo. Nulla facilisis tristique imperdiet. Nullam a placerat odio. Sed in ex augue. Aliquam porta consectetur lorem sit amet ultrices. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
                            </p>

                            <div className="section-button hotel-button">Read More <img src="/Imgs/icons/bleft.png" alt="" /></div>
                        </div>

                        <div className="about-img">
                            <img src="/Imgs/about img.png" alt="" width="556" height="488" />
                        </div>
                    </section>





                    {/* #CTA */}

                    <section className="cta" id="contact">
                        <div className="container">

                            <div className="cta-content">
                                <p className="section-subtitle">Call To Action</p>

                                <h2 className="h2 section-title">Ready For Unforgatable Travel. Remember Us!</h2>

                                <p className="section-text">
                                    Fusce hic augue velit wisi quibusdam pariatur, iusto primis, nec nemo, rutrum. Vestibulum cumque
                                    laudantium. Sit ornare
                                    mollitia tenetur, aptent.
                                </p>
                            </div>

                            <button className="btn btn-secondary">Contact Us !</button>

                        </div>
                    </section>

                </article>
            </main>

        </>

    )
}

export default Travel
