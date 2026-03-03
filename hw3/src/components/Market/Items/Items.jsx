import { useState } from 'react';
import Basket from '../../Basket/Basket';
import Item from '../Item/Item';
import './style.css'
import mirror from "../../../assets/1.webp"
import vac from '../../../assets/2.webp'
import clean from "../../../assets/3.webp"
import cookie from "../../../assets/4.webp"
import shampoo from "../../../assets/5.webp"
import minecraft from "../../../assets/6.webp"

const Items = () => {
   const list = [
        {
            img: mirror,
            name:'Зеркало напольное',
            price: '3300 som',
            id:0,
        },
        {
            img:vac,
            name:'Моющий пылесос с паром',
            price: '20000 som',
            id:1,
        },
        {
            img: clean,
            name:'Pinky Clean',
            price: '500 som',
            id:2,
        },
        {
            img: cookie,
            name:'Протеиновое печеньe',
            price: '1600 som',
            id:3,
        },
        {
            img: shampoo,
            name:'Набор шампуров подарочный',
            price: '5000 som',
            id:4,
        },
        {
            img: minecraft,
            name:'Магнитный конструктор Minecraft ',
            price: '1400 som',
            id:5,
        },
    ];
    const [cartItems, setCartItems] = useState([]);

    const addCart = (item) => {
        setCartItems((prevItems) => [...prevItems, item]);
    };
  return (
    <>
        <h2>Товары</h2>
    <div className='items'>
    {
        list.map((item) => {
            return <Item props={item} key={item.id} onAdd={addCart} />
        })
    }
    
    </div>
        <Basket items={cartItems} />
    </>
  );
};

export default Items;
