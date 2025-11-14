import React from "react";
import '../assets/css/style.css';  // linked 
import Mobile from '../assets/img/mobile.png';

const Division = () =>{
    return(
        <>
            <div className="whole-cards">
                <div className="cards">
                    <div className="img">
                        <img src={Mobile} alt={Mobile} height={'180px'} width={'180px'}></img>
                    </div>
                    <h5>VIVO V25</h5>
                    <div className="desc">
                        <span>Vivo Mobile Phone, 7.38mm</span>
                    </div>
                    <div className="price">
                        <span><span style={{color:'red', textDecoration:'line-through'}}>Rs. 15000.00</span> <span>Rs. 8000.00</span></span>
                    </div>
                </div>
                <div className="cards">
                     <div className="img">
                        <img src={Mobile} alt={Mobile} height={'180px'} width={'180px'}></img>
                    </div>
                    <h5>VIVO V25</h5>
                    <div className="desc">
                        <span>Vivo Mobile Phone, 7.38mm</span>
                    </div>
                    <div className="price">
                        <span><span style={{color:'red', textDecoration:'line-through'}}>Rs. 15000.00</span> <span>Rs. 8000.00</span></span>
                    </div>
                </div>
                <div className="cards">
                     <div className="img">
                        <img src={Mobile} alt={Mobile} height={'180px'} width={'180px'}></img>
                    </div>
                    <h5>VIVO V25</h5>
                    <div className="desc">
                        <span>Vivo Mobile Phone, 7.38mm</span>
                    </div>
                    <div className="price">
                        <span><span style={{color:'red', textDecoration:'line-through'}}>Rs. 15000.00</span> <span>Rs. 8000.00</span></span>
                    </div>
                </div>
                <div className="cards">
                     <div className="img">
                        <img src={Mobile} alt={Mobile} height={'180px'} width={'180px'}></img>
                    </div>
                    <h5>VIVO V25</h5>
                    <div className="desc">
                        <span>Vivo Mobile Phone, 7.38mm</span>
                    </div>
                    <div className="price">
                        <span><span style={{color:'red', textDecoration:'line-through'}}>Rs. 15000.00</span> <span>Rs. 8000.00</span></span>
                    </div>
                </div>
                <div className="cards">
                     <div className="img">
                        <img src={Mobile} alt={Mobile} height={'180px'} width={'180px'}></img>
                    </div>
                    <h5>VIVO V25</h5>
                    <div className="desc">
                        <span>Vivo Mobile Phone, 7.38mm</span>
                    </div>
                    <div className="price">
                        <span><span style={{color:'red', textDecoration:'line-through'}}>Rs. 15000.00</span> <span>Rs. 8000.00</span></span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Division