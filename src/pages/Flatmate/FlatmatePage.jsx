import React, { useState } from 'react';
import FlatmateHero from './FlatmateHero';
import Localities from '../../components/Localities'; // Reuse localities quick-filters
import RoomsList from './RoomsList';
import FlatmateProfiles from './FlatmateProfiles';
import PostRequirementsBanner from './PostRequirementsBanner';

export default function FlatmatePage() {
  const [selectedLoc, setSelectedLoc] = useState('');

  return (
    <div className="flatmate-page-wrapper">
      <FlatmateHero />
      <Localities showSpaces={false} selectedLoc={selectedLoc} onLocSelect={setSelectedLoc} />
      <RoomsList selectedLoc={selectedLoc} />
      <FlatmateProfiles selectedLoc={selectedLoc} />
      <PostRequirementsBanner />
    </div>
  );
}
