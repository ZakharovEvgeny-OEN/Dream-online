import React, { useState } from "react";

type Props = {
  onClose: () => void;
  onRegister: (username: string) => void;
};

export function RegisterModal({ onClose, onRegister }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!username || !password) {
      alert("Заполните все поля!");
      return;
    }
    localStorage.setItem("user", username);
    onRegister(username);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Регистрация</h2>
        <input
          type="text"
          placeholder="Введите имя пользователя"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Введите пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="modal-buttons">
          <button onClick={handleRegister}>Зарегистрироваться</button>
          <button onClick={onClose}>Отмена</button>
        </div>
      </div>
    </div>
  );
}
