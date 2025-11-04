import React, { useState } from "react";

type Props = {
  onSearch: (q: string) => void;
  onLogin: () => void;
  user: string | null;
  onCartClick:() => void;
  count:number
};

export function Header({ onSearch,onLogin,user,onCartClick,count }:Props ) {
const [q, setQ] = useState("");

return (
<header className="do-header">
<div className="do-header-inner">
<div className="logo">МЕЧТА <span>В ОНЛАЙН</span></div>
<div className="search">
<input
placeholder="Поиск по товарам и брендам"
value={q}
onChange={(e) => setQ(e.target.value)}
onKeyDown={(e) => { if (e.key === 'Enter') onSearch(q); }}
/>
<button onClick={() => onSearch(q)}>Поиск</button>
</div>
<div className="header-actions">
{user ? (
            <span>Привет, {user}!</span>
          ) : (
            <button className="ghost" onClick={onLogin}>Войти</button>
          )}
<button className="ghost">Избранное</button>
<button className="cart" onClick={onCartClick}>Корзина ({count})</button>
</div>
</div>
</header>
);
}