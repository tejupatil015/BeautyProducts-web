import React from 'react'
import banner1 from './../assets/banner1.png'
import banner2 from './../assets/banner2.png'

const PromoBanner = () => {
    return (
        <section className="promo-section">
            {/* left banner */}

            <div className="promo-card">
                <img
                    src={banner1}
                    alt="Intensive Glow C+ Serum"
                />

                <div className="promo-content">
                    <p className="promo-label">
                        NEW COLLECTION
                    </p>
                    
                    <h2>
                        Intensive Glow C+
                        <br />
                        Serum
                    </h2>
                    <button>EXPLORE MORE</button>
                </div>
            </div>

