import { useState } from 'react';
import StartScreen from '@/game/StartScreen';
import MazeGame from '@/game/MazeGame';
import SuccessScreen from '@/game/SuccessScreen';

type Screen = 'start' | 'game' | 'success';

const Index = () => {
  const [screen, setScreen] = useState<Screen>('start');

  return (
    <>
      {screen === 'start' && <StartScreen onStart={() => setScreen('game')} />}
      {screen === 'game' && <MazeGame onSuccess={() => setScreen('success')} />}
      {screen === 'success' && <SuccessScreen onPlayAgain={() => setScreen('start')} />}
    </>
  );
};

export default Index;
