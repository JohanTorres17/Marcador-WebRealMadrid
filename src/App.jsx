import React from 'react';
import './App.css';

// Función para obtener los datos del partido
function getMatchData() {
  return {
    league: {
      name: "La Liga",
      competition: "Fútbol • Primera Equipo"
    },
    matchInfo: {
      jornada: 3,
      stadium: "Bernabéu",
      time: "14:30",
      status: "upcoming"
    },
    teams: {
      home: {
        name: "Real Madrid", 
        shortName: "R.M.",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAcfiXJvO7X66t12bY_u-gExAuIIxBq8rD4Q&s",
        colors: {
          primary: "#ffffff",
          secondary: "#000040"
        }
      },
      away: {
        name: "Mallorca",
        shortName: "Ma...",
        logo: "https://upload.wikimedia.org/wikipedia/fr/thumb/9/97/RCD_Mallorca_%28logo%29.svg/1547px-RCD_Mallorca_%28logo%29.svg.png",
        colors: {
          primary: "#ff0000",
          secondary: "#000000"
        }
      }
    },
    actions: {
      buyTickets: {
        text: "Comprar entradas",
        icon: "🎫",
        primary: true
      },
      followMatch: {
        text: "Seguir el partido",
        icon: "",
        primary: false
      }
    }
  };
}

// Función componente para el escudo del equipo
function TeamCrest({ team, position }) {
  return (
    <div className={`team-crest ${position}`}>
      {position === 'left' && (
        <div className="team-name-right">
          <div className="team-short-name">{team.shortName}</div>
        </div>
      )}
      
      <div className="crest-circle">
        <div className={`crest-icon ${team.name.includes('Real') ? 'real-madrid' : 'mallorca'}`}>
          <img 
            src={team.logo} 
            alt={`${team.name} logo`}
            className="team-logo"
          />
        </div>
      </div>
      
      {position === 'right' && (
        <div className="team-name-left">
          <div className="team-short-name">{team.shortName}</div>
        </div>
      )}
    </div>
  );
}

// Función componente para los botones de acción
function ActionButton({ action, variant = 'secondary' }) {
  return (
    <button className={`action-button ${variant}`}>
      <div className="button-content">
        {action.icon && <span className="button-icon">{action.icon}</span>}
        <span className="button-text">{action.text}</span>
      </div>
    </button>
  );
}

// Función componente para la sección de información de la liga
function LeagueInfo({ matchData }) {
  return (
    <div className="league-info">
      <div className="league-main">
        <h1 className="league-title">{matchData.league.name}</h1>
        <div className="league-details">
          <div>Jornada {matchData.matchInfo.jornada}</div>
          <div>{matchData.matchInfo.stadium}</div>
        </div>
      </div>
      
      <div className="league-competition">
        {matchData.league.competition}
      </div>
    </div>
  );
}

// Función componente para la sección del partido
function MatchSection({ matchData }) {
  return (
    <div className="match-section">
      {/* Equipo Local */}
      <TeamCrest team={matchData.teams.home} position="left" />

      {/* Marcador/Hora */}
      <div className="score-section">
        <span className="score-dash">–</span>
        <div className="time-box">
          <span className="match-time">{matchData.matchInfo.time}</span>
        </div>
        <span className="score-dash">–</span>
      </div>

      {/* Equipo Visitante */}
      <TeamCrest team={matchData.teams.away} position="right" />
    </div>
  );
}

// Función componente para los botones de acción
function ActionButtons({ matchData }) {
  return (
    <div className="action-buttons">
      <ActionButton 
        action={matchData.actions.buyTickets} 
        variant="primary"
      />
      <ActionButton 
        action={matchData.actions.followMatch} 
        variant="secondary"
      />
    </div>
  );
}

// Función componente para el indicador inferior
function BottomIndicator() {
  return (
    <div className="bottom-indicator">
      <div className="indicator-content">
        <div className="indicator-dot"></div>
        <span className="chat-icon">💬</span>
      </div>
    </div>
  );
}

// Función componente principal App
function App() {
  const matchData = getMatchData();
  
  return (
    <div className="app-container">
      <div className="match-card-container">
        <div className="match-card">
          <div className="match-header">
            {/* Sección Izquierda - Info de la Liga */}
            <LeagueInfo matchData={matchData} />

            {/* Sección Central - Equipos y Marcador */}
            <MatchSection matchData={matchData} />

            {/* Sección Derecha - Botones de Acción */}
            <ActionButtons matchData={matchData} />
          </div>

          {/* Indicador inferior */}
          <BottomIndicator />
        </div>
      </div>
    </div>
  );
}

export default App;