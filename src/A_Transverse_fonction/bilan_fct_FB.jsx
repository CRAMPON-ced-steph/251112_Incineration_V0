// Données de composition élémentaire des boues
const CHONSCL_DATA = {
  'PRIMAIRE': { C: 49.7, H: 6.8, O: 34.3, N: 7, S: 1.5, Cl: 0.7 },
  'MIXTE': { C: 54.2, H: 8, O: 29.3, N: 7.2, S: 1.3, Cl: 0 },
  'BIOLOGIQUE': { C: 54.2, H: 8, O: 29.3, N: 7.2, S: 1.3, Cl: 0 },
  'DIGEREE': { C: 52.7, H: 7.6, O: 30.7, N: 5.8, S: 2.2, Cl: 1 },
  'GRAISSE': { C: 75, H: 10.4, O: 12.5, N: 0.5, S: 1.5, Cl: 0 },
  'REFUS DEGRILLAGE': { C: 56, H: 8, O: 32, N: 3.5, S: 0.5, Cl: 0 },
  'GAZ NATUREL': { C: 89.8, H: 7.5, O: 0.6, N: 0.9, S: 1.2, Cl: 0 },
  'FIOUL': { C: 85.8, H: 13.4, O: 0.15, N: 0.15, S: 0.5, Cl: 0 }
};

const CHONSCL_PRECISION = {
  'PRIMAIRE': { C: 3, H: 0.5, O: 4.5, N: 1.6, S: 1, Cl: 0.7 },
  'MIXTE': { C: 3.7, H: 0.6, O: 4, N: 1.6, S: 0.5, Cl: 0 },
  'BIOLOGIQUE': { C: 3.7, H: 0.6, O: 4, N: 1.6, S: 0.5, Cl: 0 },
  'DIGEREE': { C: 2.3, H: 1.4, O: 3.7, N: 1.1, S: 1.6, Cl: 0.5 },
  'GRAISSE': { C: 0, H: 0, O: 0, N: 0, S: 0, Cl: 0 },
  'REFUS DEGRILLAGE': { C: 0, H: 0, O: 0, N: 0, S: 0, Cl: 0 }
};

const PCI_KJ_KGMV = {
  'PRIMAIRE': 200017.34,
  'MIXTE': 23570.68,
  'BIOLOGIQUE': 23570.68,
  'DIGEREE': 22662.56,
  'GRAISSE': 36399.02,
  'REFUS DEGRILLAGE': 24237.38
};

const PCI_KCAL_KGMV = {
  'PRIMAIRE': 4781.06,
  'MIXTE': 5629.76,
  'BIOLOGIQUE': 5629.76,
  'DIGEREE': 5412.86,
  'GRAISSE': 8717.64,
  'REFUS DEGRILLAGE': 5789
};

// Fonctions principales
export const CHONSCl_boue = (element, typeBoue) => {
  return CHONSCL_DATA[typeBoue]?.[element] || 0;
};

export const CHONSCl_boue_precision = (element, typeBoue) => {
  return CHONSCL_PRECISION[typeBoue]?.[element] || 0;
};

export const PCI_kJ_kgMV = (typeBoue) => {
  return PCI_KJ_KGMV[typeBoue] || 0;
};

export const PCI_kcal_kgMV = (typeBoue) => {
  return PCI_KCAL_KGMV[typeBoue] || 0;
};

export const PCI_kcal_kg = (typeComb, MS, MV, PCI) => {
  if (typeComb === 'boue') {
    return (MS / 100) * (MV / 100) * PCI - ((1 - MS / 100) * 598);
  }
  if (typeComb === 'GAZ NATUREL') return 10187;
  if (typeComb === 'FIOUL') return 10223;
  return 0;
};

export const PCS_kcal_kgMV = (PCI_kcal_kgMV, H) => {
  return PCI_kcal_kgMV + 598 * 9 * H / 100;
};

export const PCS_kcal_kg = (PCI_kcal_kg, MS, MV, H) => {
  return PCI_kcal_kg + 598 * (9 * MS / 100 * MV / 100 * H / 100 + (100 - MS) / 100);
};

export const densityCombustible = (typeComb) => {
  const densities = {
    'GAZ NATUREL': 0.87,
    'FIOUL': 0.84
  };
  return densities[typeComb] || 0;
};

export const rhoCombustible = (typeComb) => {
  return densityCombustible(typeComb);
};

export const PCI = (C, H, O, N, S, MS, MV) => {
  const PCIkcal = 81.4 * C + 285.6 * H + 21.6 * S - 30 * (O + N);
  return (MS / 100) * (MV / 100) * PCIkcal - 598 * (1 - MS / 100);
};

// Fonctions de calcul thermodynamique
export const cp_air = (T) => {
  const cp = 0.241 * T + 0.000044 * T ** 2 / 2;
  return cp * 4.1868 / 3600;
};

export const cp_h2o = (T) => {
  const cp = 0.427 * T + 0.000161 / 2 * T ** 2;
  return cp * 4.1868 / 3600;
};

export const cp_dt_co2 = (T) => {
  const cp = 0.226 * T + 93e-6 / 2 * T ** 2;
  return cp * 4.1868 / 3600;
};

export const cp_dt_n2 = (T) => {
  const cp = 0.239 * T + 0.000054 / 2 * T ** 2;
  return cp * 4.1868 / 3600;
};

export const cp_dt_o2 = (T) => {
  const cp = 0.225 * T + 0.000049 / 2 * T ** 2;
  return cp * 4.1868 / 3600;
};

export const cp_dt_so2 = (T) => {
  const cp = 0.164 * T + 0.000051 / 2 * T ** 2;
  return cp * 4.1868 / 3600;
};

export const cp_dt_hcl = (T) => {
  const cp = 0.19 * T + 23 * T ** 2 / 2000000;
  return cp * 4.1868 / 3600;
};

export const cp_dt_h2 = (T) => {
  const cp = 3.393 * T + 401.8 / 2000000 * T ** 2;
  return cp * 4.1868 / 3600;
};

export const cp_dt_co = (T) => {
  const cp = 0.2473 * T + 42.84 / 2000000 * T ** 2;
  return cp * 4.1868 / 3600;
};

// Calculs de débits et volumes
export const calculDebitPT = (debitTheoVol, pressionMmce, temperature) => {
  return debitTheoVol * (10.33 / (10.33 + 0.001 * pressionMmce)) * 
         ((273.159 + temperature) / 273.159);
};

export const calculDebitPT_Nm3 = (debitTheoVol, pressionMmce, temperature) => {
  return debitTheoVol * (273.159 / (273.159 + temperature)) * 
         ((10.33 + pressionMmce * 0.001) / 10.33);
};

export const surface = (diametre) => {
  return Math.PI * (diametre ** 2) / 4;
};

export const vitesse = (Q, S) => {
  return Q / (3600 * S);
};

// Enthalpie des fumées
export const H_Fumees = (MFCOTot, MFCO2Tot, MFH2OTot, MFH2Tot, MFN2Tot, MFO2Tot, MFSO2Reel, MFHClTot, T) => {
  const qCO = MFCOTot * cp_dt_co(T);
  const qCO2 = MFCO2Tot * cp_dt_co2(T);
  const qH2O = MFH2OTot * cp_dt_h2o(T);
  const qH2 = MFH2Tot * cp_dt_h2(T);
  const qN2 = MFN2Tot * cp_dt_n2(T);
  const qO2 = MFO2Tot * cp_dt_o2(T);
  const qSO2 = MFSO2Reel * cp_dt_so2(T);
  const qHCl = MFHClTot * cp_dt_hcl(T);
  
  return qCO + qCO2 + qH2O + qH2 + qN2 + qO2 + qSO2 + qHCl;
};

// Composant React exemple
import React, { useState } from 'react';

export const BoueCalculator = () => {
  const [typeBoue, setTypeBoue] = useState('PRIMAIRE');
  const [element, setElement] = useState('C');
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const value = CHONSCl_boue(element, typeBoue);
    const precision = CHONSCl_boue_precision(element, typeBoue);
    setResult({ value, precision });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Calculateur de composition de boue</h2>
      
      <div className="mb-4">
        <label className="block mb-2">Type de boue:</label>
        <select 
          value={typeBoue} 
          onChange={(e) => setTypeBoue(e.target.value)}
          className="border p-2 rounded"
        >
          {Object.keys(CHONSCL_DATA).map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-2">Élément:</label>
        <select 
          value={element} 
          onChange={(e) => setElement(e.target.value)}
          className="border p-2 rounded"
        >
          {['C', 'H', 'O', 'N', 'S', 'Cl'].map(el => (
            <option key={el} value={el}>{el}</option>
          ))}
        </select>
      </div>

      <button 
        onClick={handleCalculate}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Calculer
      </button>

      {result && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          < p >Valeur: {result.value}%</p>
          < p >Précision: ±{result.precision}%</p>
        </div>
      )}
    </div>
  );
};
