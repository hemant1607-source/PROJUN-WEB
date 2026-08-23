import React from 'react';
import { GameType } from '../../types';
import { GamesHub } from '../games/GamesHub';

interface ExploreActivitiesPageProps {
  onStartGame: (gameType: GameType) => void;
}

export const ExploreActivitiesPage: React.FC<ExploreActivitiesPageProps> = ({ onStartGame }) => {
  return (
    <div style={{ width: '100%' }}>
      <GamesHub onStartGame={onStartGame} />
    </div>
  );
};
