import "./ItemListContainer.css";

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="item-list-container">
      <h2 className="greeting">{greeting}</h2>
      <div className="coming-soon">
        <p>🏃‍♂️ Próximamente: Catálogo de productos deportivos</p>
        <div className="categories-preview">
          <div className="category-card">
            <span>⚽</span>
            <p>Fútbol</p>
          </div>
          <div className="category-card">
            <span>🏀</span>
            <p>Basketball</p>
          </div>
          <div className="category-card">
            <span>🏃</span>
            <p>Running</p>
          </div>
          <div className="category-card">
            <span>💪</span>
            <p>Fitness</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemListContainer;
