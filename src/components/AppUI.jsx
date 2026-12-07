import React from 'react'

export default function AppUI({ 
  score, 
  isJumping, 
  cameraMode, 
  onToggleCamera, 
  isStarted, 
  onStart,
  timeLeft,
  isGameOver,
  onRestart
}) {
  
  // 🛠️ Helper to format seconds into "MM:SS"
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // ==========================================
  // 💀 GAME OVER SCREEN
  // ==========================================
  if (isGameOver) {
    return (
      <div className="pp-overlay" style={{ backgroundColor: 'rgba(0, 5, 20, 0.85)', zIndex: 30, backdropFilter: 'blur(10px)' }}>
        <h1 className="pp-gameover-title">
          TIME'S UP!
        </h1>
        
        <div className="pp-card" style={{ marginBottom: '28px' }}>
          <h2 style={{ color: '#fff', margin: '0 0 12px 0', fontSize: 'clamp(16px, 4.5vw, 24px)', fontFamily: '"Courier New", Courier, monospace' }}>
            FINAL SCORE
          </h2>
          <div className="pp-final-score">
            {score.toLocaleString()}
          </div>
        </div>

        <button
          type="button"
          className="pp-primary-btn"
          onClick={onRestart}
        >
          🔄 PLAY AGAIN
        </button>
      </div>
    )
  }

  // ==========================================
  // 🎮 START MENU
  // ==========================================
  if (!isStarted) {
    return (
      <div className="pp-overlay" style={{ backgroundColor: 'rgba(0, 5, 20, 0.7)', zIndex: 20, backdropFilter: 'blur(6px)' }}>
        <h1 className="pp-start-title">
          POKEMON<br/>PINBALL
        </h1>

        <div className="pp-card">
          <h2 style={{ color: '#00ffcc', margin: '0 0 20px 0', fontFamily: '"Courier New", Courier, monospace', fontSize: 'clamp(18px, 5vw, 28px)' }}>
            -- GAME SETUP --
          </h2>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', color: '#fff', fontSize: 'clamp(15px, 4vw, 20px)', fontFamily: 'sans-serif', fontWeight: 'bold' }}>
              TOTAL BALLS: <span style={{ color: '#ffaa00', fontSize: 'clamp(22px, 6vw, 32px)', marginLeft: '10px' }}>25</span>
            </label>
          </div>

          <button
            type="button"
            className="pp-primary-btn"
            onClick={onStart}
          >
            ▶️ START GAME
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // 🕹️ IN-GAME HUD
  // ==========================================
  return (
    <div className="pp-hud-root">
      
      {/* 🛠️ LEFT SIDE: Score & Camera Mode */}
      <div className="pp-hud-left">
        <div className="pp-score-text">
          SCORE: {score.toLocaleString()}
        </div>

        <button
          type="button"
          className="pp-view-btn"
          onClick={(e) => { onToggleCamera(); e.target.blur(); }}
        >
          🎥 VIEW: {cameraMode === 'orbit' ? 'Orbiting Sine' : 'Center Nodding Sine'}
        </button>
      </div>

      {/* 🛠️ RIGHT SIDE: Timer & Jump Notification */}
      <div className="pp-hud-right">
        <div
          className="pp-timer-text"
          style={{
            color: timeLeft <= 10 ? '#ff0055' : '#ffffff',
            textShadow: timeLeft <= 10 ? '0px 0px 20px #ff0055' : '0px 0px 10px #ffffff',
          }}
        >
          {formatTime(timeLeft)}
        </div>

        <div style={{ height: '40px' }}>
          {isJumping && (
             <div style={{
               color: '#ff0055', fontSize: 'clamp(14px, 4vw, 20px)', fontWeight: '900', 
               textShadow: '0px 0px 15px #ff0055, 0px 0px 5px #ffffff',
               animation: 'pulse 0.1s infinite alternate',
               textAlign: 'right'
             }}>
               🚀 JUMP DETECTED!
             </div>
          )}
        </div>
      </div>

      {/* 🔐 SOURCE CODE LINK */}
      <div className="pp-source-card">
        <div>🔐 No worries, just fun!</div>
        <a href="https://github.com/funnyone7436/Pokemon-Pinball-Machine" target="_blank" rel="noreferrer" style={{ color: '#61dafb' }}>🔍 View full source</a>
      </div>

    </div>
  )
}