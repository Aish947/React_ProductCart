import React from 'react';
// import { useState } from 'react';
// import { Component } from 'react-bootstrap';
import './index.css';

const ProductCard = () => {
    // const[product,setProduct]= useState("");
    return (
        <div id="card-data">
            <h1>ProductCard</h1>
            <container id="container">
                <card>
                <h2>Title:: Premium Wireless HeadPhones</h2>
                <img src="" alt="Image-not-loded" />
                <p>Description:: Premium Wireless HeadPhones Premium Wireless HeadPhones</p>
                <h3>Price::$350</h3>
            </card>
            <button variant="primary">Add to Cart</button>
            
            </container>
        </div>
    )
}

export default ProductCard;