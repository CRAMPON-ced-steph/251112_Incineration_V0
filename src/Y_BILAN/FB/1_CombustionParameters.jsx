
import React, { useState, useEffect, useCallback } from 'react';

const CombustionParameters = ({ innerData, currentLanguage = 'fr' }) => {
  const [fonctionnement, setFonctionnement] = useState({
    daysPerWeek: 7,
    hoursPerDay: 24,
  });

  const [metauxLourds, setMetauxLourds] = useState({
    Al: 6000,
    As: 20,
    Cd: 10,
    Cr: 80,
    Cu: 400,
    Fe: 6000,
  });

  const columns = [
    'Masse [kg/h]',
    'Siccité [%]',
    'MV [%]',
    'Matière brute [kg/h]',
    'Matière volatile [kg/h]',
    'Matière minérale [kg/h]',
    'Eau extraite [kg/h]',
    'C%',
    'H%',
    'O%',
    'N%',
    'S%',
    'Cl%',
    'SUM CHONS',
  ];

  const rows = [
    { name: 'PRIMAIRE', data: {} },
    { name: 'MIXTE', data: {} },
    { name: 'BIOLOGIQUE', data: {} },
    { name: 'DIGEREE', data: {} },
    { name: 'GRAISSE', data: {} },
    { name: 'REFUS DEGRILLAGE', data: {} },
    { name: 'GAZ NATUREL', data: {} },
    { name: 'FIOUL', data: {} },
  ];

  const defaultValues = [
    {
      'Masse [kg/h]': 100,
      'Siccité [%]': 20,
      'MV [%]': 70,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 49.7,
      'H%': 6.8,
      'O%': 34.3,
      'N%': 7.0,
      'S%': 1.5,
      'Cl%': 0.7,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 25,
      'MV [%]': 65,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 54.2,
      'H%': 8.0,
      'O%': 29.3,
      'N%': 7.2,
      'S%': 1.3,
      'Cl%': 0.0,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 22,
      'MV [%]': 68,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 54.2,
      'H%': 8.0,
      'O%': 29.3,
      'N%': 7.2,
      'S%': 1.3,
      'Cl%': 0.0,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 23,
      'MV [%]': 60,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 52.7,
      'H%': 7.6,
      'O%': 30.7,
      'N%': 5.8,
      'S%': 2.2,
      'Cl%': 1.0,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 90,
      'MV [%]': 95,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 75.0,
      'H%': 10.4,
      'O%': 12.5,
      'N%': 0.5,
      'S%': 1.5,
      'Cl%': 0.0,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 30,
      'MV [%]': 75,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 56.0,
      'H%': 8.0,
      'O%': 32.0,
      'N%': 3.5,
      'S%': 0.5,
      'Cl%': 0.0,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 100,
      'MV [%]': 100,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 89.8,
      'H%': 7.5,
      'O%': 0.6,
      'N%': 0.9,
      'S%': 1.2,
      'Cl%': 0.0,
      'SUM CHONS': 0,
    },
    {
      'Masse [kg/h]': 0,
      'Siccité [%]': 100,
      'MV [%]': 100,
      'Matière brute [kg/h]': 0,
      'Matière volatile [kg/h]': 0,
      'Matière minérale [kg/h]': 0,
      'Eau extraite [kg/h]': 0,
      'C%': 85.8,
      'H%': 13.4,
      'O%': 0.15,
      'N%': 0.15,
      'S%': 0.5,
      'Cl%': 0.0,
      'SUM CHONS': 0,
    },
  ];

  const calculateRowSum = (rowData) => {
    return ['C%', 'H%', 'O%', 'N%', 'S%', 'Cl%'].reduce(
      (sum, key) => sum + (rowData[key] || 0),
      0
    );
  };

  const updateRow = useCallback((rowData) => {
    const masse = Number(rowData['Masse [kg/h]']) || 0;
    const siccite = Number(rowData['Siccité [%]']) || 0;
    const mv = Number(rowData['MV [%]']) || 0;

    const matiereBrute = siccite > 0 ? masse / (siccite / 100) : 0;
    const matiereVolatile = masse * (mv / 100);
    const eauExtraite = matiereBrute - masse;
    const matiereMinerale = masse - matiereVolatile;

    rowData['Matière brute [kg/h]'] = parseFloat(matiereBrute.toFixed(1));
    rowData['Matière volatile [kg/h]'] = parseFloat(matiereVolatile.toFixed(1));
    rowData['Matière minérale [kg/h]'] = parseFloat(matiereMinerale.toFixed(1));
    rowData['Eau extraite [kg/h]'] = parseFloat(eauExtraite.toFixed(1));
    rowData['SUM CHONS'] = parseFloat(calculateRowSum(rowData).toFixed(1));

    return rowData;
  }, []);

  const initializeParameters = useCallback(() => {
    return rows.map((row, index) => ({
      ...row,
      data: updateRow({ ...defaultValues[index] })
    }));
  }, [updateRow]);

  const [parameters, setParameters] = useState(initializeParameters);

  const columns2 = [
    'Masse totale [kg/h]',
    'Matière brute tot [kg/h]',
    'MV totale [kg/h]',
    'Matière minérale tot [kg/h]',
    'Eau extraite tot [kg/h]',
    'C [kg/h]',
    'H [kg/h]',
    'O [kg/h]',
    'N [kg/h]',
    'S [kg/h]',
    'Cl [kg/h]',
    'SUM CHONS tot',
    'C [kmol/h]',
    'H [kmol/h]',
    'O [kmol/h]',
    'N [kmol/h]',
    'S [kmol/h]',
    'Cl [kmol/h]',
  ];

  const rows2 = [
    { name: 'Total [kg/h]', data: {} },
    { name: 'Total [%]', data: {} },
  ];

  const [parameters2, setParameters2] = useState(rows2);

  useEffect(() => {
    const molMass = { C: 12.01, H: 1.008, O: 16.0, N: 14.007, S: 32.06, Cl: 35.45 };
    const updatedRows2 = [
      { name: 'Total [kg/h]', data: {} },
      { name: 'Total [%]', data: {} },
    ];

    const totalMass = parameters.reduce(
      (sum, row) => sum + (row.data['Masse [kg/h]'] || 0),
      0
    );
    updatedRows2[0].data['Masse totale [kg/h]'] = totalMass;
    updatedRows2[1].data['Masse totale [kg/h]'] = 100;

    const totalRawMatter = parameters.reduce(
      (sum, row) => sum + (row.data['Matière brute [kg/h]'] || 0),
      0
    );
    updatedRows2[0].data['Matière brute tot [kg/h]'] = totalRawMatter;
    updatedRows2[1].data['Matière brute tot [kg/h]'] =
      totalMass > 0 ? (totalRawMatter / totalMass) * 100 : 0;

    const totalVolatileMatter = parameters.reduce(
      (sum, row) => sum + (row.data['Matière volatile [kg/h]'] || 0),
      0
    );
    updatedRows2[0].data['MV totale [kg/h]'] = totalVolatileMatter;
    updatedRows2[1].data['MV totale [kg/h]'] =
      totalMass > 0 ? (totalVolatileMatter / totalMass) * 100 : 0;

    const totalMineralMatter = parameters.reduce(
      (sum, row) => sum + (row.data['Matière minérale [kg/h]'] || 0),
      0
    );
    updatedRows2[0].data['Matière minérale tot [kg/h]'] = totalMineralMatter;
    updatedRows2[1].data['Matière minérale tot [kg/h]'] =
      totalMass > 0 ? (totalMineralMatter / totalMass) * 100 : 0;

    const totalExtractedWater = parameters.reduce(
      (sum, row) => sum + (row.data['Eau extraite [kg/h]'] || 0),
      0
    );
    updatedRows2[0].data['Eau extraite tot [kg/h]'] = totalExtractedWater;
    updatedRows2[1].data['Eau extraite tot [kg/h]'] =
      totalRawMatter > 0 ? (totalExtractedWater / totalRawMatter) * 100 : 0;

    ['C', 'H', 'O', 'N', 'S', 'Cl'].forEach((element) => {
      const total = parameters.reduce((sum, row) => {
        const volatileMatterKg = row.data['Matière volatile [kg/h]'] || 0;
        const percentage = row.data[element + '%'] || 0;
        return sum + volatileMatterKg * (percentage / 100);
      }, 0);

      updatedRows2[0].data[element + ' [kg/h]'] = total;
      updatedRows2[1].data[element + ' [kg/h]'] =
        totalVolatileMatter > 0 ? (total / totalVolatileMatter) * 100 : 0;

      updatedRows2[0].data[element + ' [kmol/h]'] = total / molMass[element];
    });

    updatedRows2[0].data['SUM CHONS tot'] = ['C', 'H', 'O', 'N', 'S', 'Cl'].reduce(
      (sum, key) => sum + (updatedRows2[0].data[key + ' [kg/h]'] || 0),
      0
    );
    updatedRows2[1].data['SUM CHONS tot'] = ['C', 'H', 'O', 'N', 'S', 'Cl'].reduce(
      (sum, key) => sum + (updatedRows2[1].data[key + ' [kg/h]'] || 0),
      0
    );

    setParameters2(updatedRows2);

    if (innerData) {
      innerData.Matiere_brute = totalRawMatter;
      innerData.masse = totalMass;
      innerData.matiere_volatile = totalVolatileMatter;
      innerData.matiere_minerale = totalMineralMatter;
      innerData.eau_extraite = totalExtractedWater;

      innerData.Cmass = updatedRows2[0].data['C [kg/h]'] || 0;
      innerData.Hmass = updatedRows2[0].data['H [kg/h]'] || 0;
      innerData.Omass = updatedRows2[0].data['O [kg/h]'] || 0;
      innerData.Nmass = updatedRows2[0].data['N [kg/h]'] || 0;
      innerData.Smass = updatedRows2[0].data['S [kg/h]'] || 0;
      innerData.Clmass = updatedRows2[0].data['Cl [kg/h]'] || 0;

      innerData.Cmoles = updatedRows2[0].data['C [kmol/h]'] || 0;
      innerData.Hmoles = updatedRows2[0].data['H [kmol/h]'] || 0;
      innerData.Omoles = updatedRows2[0].data['O [kmol/h]'] || 0;
      innerData.Nmoles = updatedRows2[0].data['N [kmol/h]'] || 0;
      innerData.Smoles = updatedRows2[0].data['S [kmol/h]'] || 0;
      innerData.Clmoles = updatedRows2[0].data['Cl [kmol/h]'] || 0;

      innerData.daysPerWeek = fonctionnement.daysPerWeek;
      innerData.hoursPerDay = fonctionnement.hoursPerDay;
      innerData.metauxLourds = metauxLourds;
    }
  }, [parameters, fonctionnement, metauxLourds, innerData]);

  const updateCell = (rowIndex, column, value) => {
    const numValue = parseFloat(value);

    if (isNaN(numValue)) return;

    if (column === 'Masse [kg/h]') {
      if (numValue < 0) return;
    } else if (['Siccité [%]', 'MV [%]'].includes(column)) {
      if (numValue < 0 || numValue > 100) return;
    } else if (['C%', 'H%', 'O%', 'N%', 'S%', 'Cl%'].includes(column)) {
      if (numValue < 0 || numValue > 100) return;
    }

    const updatedRows = [...parameters];
    updatedRows[rowIndex].data[column] = numValue;
    updatedRows[rowIndex].data = updateRow({ ...updatedRows[rowIndex].data });
    setParameters(updatedRows);
  };

  const resetToDefault = () => {
    setParameters(initializeParameters());
    setMetauxLourds({
      Al: 6000,
      As: 20,
      Cd: 10,
      Cr: 80,
      Cu: 400,
      Fe: 6000,
    });
  };

  const updateMetalValue = (metal, value) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue < 0) return;
    
    setMetauxLourds({
      ...metauxLourds,
      [metal]: numValue
    });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '3000px', margin: '0 auto' }}>
      <button onClick={resetToDefault} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', background: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
        Reset default values
      </button>

      <div style={{ 
        background: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)', 
        marginBottom: '20px' 
      }}>
        <h2>Fonctionnement</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', maxWidth: '600px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Nombre de jours par semaine
            </label>
            <input
              type="number"
              min="0"
              max="7"
              step="1"
              value={fonctionnement.daysPerWeek}
              onChange={(e) => setFonctionnement({ ...fonctionnement, daysPerWeek: parseFloat(e.target.value) || 0 })}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Nombre d'heures par jour
            </label>
            <input
              type="number"
              min="0"
              max="24"
              step="0.5"
              value={fonctionnement.hoursPerDay}
              onChange={(e) => setFonctionnement({ ...fonctionnement, hoursPerDay: parseFloat(e.target.value) || 0 })}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            />
          </div>
        </div>
        <div style={{ marginTop: '15px', padding: '10px', background: '#f0f9ff', borderRadius: '4px' }}>
          <strong>Total heures/semaine : </strong>
          {(fonctionnement.daysPerWeek * fonctionnement.hoursPerDay).toFixed(1)} h
        </div>
      </div>

      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '20px',
          overflowX: 'auto',
        }}
      >
        <h2>Caractéristiques des Boues par Type</h2>
        <div style={{ display: 'flex', marginBottom: '10px' }}>
          <div style={{ width: '120px', minWidth: '120px' }}></div>
          {columns.map((col, colIndex) => (
            <div
              key={colIndex}
              style={{
                width: '90px',
                minWidth: '90px',
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '11px',
                padding: '5px 2px',
                lineHeight: '1.3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '50px',
              }}
            >
              {col}
            </div>
          ))}
        </div>
        {parameters.map((row, rowIndex) => (
          <div
            key={rowIndex}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '2px',
            }}
          >
            <div style={{ 
              width: '120px', 
              minWidth: '120px', 
              textAlign: 'center',
              fontSize: '12px',
              paddingRight: '5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <strong>{row.name}</strong>
            </div>
            {columns.map((col, colIndex) => {
              const isCalculated = [
                'Matière brute [kg/h]',
                'Matière volatile [kg/h]',
                'Matière minérale [kg/h]',
                'Eau extraite [kg/h]',
                'SUM CHONS',
              ].includes(col);

              return (
                <div
                  key={colIndex}
                  style={{
                    width: '90px',
                    minWidth: '90px',
                    textAlign: 'center',
                  }}
                >
                  <input
                    type="number"
                    value={
                      row.data[col] !== undefined ? row.data[col].toFixed(1) : '0.0'
                    }
                    onChange={(e) => updateCell(rowIndex, col, e.target.value)}
                    disabled={isCalculated}
                    min="0"
                    max={
                      ['Siccité [%]', 'MV [%]', 'C%', 'H%', 'O%', 'N%', 'S%', 'Cl%'].includes(
                        col
                      )
                        ? '100'
                        : undefined
                    }
                    step="0.1"
                    style={{
                      width: '100%',
                      padding: '5px 2px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '11px',
                      backgroundColor: isCalculated ? '#f9f9f9' : 'white',
                      textAlign: 'center',
                    }}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '20px',
        }}
      >
        <h2>Teneur en Métaux Lourds [mg/kg MS]</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '15px' }}>
          {Object.entries(metauxLourds).map(([metal, value]) => (
            <div key={metal}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>
                {metal} ({
                  metal === 'Al' ? 'Aluminium' :
                  metal === 'As' ? 'Arsenic' :
                  metal === 'Cd' ? 'Cadmium' :
                  metal === 'Cr' ? 'Chrome' :
                  metal === 'Cu' ? 'Cuivre' :
                  'Fer'
                })
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={value}
                onChange={(e) => updateMetalValue(metal, e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '20px',
          overflowX: 'auto',
        }}
      >
        <h2>Totaux et Pourcentages</h2>
        <div style={{ display: 'flex', marginBottom: '10px' }}>
          <div style={{ width: '120px', minWidth: '120px' }}></div>
          {columns2.map((col, colIndex) => (
            <div
              key={colIndex}
              style={{
                width: '90px',
                minWidth: '90px',
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '11px',
                padding: '5px 2px',
                lineHeight: '1.3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '50px',
              }}
            >
              {col}
            </div>
          ))}
        </div>
        {parameters2.map((row, rowIndex) => (
          <div
            key={rowIndex}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '2px',
            }}
          >
            <div style={{ 
              width: '120px', 
              minWidth: '120px', 
              textAlign: 'center',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <strong>{row.name}</strong>
            </div>
            {columns2.map((col, colIndex) => (
              <div
                key={colIndex}
                style={{
                  width: '90px',
                  minWidth: '90px',
                  textAlign: 'center',
                }}
              >
                <input
                  type="number"
                  value={
                    row.data[col] !== undefined ? row.data[col].toFixed(2) : '0.00'
                  }
                  readOnly
                  style={{
                    width: '100%',
                    padding: '5px 2px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '11px',
                    backgroundColor: '#f9f9f9',
                    textAlign: 'center',
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CombustionParameters;