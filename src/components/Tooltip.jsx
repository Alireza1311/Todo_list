import React, { useRef, useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
// import './Tooltip.css';

const Tooltip = ({ text, children }) => {
  const wrapperRef = useRef(null);
  const tooltipRef = useRef(null);
  const [show, setShow] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [position, setPosition] = useState('top');
  const [bgColor, setBgColor] = useState('rgba(0,0,0,0.75)');

  const handleShow = () => {
    setShow(true);
    if (wrapperRef.current) {
      const icon = wrapperRef.current.querySelector('*');
      if (icon) {
        const computedColor = window.getComputedStyle(icon).color;
        setBgColor(computedColor);
      }
    }
  };

  const handleHide = () => setShow(false);

  useEffect(() => {
    if (!show || !wrapperRef.current || !tooltipRef.current) return;

    const triggerRect = wrapperRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();

    const canShowTop = triggerRect.top > tooltipRect.height + 12;
    const pos = canShowTop ? 'top' : 'bottom';
    const top = canShowTop
      ? triggerRect.top - tooltipRect.height - 8 + window.scrollY
      : triggerRect.bottom + 8 + window.scrollY;
    const left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2 + window.scrollX;

    setCoords({ top: Math.max(top, 8), left: Math.max(left, 8) });
    setPosition(pos);
  }, [show]);

  return (
    <>
      <span
        ref={wrapperRef}
        className="tooltip-trigger"
        onMouseEnter={handleShow}
        onMouseLeave={handleHide}
      >
        {children}
      </span>

      {show &&
        ReactDOM.createPortal(
          <div
            ref={tooltipRef}
            className={`tooltip-text ${position}`}
            style={{ top: coords.top, left: coords.left, backgroundColor: bgColor }}
          >
            {text}
            <div className="tooltip-arrow" style={{ borderTopColor: bgColor, borderBottomColor: bgColor }} />
          </div>,
          document.body
        )}
    </>
  );
};

export default Tooltip;
