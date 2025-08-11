import React from 'react';
import '../App.css';
import { Button } from './Button';
import './HeroSection.css';

function HeroSection() {
  const youtubeVideoUrl = 'https://www.youtube.com/watch?v=biyQzy2yRUA';

  const handleStartButtonClick = () => {
    window.open(youtubeVideoUrl, '_blank');
  };
  
  const wikiUrl = 'https://hr.wikipedia.org/wiki/Matrica_(matematika)';

  const handleWikiStartButtonClick = () => {
    window.open(wikiUrl, '_blank');
  };
  // kada se klikne botun ZAPOČNIMO samo te spusti dole di su card-ovi
  return (
    <div className='hero-container'>
      <video src='/videos/video-2.mp4' autoPlay loop muted />
      <h1>MATRICE</h1>
      <p>Sve što trebate znati o njima</p>
      <div className='hero-btns'>
        <Button
          className='btns'
          buttonStyle='btn--outline'
          buttonSize='btn--large'
          onClick={handleWikiStartButtonClick}
        >
          ZAPOČNIMO 
        </Button> 
      
        <Button
          className='btns'
          buttonStyle='btn--primary'
          buttonSize='btn--large'
          onClick={handleStartButtonClick}
        >
          INSTRUKCIJSKI VIDEO <i className='far fa-play-circle' />
        </Button>
      </div>
    </div>
  );
}

export default HeroSection;
