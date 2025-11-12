import React, { useState, useEffect } from 'react';
import OpexDashboard from '../../G_Graphiques/Dashboard/OpexDashboard';

const FBopex = ({ innerData, setInnerData,currentLanguage = 'fr' }) => {
  return (
    <OpexDashboard 
      equipmentType="FB" 
      innerData={innerData} 
      setInnerData={setInnerData} 
    />
  );
};

export default FBopex;
