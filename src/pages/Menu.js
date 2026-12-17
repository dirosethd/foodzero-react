import PageHero from '../components/PageHero.js';
import { getMenuGroups, formatPrice } from '../data/menu.js';

export default function Menu() {
  const groups = getMenuGroups();

  return (
    <>
      <PageHero title="Our Menu" subtitle="Seasonal dishes cooked from fresh local ingredients" />
      <section className="section">
        <div className="container">
          {groups.map(({ category, items }) => (
            <div className="menu-cat" key={category}>
              <h2>{category}</h2>
              <div className="menu-list">
                {items.map((item) => (
                  <div className="menu-row" key={item.id}>
                    <img src={item.imageUrl} alt="" loading="lazy" />
                    <div className="menu-row-text">
                      <div className="menu-row-head">
                        <h3>{item.name}</h3>
                        <span className="dots" />
                        <span className="price">{formatPrice(item.price)}</span>
                      </div>
                      <p className="muted">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
