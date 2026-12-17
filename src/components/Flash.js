import { useLocation } from 'react-router-dom';

// Одноразовое сообщение: передаётся при переходе через navigate(to, { state: { flash } })
export default function Flash() {
  const flash = useLocation().state?.flash;
  if (!flash) return null;
  return (
    <div className={`flash flash-${flash.type}`}>
      <div className="container">{flash.text}</div>
    </div>
  );
}
