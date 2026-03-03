import './style.css'

const Basket = ({ items }) => {
  return (
    <div className='basket'>
      <h2>Корзина</h2>
      {items.length === 0 ? (
        <p className="basket__empty">Пока пусто.</p>
      ) : (
        <ul className="basket__list">
          {items.map((item, index) => (
            <li key={`${item.id}-${index}`} className="basket__item">
              <span>{item.name}</span>
              <span>{item.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Basket;
