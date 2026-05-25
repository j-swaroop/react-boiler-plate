import React from 'react';
import { useAppContext } from '../../customHooks/useAppContext.js';
import '../../assets/scss/components/sharedComponents/_circular-progress-bar.scss';

const CircularProgressBar = () => {
  const { appImages } = useAppContext();

  const handleMouseUp = e => {
    e.stopPropagation();
  };

  return (
    <div className="loading-animation initial-loader translucent-background" onMouseUp={handleMouseUp}>
      <img src={appImages['loader.gif']} alt="Loading..." />
    </div>
  );
};

export default CircularProgressBar;
