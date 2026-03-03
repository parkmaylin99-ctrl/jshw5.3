import './style.css'


const Item = ({ props, onAdd }) => {
  return (
    <div key={props.id} className='item'>
        <h3>{props.name}</h3>
        <img className='img' src={props.img} alt={props.name} />
        <p>{props.price}</p>
    <button className='korzina' onClick={() => onAdd(props)}>Добавить в корзину</button>
    </div>
  );
};

export default Item;
