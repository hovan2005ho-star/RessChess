import React, { useState } from 'react'
import { Chess } from 'chess.js'

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div style={{
      minHeight: '100vh',
      background: '#eee5d5',
      color: '#493728',
      fontFamily: 'Arial, sans-serif',
      padding: '30px'
    }}>
      <h1>Resschess</h1>
      <p>твоя шахматная платформа</p>

      <nav style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button onClick={() => setPage('home')}>главная</button>
        <button onClick={() => setPage('play')}>играть</button>
        <button onClick={() => setPage('profile')}>профиль</button>
      </nav>

      {page === 'home' && (
        <main>
          <h2>добро пожаловать в Resschess</h2>
          <p>играй в шахматы, развивай рейтинг и анализируй партии</p>
          <button onClick={() => setPage('play')}>начать игру</button>
        </main>
      )}

      {page === 'play' && (
        <main>
          <h2>игра в шахматы</h2>
          <p>шахматный движок и онлайн-игра будут подключены следующим этапом</p>
        </main>
      )}

      {page === 'profile' && (
        <main>
          <h2>профиль игрока</h2>
          <p>профиль будет доступен после регистрации</p>
        </main>
      )}
    </div>
  )
}
