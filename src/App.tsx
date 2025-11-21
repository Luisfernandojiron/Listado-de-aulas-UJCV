import { useState, useMemo, useRef, useEffect } from "react";
import { Building2, FlaskConical, Clock, User, BookOpen, GraduationCap, X, ChevronDown } from "lucide-react";

// ===== ESTILOS CSS EN EL COMPONENTE =====
const styles = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .app-container {
    min-height: 100vh;
    background: linear-gradient(to bottom right, #ffffff, #f9fafb, #f3f4f6);
    padding: 1rem;
  }

  @media (min-width: 768px) {
    .app-container {
      padding: 2rem;
    }
  }

  .content-wrapper {
    max-width: 80rem;
    margin: 0 auto;
  }

  /* Header */
  .header {
    text-align: center;
    margin-bottom: 1.5rem;
  }

  .title {
    font-size: 1.875rem;
    font-weight: bold;
    color: #111827;
    margin-bottom: 0.5rem;
  }

  .subtitle {
    color: #4b5563;
  }

  /* Stats Cards */
  .stats-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  @media (min-width: 768px) {
    .stats-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .stat-card {
    background: white;
    padding: 1rem;
    border-radius: 0.75rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    border: none;
  }

  .stat-card.total {
    border-color: transparent;
  }

  .stat-card.available {
    border-color: transparent;
  }

  .stat-card.occupied {
    border-color: transparent;
  }

  .stat-label {
    font-size: 0.875rem;
    color: #4b5563;
    margin-bottom: 0.25rem;
  }

  .stat-value {
    font-size: 1.875rem;
    font-weight: bold;
  }

  .stat-value.total {
    color: #111827;
  }

  .stat-value.available {
    color: #0891b2;
  }

  .stat-value.occupied {
    color: #e11d48;
  }

  /* Filters */
  .filters-card {
    background: white;
    padding: 1.5rem;
    border-radius: 0.75rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    border: none;
    margin-bottom: 1.5rem;
  }

  .filters-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #111827;
    margin-bottom: 1rem;
  }

  .filters-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  @media (min-width: 768px) {
    .filters-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 1024px) {
    .filters-grid {
      grid-template-columns: repeat(5, 1fr);
    }
  }

  .filter-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .filter-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #374151;
  }

  /* Select Component */
  .select-wrapper {
    position: relative;
  }

  .select-button {
    width: 100%;
    height: 2.25rem;
    padding: 0.5rem 0.75rem;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    text-align: left;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .select-button:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.08);
  }

  .select-button:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .select-button.placeholder {
    color: #9ca3af;
  }

  .select-icon {
    transition: transform 0.2s;
  }

  .select-icon.open {
    transform: rotate(180deg);
  }

  .select-overlay {
    position: fixed;
    inset: 0;
    z-index: 10;
  }

  .select-dropdown {
    position: absolute;
    z-index: 20;
    width: 100%;
    margin-top: 0.25rem;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    max-height: 15rem;
    overflow-y: auto;
  }

  .select-option {
    width: 100%;
    padding: 0.5rem 0.75rem;
    font-size: 0.875rem;
    text-align: left;
    border: none;
    background: white;
    cursor: pointer;
    transition: background-color 0.15s;
  }

  .select-option:hover {
    background: #f3f4f6;
  }

  .select-option:focus {
    outline: none;
    background: #f3f4f6;
  }

  /* Input Component */
  .input-field {
    width: 100%;
    height: 2.25rem;
    padding: 0.5rem 0.75rem;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    transition: all 0.2s;
    font-family: inherit;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .input-field::placeholder {
    color: #9ca3af;
  }

  .input-field:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.08);
  }

  .input-field:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  /* Selector de Hora Personalizado */
  .time-selector-wrapper {
    position: relative;
    width: 100%;
  }

  .time-selector-button {
    width: 100%;
    height: 2.25rem;
    padding: 0.5rem 0.75rem 0.5rem 2.5rem;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    text-align: left;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    transition: all 0.2s;
    font-family: inherit;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .time-selector-button:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.08);
  }

  .time-selector-button:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .time-selector-button.placeholder {
    color: #9ca3af;
  }

  .time-selector-button.has-value {
    color: #111827;
    font-weight: 500;
  }

  .time-icon {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    color: #6b7280;
    pointer-events: none;
  }

  .time-selector-dropdown {
    position: absolute;
    z-index: 30;
    width: 100%;
    margin-top: 0.25rem;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    overflow: hidden;
  }

  .time-header {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    color: white;
    padding: 1rem;
    text-align: center;
  }

  .time-display {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
  }

  .time-period {
    font-size: 0.875rem;
    opacity: 0.9;
  }

  .time-selector-body {
    padding: 1rem;
  }

  .time-sliders {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .time-slider-group {
    flex: 1;
  }

  .slider-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 500;
    color: #374151;
    margin-bottom: 0.5rem;
    text-align: center;
  }

  .slider-container {
    position: relative;
    background: #f3f4f6;
    border-radius: 1rem;
    padding: 0.75rem;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  .slider-value {
    position: absolute;
    top: -1.5rem;
    left: 50%;
    transform: translateX(-50%);
    background: #3b82f6;
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 0.375rem;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .slider {
    width: 100%;
    height: 6px;
    border-radius: 3px;
    background: #d1d5db;
    outline: none;
    -webkit-appearance: none;
  }

  .slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }

  .slider::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }

  .quick-times {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
  }

  .quick-time-btn {
    padding: 0.5rem;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    background: white;
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.15s;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .quick-time-btn:hover {
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
    box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
  }

  .time-selector-footer {
    padding: 1rem;
    background: #f9fafb;
    border-top: 1px solid #e5e7eb;
    display: flex;
    gap: 0.5rem;
  }

  .time-footer-btn {
    flex: 1;
    padding: 0.5rem;
    border: none;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .time-footer-btn.primary {
    background: #3b82f6;
    color: white;
    box-shadow: 0 2px 4px -1px rgba(59, 130, 246, 0.2);
  }

  .time-footer-btn.primary:hover {
    background: #2563eb;
    box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
  }

  .time-footer-btn.secondary {
    background: white;
    color: #374151;
    border: 1px solid #e5e7eb;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .time-footer-btn.secondary:hover {
    background: #f3f4f6;
    box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.08);
  }

  /* Table */
  .table-card {
    background: white;
    border-radius: 0.75rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    border: none;
    overflow: hidden;
  }

  .table-wrapper {
    overflow-x: auto;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
  }

  .table-header {
    background: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
  }

  .table-header th {
    padding: 0.75rem 1rem;
    text-align: left;
    font-size: 0.875rem;
    font-weight: 600;
    color: #111827;
  }

  .table-row {
    border-bottom: 1px solid #e5e7eb;
    cursor: pointer;
    transition: background-color 0.15s;
  }

  .table-row:hover {
    background: #f9fafb;
  }

  .table-cell {
    padding: 0.75rem 1rem;
    font-size: 0.875rem;
  }

  .table-cell.code {
    font-weight: 500;
    color: #111827;
  }

  .table-cell.regular {
    color: #374151;
  }

  .status-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .status-badge.available {
    background: #cffafe;
    color: #164e63;
  }

  .status-badge.occupied {
    background: #ffe4e6;
    color: #881337;
  }

  .empty-state {
    text-align: center;
    padding: 3rem 1rem;
    color: #9ca3af;
  }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: rgba(0, 0, 0, 0.5);
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
  }

  .modal-content {
    position: relative;
    background: white;
    border-radius: 0.5rem;
    border: none;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    width: 100%;
    max-width: 32rem;
    max-height: 90vh;
    overflow-y: auto;
  }

  .modal-header {
    position: sticky;
    top: 0;
    background: white;
    border-bottom: 1px solid #e5e7eb;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .modal-title-section h2 {
    font-size: 1.25rem;
    font-weight: 600;
    color: #111827;
  }

  .modal-title-section p {
    font-size: 0.875rem;
    color: #4b5563;
    margin-top: 0.25rem;
  }

  .modal-header-right {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .modal-status {
    padding: 0.25rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .modal-status.available {
    background: #cffafe;
    color: #164e63;
  }

  .modal-status.occupied {
    background: #ffe4e6;
    color: #881337;
  }

  .close-button {
    padding: 0.25rem;
    border-radius: 0.375rem;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: background-color 0.15s;
  }

  .close-button:hover {
    background: #f3f4f6;
  }

  .close-button:focus {
    outline: none;
  }

  .modal-body {
    padding: 1rem 1.5rem;
  }

  .info-section {
    margin-bottom: 1.5rem;
  }

  .info-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #4b5563;
    margin-bottom: 0.5rem;
  }

  .info-header svg {
    color: #3b82f6;
  }

  .info-header span {
    font-weight: 500;
  }

  .info-content {
    margin-left: 1.75rem;
    color: #111827;
  }

  .alert-box {
    background: #cffafe;
    border: none;
    border-radius: 0.5rem;
    padding: 1rem;
    color: #164e63;
    margin-bottom: 1.5rem;
    box-shadow: 0 2px 4px -1px rgba(34, 211, 238, 0.2);
  }

  .schedule-list {
    margin-left: 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .schedule-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #f9fafb;
    padding: 0.75rem;
    border-radius: 0.5rem;
    border: none;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .schedule-day {
    color: #374151;
    font-weight: 500;
  }

  .schedule-time {
    color: #111827;
  }

  .schedule-empty {
    background: #f9fafb;
    padding: 0.75rem;
    border-radius: 0.5rem;
    border: none;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    color: #9ca3af;
    text-align: center;
  }

  .modal-footer {
    position: sticky;
    bottom: 0;
    background: #f9fafb;
    border-top: 1px solid #e5e7eb;
    padding: 1rem 1.5rem;
  }

  .footer-button {
    width: 100%;
    height: 2.5rem;
    padding: 0 1rem;
    background: #1f2937;
    color: white;
    border: none;
    border-radius: 0.375rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 2px 4px -1px rgba(31, 41, 55, 0.2);
  }

  .footer-button:hover {
    background: #111827;
    box-shadow: 0 4px 8px -2px rgba(31, 41, 55, 0.3);
  }

  .footer-button:focus {
    outline: none;
  }
`;

// ===== CONFIGURACIÓN =====
const roomCountsByModule = {
  "Módulo A": 6,
  "Módulo B": 6,
  "Módulo C": 8,
  "Módulo D": 4,
  "Módulo Psicología": 3,
  "Laboratorios": 4
};

const modules = [
  { name: "Módulo A", icon: Building2 },
  { name: "Módulo B", icon: Building2 },
  { name: "Módulo C", icon: Building2 },
  { name: "Módulo D", icon: Building2 },
  { name: "Módulo Psicología", icon: Building2 },
  { name: "Laboratorios", icon: FlaskConical },
];

const daysOfWeek = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

// ===== DATOS DE EJEMPLO =====
const generateRoomsData = () => {
  const allRooms = [];
  
  Object.entries(roomCountsByModule).forEach(([moduleName, count]) => {
    const moduleLetter = moduleName.includes("Módulo") 
      ? moduleName.charAt(moduleName.length - 1)
      : moduleName.charAt(0);
    
    for (let i = 1; i <= count; i++) {
      const roomCode = `${moduleLetter}${i.toString().padStart(2, "0")}`;
      const isOccupied = Math.random() > 0.6;
      
      allRooms.push({
        id: `${moduleName}-${i}`,
        code: roomCode,
        module: moduleName,
        className: isOccupied ? `Clase Ejemplo ${i}` : undefined,
        professor: isOccupied ? `Prof. Ejemplo ${i}` : undefined,
        coordinator: isOccupied ? `Coord. Ejemplo ${i}` : "",
        schedule: isOccupied ? [
          { day: daysOfWeek[i % 6], startTime: "08:00", endTime: "10:00" },
          { day: daysOfWeek[(i + 1) % 6], startTime: "14:00", endTime: "16:00" }
        ] : [],
        isAvailable: !isOccupied,
      });
    }
  });
  
  return allRooms;
};

// ===== SELECTOR DE HORA PERSONALIZADO =====
const TimeSelector = ({ value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hours, setHours] = useState(8);
  const [minutes, setMinutes] = useState(0);
  const wrapperRef = useRef(null);

  // Inicializar con el valor actual
  useEffect(() => {
    if (value) {
      const [h, m] = value.split(':').map(Number);
      setHours(h);
      setMinutes(m);
    }
  }, [value]);

  // Cerrar al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatTime = (h, m) => {
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  const getDisplayTime = () => {
    if (!value) return placeholder;
    const [h, m] = value.split(':').map(Number);
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 || 12;
    return `${displayHour}:${m.toString().padStart(2, '0')} ${period}`;
  };

  const handleQuickTime = (time) => {
    const [h, m] = time.split(':').map(Number);
    setHours(h);
    setMinutes(m);
  };

  const handleConfirm = () => {
    onChange(formatTime(hours, minutes));
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange('');
    setIsOpen(false);
  };

  const currentTime = formatTime(hours, minutes);
  const displayHour = hours % 12 || 12;
  const period = hours >= 12 ? 'PM' : 'AM';

  return (
    <div className="time-selector-wrapper" ref={wrapperRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`time-selector-button ${value ? 'has-value' : 'placeholder'}`}
      >
        <Clock className="time-icon" size={16} />
        <span>{getDisplayTime()}</span>
        <ChevronDown className={`select-icon ${isOpen ? 'open' : ''}`} size={16} />
      </button>
      
      {isOpen && (
        <div className="time-selector-dropdown">
          <div className="time-header">
            <div className="time-display">
              {displayHour}:{minutes.toString().padStart(2, '0')}
            </div>
            <div className="time-period">{period}</div>
          </div>
          
          <div className="time-selector-body">
            <div className="time-sliders">
              <div className="time-slider-group">
                <span className="slider-label">Hora</span>
                <div className="slider-container">
                  <div className="slider-value">{hours.toString().padStart(2, '0')}h</div>
                  <input
                    type="range"
                    min="0"
                    max="23"
                    value={hours}
                    onChange={(e) => setHours(parseInt(e.target.value))}
                    className="slider"
                  />
                </div>
              </div>
              
              <div className="time-slider-group">
                <span className="slider-label">Minutos</span>
                <div className="slider-container">
                  <div className="slider-value">{minutes.toString().padStart(2, '0')}m</div>
                  <input
                    type="range"
                    min="0"
                    max="55"
                    step="5"
                    value={minutes}
                    onChange={(e) => setMinutes(parseInt(e.target.value))}
                    className="slider"
                  />
                </div>
              </div>
            </div>
            
            <div className="quick-times">
              <button className="quick-time-btn" onClick={() => handleQuickTime('08:00')}>8:00 AM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('09:00')}>9:00 AM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('10:00')}>10:00 AM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('11:00')}>11:00 AM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('12:00')}>12:00 PM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('13:00')}>1:00 PM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('14:00')}>2:00 PM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('15:00')}>3:00 PM</button>
              <button className="quick-time-btn" onClick={() => handleQuickTime('16:00')}>4:00 PM</button>
            </div>
          </div>
          
          <div className="time-selector-footer">
            <button className="time-footer-btn secondary" onClick={handleClear}>
              Limpiar
            </button>
            <button className="time-footer-btn primary" onClick={handleConfirm}>
              Aplicar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ===== COMPONENTE SELECT MEJORADO =====
const SimpleSelect = ({ value, onChange, options, placeholder, optionLabels = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const getDisplayValue = (val) => {
    return optionLabels[val] || val;
  };
  
  return (
    <div className="select-wrapper">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`select-button ${!value ? 'placeholder' : ''}`}
      >
        <span>{value ? getDisplayValue(value) : placeholder}</span>
        <ChevronDown className={`select-icon ${isOpen ? 'open' : ''}`} size={16} />
      </button>
      
      {isOpen && (
        <>
          <div className="select-overlay" onClick={() => setIsOpen(false)} />
          <div className="select-dropdown">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className="select-option"
              >
                {getDisplayValue(option)}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ===== COMPONENTE INPUT REGULAR =====
const SimpleInput = ({ type = "text", value, onChange, placeholder }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="input-field"
    />
  );
};

// ===== MODAL DE DETALLES =====
const RoomDetailsModal = ({ room, onClose }) => {
  if (!room) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={onClose} />
      
      <div className="modal-content">
        <div className="modal-header">
          <div className="modal-title-section">
            <h2>Aula {room.code}</h2>
            <p>{room.module}</p>
          </div>
          <div className="modal-header-right">
            <span className={`modal-status ${room.isAvailable ? 'available' : 'occupied'}`}>
              {room.isAvailable ? "Disponible" : "Ocupada"}
            </span>
            <button onClick={onClose} className="close-button">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {room.isAvailable ? (
            <div className="alert-box">
              Esta aula está disponible para ser asignada.
            </div>
          ) : (
            <>
              <div className="info-section">
                <div className="info-header">
                  <BookOpen size={20} />
                  <span>Clase:</span>
                </div>
                <div className="info-content">{room.className}</div>
              </div>

              <div className="info-section">
                <div className="info-header">
                  <User size={20} />
                  <span>Docente:</span>
                </div>
                <div className="info-content">{room.professor}</div>
              </div>

              <div className="info-section">
                <div className="info-header">
                  <GraduationCap size={20} />
                  <span>Coordinador:</span>
                </div>
                <div className="info-content">{room.coordinator}</div>
              </div>
            </>
          )}

          <div className="info-section">
            <div className="info-header">
              <Clock size={20} />
              <span>Horario:</span>
            </div>
            <div className="schedule-list">
              {room.schedule.length > 0 ? (
                room.schedule.map((slot, index) => (
                  <div key={index} className="schedule-item">
                    <span className="schedule-day">{slot.day}</span>
                    <span className="schedule-time">
                      {slot.startTime} - {slot.endTime}
                    </span>
                  </div>
                ))
              ) : (
                <div className="schedule-empty">
                  Sin horarios asignados
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="footer-button">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

// ===== COMPONENTE PRINCIPAL =====
export default function App() {
  const [rooms] = useState(generateRoomsData());
  const [selectedRoom, setSelectedRoom] = useState(null);
  
  const [statusFilter, setStatusFilter] = useState("todos");
  const [moduleFilter, setModuleFilter] = useState("todos");
  const [coordinatorFilter, setCoordinatorFilter] = useState("todos");
  const [startTimeFilter, setStartTimeFilter] = useState("");
  const [endTimeFilter, setEndTimeFilter] = useState("");

  // Opciones traducidas para los filtros
  const statusOptions = {
    "todos": "Todos los estados",
    "disponible": "Disponible", 
    "ocupada": "Ocupada"
  };

  const moduleOptions = {
    "todos": "Todos los módulos",
    "Módulo A": "Módulo A",
    "Módulo B": "Módulo B", 
    "Módulo C": "Módulo C",
    "Módulo D": "Módulo D",
    "Módulo Psicología": "Módulo Psicología",
    "Laboratorios": "Laboratorios"
  };

  const uniqueCoordinators = useMemo(() => 
    Array.from(new Set(rooms.map(r => r.coordinator).filter(c => c))),
    [rooms]
  );

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      if (statusFilter === "disponible" && !room.isAvailable) return false;
      if (statusFilter === "ocupada" && room.isAvailable) return false;
      if (moduleFilter !== "todos" && room.module !== moduleFilter) return false;
      if (coordinatorFilter !== "todos" && room.coordinator !== coordinatorFilter) return false;
      
      if (startTimeFilter && endTimeFilter && room.schedule.length > 0) {
        const hasOverlap = room.schedule.some(slot => {
          return slot.startTime < endTimeFilter && slot.endTime > startTimeFilter;
        });
        if (!hasOverlap) return false;
      }
      
      return true;
    });
  }, [rooms, statusFilter, moduleFilter, coordinatorFilter, startTimeFilter, endTimeFilter]);

  const stats = useMemo(() => ({
    total: filteredRooms.length,
    available: filteredRooms.filter(r => r.isAvailable).length,
    occupied: filteredRooms.filter(r => !r.isAvailable).length
  }), [filteredRooms]);

  return (
    <>
      <style>{styles}</style>
      
      <div className="app-container">
        <div className="content-wrapper">
          <div className="header">
            <h1 className="title">Gestión de Aulas</h1>
            <p className="subtitle">Consulta la disponibilidad de aulas</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card total">
              <p className="stat-label">Total de aulas</p>
              <p className="stat-value total">{stats.total}</p>
            </div>
            <div className="stat-card available">
              <p className="stat-label">Disponibles</p>
              <p className="stat-value available">{stats.available}</p>
            </div>
            <div className="stat-card occupied">
              <p className="stat-label">Ocupadas</p>
              <p className="stat-value occupied">{stats.occupied}</p>
            </div>
          </div>

          <div className="filters-card">
            <h3 className="filters-title">Filtros</h3>
            <div className="filters-grid">
              <div className="filter-group">
                <label className="filter-label">Estado:</label>
                <SimpleSelect
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={["todos", "disponible", "ocupada"]}
                  optionLabels={statusOptions}
                  placeholder="Seleccionar estado"
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">Módulo:</label>
                <SimpleSelect
                  value={moduleFilter}
                  onChange={setModuleFilter}
                  options={["todos", ...modules.map(m => m.name)]}
                  optionLabels={moduleOptions}
                  placeholder="Seleccionar módulo"
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">Coordinador:</label>
                <SimpleSelect
                  value={coordinatorFilter}
                  onChange={setCoordinatorFilter}
                  options={["todos", ...uniqueCoordinators]}
                  placeholder="Seleccionar coordinador"
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">Hora inicio:</label>
                <TimeSelector
                  value={startTimeFilter}
                  onChange={setStartTimeFilter}
                  placeholder="Seleccionar hora"
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">Hora fin:</label>
                <TimeSelector
                  value={endTimeFilter}
                  onChange={setEndTimeFilter}
                  placeholder="Seleccionar hora"
                />
              </div>
            </div>
          </div>

          <div className="table-card">
            <div className="table-wrapper">
              <table className="data-table">
                <thead className="table-header">
                  <tr>
                    <th>Aula</th>
                    <th>Módulo</th>
                    <th>Estado</th>
                    <th>Clase</th>
                    <th>Docente</th>
                    <th>Coordinador</th>
                    <th>Horarios</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRooms.map(room => (
                    <tr key={room.id} className="table-row" onClick={() => setSelectedRoom(room)}>
                      <td className="table-cell code">{room.code}</td>
                      <td className="table-cell regular">{room.module}</td>
                      <td className="table-cell">
                        <span className={`status-badge ${room.isAvailable ? 'available' : 'occupied'}`}>
                          {room.isAvailable ? "Disponible" : "Ocupada"}
                        </span>
                      </td>
                      <td className="table-cell regular">{room.className || "-"}</td>
                      <td className="table-cell regular">{room.professor || "-"}</td>
                      <td className="table-cell regular">{room.coordinator || "-"}</td>
                      <td className="table-cell regular">
                        {room.schedule.length > 0 ? (
                          <span>
                            {room.schedule[0].day} {room.schedule[0].startTime}-{room.schedule[0].endTime}
                            {room.schedule.length > 1 && ` +${room.schedule.length - 1}`}
                          </span>
                        ) : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredRooms.length === 0 && (
              <div className="empty-state">
                No se encontraron aulas con los filtros seleccionados
              </div>
            )}
          </div>
        </div>

        {selectedRoom && (
          <RoomDetailsModal 
            room={selectedRoom} 
            onClose={() => setSelectedRoom(null)} 
          />
        )}
      </div>
    </>
  );
}  