import React, { useState, useEffect } from 'react';
import PollutantCalculator from '../../C_Components/Tableau_polluants';
import FGT from '../../C_Components/Traitement_fumées';
import { R_1, R_2, R_3 } from '../../A_Transverse_fonction/FGT_fct';

import SCC_NOxAndMercuryCalculator from '../../C_Components/Traitement_fumées_SCC';
import TableGeneric from '../../C_Components/Tableau_generique';
import { getOpexData } from '../../A_Transverse_fonction/opexDataService';

import PrintButton from '../../C_Components/Windows_print';
import Input_bilan from '../../C_Components/MiseEnFormeInputParamBilan';

const FlueGasPollutantEmission = ({ innerData ,currentLanguage = 'fr'}) => {
  const [emissions2, setEmissions2] = useState(() => {
    const savedEmissions = localStorage.getItem('emissions2');
    return savedEmissions ? JSON.parse(savedEmissions) : {
      'Mercury treatment threshold [micro g / Nm3]': 9,
      'NOx IN [mg/Nm3]': 296,
      'PCDDF [micro g / Nm3]': 500,
      'HF [%]': 1,
      'Cd + TI [mg/Nm3]': 0.05,
      'Sb +As + Pb +Cr +Co +Cu +Mn + Ni +V [mg/Nm3]': 0.5,
      'Fly ashes content [g/Nm3]': 2.3,
      'siccity bottom ash [%]': 66,
      'O2 ref [%]': 11,
      // Paramètres SNCR
      'SNCR enabled': false,
      'NOx limit [mg/Nm3]': 150,
      'Stoichiometry': 1.2,
      // Paramètres traitement Hg
      'Hg treatment enabled': false,
      'Br/Hg ratio': 400,
      // Réactifs pour les polluants
      'SOx reactif': 'None',
      'HCl reactif': 'None',
      'HF reactif': 'None',
      // Efficacités de traitement (par défaut 40%)
      'efficacite_SOx': 40,
      'HCl efficacité': 40,
      'HF efficacité': 40,
      // Stoechiométries
      'SOx stoechiométrie': 1.2,
      'HCl stoechiométrie': 1.2,
      'HF stoechiométrie': 1.2,
    };
  });


  // j'importe les paramètres des OPEX
  const { 
    availability, ratioElec, purchaseElectricityPrice, selectedCountryCode, currency,  truck15TCO2, truck15TPrice, truck20TCO2,  truck20TPrice, truck25TCO2, truck25TPrice, airPressure, compressorType, powerRatio, airConsumptionPrice, sellingElectricityPrice, gasTypes, steamPrices, waterPrices, reagentsTypes,byproducts 
  } = getOpexData();

  useEffect(() => {
    localStorage.setItem('emissions2', JSON.stringify(emissions2));
  }, [emissions2]);

  // Extraction des valeurs depuis emissions2
  const Hg_microg_m3 = emissions2['Mercury treatment threshold [micro g / Nm3]'];
  const NOx_mg_Nm3 = emissions2['NOx IN [mg/Nm3]'];
  const HF_pourcent = emissions2['HF [%]'];
  const PCDDF_microg_Nm3 = emissions2['PCDDF [micro g / Nm3]'];
  const CdTi_g_Nm3 = emissions2['Cd + TI [mg/Nm3]'];
  const SdAsPbCrCoCuMnNi_mg_Nm3 = emissions2['Sb +As + Pb +Cr +Co +Cu +Mn + Ni +V [mg/Nm3]'];
  const FlyAsh_g_Nm3 = emissions2['Fly ashes content [g/Nm3]'];
  const Bottom_Ash_Siccity = emissions2['siccity bottom ash [%]'];
  const O2ref = emissions2['O2 ref [%]'];

  // Paramètres SNCR
  const SNCR_enabled = emissions2['SNCR enabled'];
  const NOx_limit_mg_Nm3 = emissions2['NOx limit [mg/Nm3]'];
  const Stoichiometry = emissions2['Stoichiometry'];

  // Paramètres traitement Hg
  const Hg_treatment_enabled = emissions2['Hg treatment enabled'];
  const Br_Hg_ratio = emissions2['Br/Hg ratio'];

  // Réactifs pour les polluants
  const SOx_reactif = emissions2['SOx reactif'];
  const HCl_reactif = emissions2['HCl reactif'];
  const HF_reactif = emissions2['HF reactif'];

  // Efficacités de traitement
  const efficacite_SOx = emissions2['efficacite_SOx'];
  const HCl_efficacité = emissions2['HCl efficacité'];
  const HF_efficacité = emissions2['HF efficacité'];

  // Stoechiométries
  const SOx_stoechiométrie = emissions2['SOx stoechiométrie'];
  const HCl_stoechiométrie = emissions2['HCl stoechiométrie'];
  const HF_stoechiométrie = emissions2['HF stoechiométrie'];

  // Données d'entrée depuis innerData
  const Masse_C = innerData?.Cmass || 1;
  const Debit_fumees_sec_Nm3_h = innerData?.FG_RK_OUT_Nm3_h?.dry || 10000;
  const Debit_fumees_humide_Nm3_h = innerData?.FG_RK_OUT_Nm3_h?.wet || 10000;
  const FG_O2_calcule = innerData?.O2calcul || 12;
  const masse_dechets = innerData?.masse || 10;
  const Inert_kg_h = innerData?.Inertmass || 1;

  // Calculs des masses de polluants d'entrée
  const Masse_polluant_Cl_kg_h = innerData?.Clmass || 1;
  const Masse_polluant_HCl_kg_h = Masse_polluant_Cl_kg_h * 36.5 / 35.5;
  const Masse_polluant_S_kg_h = innerData?.Smass || 1;
  const Masse_polluant_SO2_kg_h = Masse_polluant_S_kg_h * 64 / 32;
  const Masse_polluant_HF_kg_h = HF_pourcent / 100 * masse_dechets;
  const Masse_polluant_NOx_kg_h = NOx_mg_Nm3 * Debit_fumees_sec_Nm3_h / 1e6;
  const Masse_polluant_Dust_FlyAshes_kg_h = FlyAsh_g_Nm3 * Debit_fumees_sec_Nm3_h / 1000;
  const Masse_polluant_Hg_kg_h = Hg_microg_m3 * 1e-9 * Debit_fumees_sec_Nm3_h;
  const Masse_polluant_PCDDF_kg_h = PCDDF_microg_Nm3 * 1e-9 * Debit_fumees_sec_Nm3_h;
  const Masse_polluant_CdTi_kg_h = CdTi_g_Nm3 * Debit_fumees_sec_Nm3_h / 1000;
  const Masse_polluant_SdAsPbCrCoCuMnNi_kg_h = SdAsPbCrCoCuMnNi_mg_Nm3 * Debit_fumees_sec_Nm3_h / 1e6;

  // Calcul de la consommation d'ammoniaque
  const calculateAmmoniaConsumption = () => {
    if (!SNCR_enabled) return 0; 
    const NOx_to_reduce = Math.max(0, NOx_mg_Nm3 - NOx_limit_mg_Nm3);
    const NOx_mass_to_reduce = NOx_to_reduce * Debit_fumees_sec_Nm3_h / 1e6;
    // Réaction: 4 NH3 + 4 NO + O2 → 4 N2 + 6 H2O
    // Ratio molaire NH3/NO = 1:1, avec stoechiométrie
    // MM NH3 = 17 g/mol, MM NO = 30 g/mol
    const NH3_consumption = NOx_mass_to_reduce * (17/30) * Stoichiometry;
    
    return NH3_consumption;
  };

  // Calcul du traitement du mercure
  const calculateHgTreatment = () => {
    if (!Hg_treatment_enabled) return { hg_mass: 0, bromide_consumption: 0 };
    
    const hg_mass = Masse_polluant_Hg_kg_h;
    
    // Consommation de bromure (kg/h)
    // MM Hg = 200.59 g/mol, pour NaBr/CaBr2 ≈ 120 g/mol
    const bromide_consumption = hg_mass * Br_Hg_ratio * (120/200.59);
    
    return { hg_mass, bromide_consumption };
  };
  const NH3_consumption_kg_h = calculateAmmoniaConsumption();
  const hg_treatment = calculateHgTreatment();
  // Calcul NOx mass to reduce
  const NOx_to_reduce = SNCR_enabled ? Math.max(0, NOx_mg_Nm3 - NOx_limit_mg_Nm3) : 0;
  const NOx_mass_to_reduce = NOx_to_reduce * Debit_fumees_sec_Nm3_h / 1e6;

  // Masses de polluants d'entrée
  const masses_pollutant_input = {
    HCl: Masse_polluant_HCl_kg_h,
    HF: Masse_polluant_HF_kg_h,
    Cl: Masse_polluant_Cl_kg_h,
    S: Masse_polluant_S_kg_h,
    SO2: Masse_polluant_SO2_kg_h,
    N2: innerData?.FG_OUT_kg_h?.N2 || 1,
    NOx: Masse_polluant_NOx_kg_h,
    CO2: innerData?.FG_OUT_kg_h?.CO2 || 1,
    NH3: SNCR_enabled ? NH3_consumption_kg_h : 0,
    DustFlyAsh: Masse_polluant_Dust_FlyAshes_kg_h,
    Mercury: Masse_polluant_Hg_kg_h,
    PCDDF: Masse_polluant_PCDDF_kg_h,
    Cd_Ti: Masse_polluant_CdTi_kg_h,
    Sb_As_Pb_Cr_Co_Cu_Mn_Ni_V: Masse_polluant_SdAsPbCrCoCuMnNi_kg_h,
  };

  // Calculs de traitement des polluants
  let R1_SOx = 1, R1_HCl = 1, R1_HF = 1;
  let R2_SOx = 1, R2_HCl = 1, R2_HF = 1;
  let R3_SOx = 1, R3_HCl = 1, R3_HF = 1;

  // Constantes pour les polluants (définies localement)
  const HCl = 'HCl';
  const SOx = 'SOx';
  const HF = 'HF';

  // Calcul des ratios R1, R2, R3 seulement si les réactifs sont définis
  if (SOx_reactif !== 'None') {
    try {
      R1_SOx = R_1(SOx, SOx_reactif) || 1;
      R2_SOx = R_2(SOx, SOx_reactif) || 1;
      R3_SOx = R_3(SOx, SOx_reactif) || 1;
    } catch (error) {
      console.warn('Erreur calcul R_SOx:', error);
    }
  }

  if (HCl_reactif !== 'None') {
    try {
      R1_HCl = R_1(HCl, HCl_reactif) || 1;
      R2_HCl = R_2(HCl, HCl_reactif) || 1;
      R3_HCl = R_3(HCl, HCl_reactif) || 1;
    } catch (error) {
      console.warn('Erreur calcul R_HCl:', error);
    }
  }

  if (HF_reactif !== 'None') {
    try {
      R1_HF = R_1(HF, HF_reactif) || 1;
      R2_HF = R_2(HF, HF_reactif) || 1;
      R3_HF = R_3(HF, HF_reactif) || 1;
    } catch (error) {
      console.warn('Erreur calcul R_HF:', error);
    }
  }

  // Calculs de réduction des masses (seulement si réactif sélectionné)
  const mass_reduction_SOx = SOx_reactif !== 'None' ? (masses_pollutant_input.SO2 * efficacite_SOx) / 100 : 0;
  const mass_reduction_HCl = HCl_reactif !== 'None' ? (masses_pollutant_input.HCl * HCl_efficacité) / 100 : 0;
  const mass_reduction_HF = HF_reactif !== 'None' ? (masses_pollutant_input.HF * HF_efficacité) / 100 : 0;

  // Calculs des masses de réactifs (seulement si réactif sélectionné)
  const mass_reactif_st_SOx = SOx_reactif !== 'None' ? mass_reduction_SOx * R1_SOx : 0;
  const mass_reactif_st_HCl = HCl_reactif !== 'None' ? mass_reduction_HCl * R1_HCl : 0;
  const mass_reactif_st_HF = HF_reactif !== 'None' ? mass_reduction_HF * R1_HF : 0;

  const mass_reactif_reel_SOx = SOx_reactif !== 'None' ? mass_reactif_st_SOx * SOx_stoechiométrie : 0;
  const mass_reactif_reel_HCl = HCl_reactif !== 'None' ? mass_reactif_st_HCl * HCl_stoechiométrie : 0;
  const mass_reactif_reel_HF = HF_reactif !== 'None' ? mass_reactif_st_HF * HF_stoechiométrie : 0;

  // Calculs des masses de résidus (seulement si réactif sélectionné)
  const mass_residus_SOx = SOx_reactif !== 'None' ? R2_SOx * (mass_reactif_reel_SOx - mass_reactif_st_SOx) + R3_SOx * mass_reduction_SOx : 0;
  const mass_residus_HCl = HCl_reactif !== 'None' ? R2_HCl * (mass_reactif_reel_HCl - mass_reactif_st_HCl) + R3_HCl * mass_reduction_HCl : 0;
  const mass_residus_HF = HF_reactif !== 'None' ? R2_HF * (mass_reactif_reel_HF - mass_reactif_st_HF) + R3_HF * mass_reduction_HF : 0;

  const mass_residus_tot = mass_residus_SOx + mass_residus_HCl + mass_residus_HF;

  // Masses de polluants de sortie
  const masses_pollutant_output = {
    HCl: masses_pollutant_input.HCl - mass_reduction_HCl,
    HF: masses_pollutant_input.HF - mass_reduction_HF,
    SO2: masses_pollutant_input.SO2 - mass_reduction_SOx,
    N2: masses_pollutant_input.N2,
    NOx: masses_pollutant_input.NOx - NOx_mass_to_reduce,
    CO2: masses_pollutant_input.CO2,
    NH3: masses_pollutant_input.NH3,
    DustFlyAsh: masses_pollutant_input.DustFlyAsh,
    Mercury: Hg_treatment_enabled ? 0 : masses_pollutant_input.Mercury,
    PCDDF: masses_pollutant_input.PCDDF,
    Cd_Ti: masses_pollutant_input.Cd_Ti,
    Sb_As_Pb_Cr_Co_Cu_Mn_Ni_V: masses_pollutant_input.Sb_As_Pb_Cr_Co_Cu_Mn_Ni_V,
  };

  // Calcul des dérivés
  masses_pollutant_output.Cl = masses_pollutant_output.HCl * 35 / 36.5;
  masses_pollutant_output.S = masses_pollutant_output.SO2 / 2;

  // Calculs des cendres
  let DryBottomAsh_kg_h = 0;
  let FlyAsh_kg_h = 0;
  let WetBottomAsh_kg_h = 0;

  if (Inert_kg_h !== 0) {
    FlyAsh_kg_h = FlyAsh_g_Nm3 * Debit_fumees_sec_Nm3_h / 1000;
    DryBottomAsh_kg_h = Inert_kg_h - FlyAsh_kg_h;
    WetBottomAsh_kg_h = DryBottomAsh_kg_h / (Bottom_Ash_Siccity / 100);
  }

  // ===== CORRECTION: Calcul des consommations totales par réactif =====
  let conso_CaCO3_SOx = 0, conso_CaO_SOx = 0, conso_CaOH2wet_SOx = 0;
  let conso_CaOH2dry_SOx = 0, conso_NaOH_SOx = 0, conso_NaOHCO3_SOx = 0;
  
  let conso_CaCO3_HCl = 0, conso_CaO_HCl = 0, conso_CaOH2wet_HCl = 0;
  let conso_CaOH2dry_HCl = 0, conso_NaOH_HCl = 0, conso_NaOHCO3_HCl = 0;
  
  let conso_CaCO3_HF = 0, conso_CaO_HF = 0, conso_CaOH2wet_HF = 0;
  let conso_CaOH2dry_HF = 0, conso_NaOH_HF = 0, conso_NaOHCO3_HF = 0;
  
  // Attribution des valeurs selon le réactif choisi
  if (SOx_reactif === 'CaCO3') conso_CaCO3_SOx = mass_reactif_reel_SOx;
  if (SOx_reactif === 'CaO') conso_CaO_SOx = mass_reactif_reel_SOx;
  if (SOx_reactif === 'CaOH2wet') conso_CaOH2wet_SOx = mass_reactif_reel_SOx;
  if (SOx_reactif === 'CaOH2dry') conso_CaOH2dry_SOx = mass_reactif_reel_SOx;
  if (SOx_reactif === 'NaOH') conso_NaOH_SOx = mass_reactif_reel_SOx;
  if (SOx_reactif === 'NaOHCO3') conso_NaOHCO3_SOx = mass_reactif_reel_SOx;
  
  if (HCl_reactif === 'CaCO3') conso_CaCO3_HCl = mass_reactif_reel_HCl;
  if (HCl_reactif === 'CaO') conso_CaO_HCl = mass_reactif_reel_HCl;
  if (HCl_reactif === 'CaOH2wet') conso_CaOH2wet_HCl = mass_reactif_reel_HCl;
  if (HCl_reactif === 'CaOH2dry') conso_CaOH2dry_HCl = mass_reactif_reel_HCl;
  if (HCl_reactif === 'NaOH') conso_NaOH_HCl = mass_reactif_reel_HCl;
  if (HCl_reactif === 'NaOHCO3') conso_NaOHCO3_HCl = mass_reactif_reel_HCl;
  
  if (HF_reactif === 'CaCO3') conso_CaCO3_HF = mass_reactif_reel_HF;
  if (HF_reactif === 'CaO') conso_CaO_HF = mass_reactif_reel_HF;
  if (HF_reactif === 'CaOH2wet') conso_CaOH2wet_HF = mass_reactif_reel_HF;
  if (HF_reactif === 'CaOH2dry') conso_CaOH2dry_HF = mass_reactif_reel_HF;
  if (HF_reactif === 'NaOH') conso_NaOH_HF = mass_reactif_reel_HF;
  if (HF_reactif === 'NaOHCO3') conso_NaOHCO3_HF = mass_reactif_reel_HF;

  // Calcul des consommations totales par réactif (kg/h)
  const Conso_CaCO3_kg = conso_CaCO3_SOx + conso_CaCO3_HCl + conso_CaCO3_HF;
  const Conso_CaO_kg = conso_CaO_SOx + conso_CaO_HCl + conso_CaO_HF;
  const Conso_CaOH2wet_kg = conso_CaOH2wet_SOx + conso_CaOH2wet_HCl + conso_CaOH2wet_HF;
  const Conso_CaOH2dry_kg = conso_CaOH2dry_SOx + conso_CaOH2dry_HCl + conso_CaOH2dry_HF;
  const Conso_NaOH_kg = conso_NaOH_SOx + conso_NaOH_HCl + conso_NaOH_HF;
  const Conso_NaOHCO3_kg = conso_NaOHCO3_SOx + conso_NaOHCO3_HCl + conso_NaOHCO3_HF;
  const Conso_Ammonia_kg = NH3_consumption_kg_h;
  const Conso_NaBrCaBr2_kg = hg_treatment.bromide_consumption;
  const Conso_CAP_kg = 1;

  // Calcul des coûts pour chaque réactif (en €) - CORRECTION: vérification de l'existence des propriétés
  const Cout_CaCO3 = reagentsTypes?.CaCO3 ? (Conso_CaCO3_kg/1000 * reagentsTypes.CaCO3.cost) : 0;
  const Cout_CaO = reagentsTypes?.CaO ? (Conso_CaO_kg/1000 * reagentsTypes.CaO.cost) : 0;
  const Cout_CaOH2wet = reagentsTypes?.CaOH2wet ? (Conso_CaOH2wet_kg/1000 * reagentsTypes.CaOH2wet.cost) : 0;
  const Cout_CaOH2dry = reagentsTypes?.CaOH2dry ? (Conso_CaOH2dry_kg/1000 * reagentsTypes.CaOH2dry.cost) : 0;
  const Cout_NaOH = reagentsTypes?.NaOH ? (Conso_NaOH_kg/1000 * reagentsTypes.NaOH.cost) : 0;
  const Cout_NaOHCO3 = reagentsTypes?.NaOHCO3 ? (Conso_NaOHCO3_kg/1000 * reagentsTypes.NaOHCO3.cost) : 0;
  const Cout_Ammonia = reagentsTypes?.Ammonia ? (Conso_Ammonia_kg/1000 * reagentsTypes.Ammonia.cost) : 0;
  const Cout_NaBrCaBr2 = reagentsTypes?.NaBr_CaBr2 ? (Conso_NaBrCaBr2_kg/1000 * reagentsTypes.NaBr_CaBr2.cost) : 0;
const Cout_CAP = reagentsTypes?.CAP ? (Conso_CAP_kg/1000 * reagentsTypes.CAP.cost) : 0;


  // Calcul des émissions CO2 pour chaque réactif (en kg CO2) - CORRECTION: vérification de l'existence des propriétés
  const CO2_CaCO3 = reagentsTypes?.CaCO3 ? (Conso_CaCO3_kg/1000 * reagentsTypes.CaCO3.co2PerTrip) : 0;
  const CO2_CaO = reagentsTypes?.CaO ? (Conso_CaO_kg/1000 * reagentsTypes.CaO.co2PerTrip) : 0;
  const CO2_CaOH2wet = reagentsTypes?.CaOH2wet ? (Conso_CaOH2wet_kg/1000 * reagentsTypes.CaOH2wet.co2PerTrip) : 0;
  const CO2_CaOH2dry = reagentsTypes?.CaOH2dry ? (Conso_CaOH2dry_kg/1000 * reagentsTypes.CaOH2dry.co2PerTrip) : 0;
  const CO2_NaOH = reagentsTypes?.NaOH ? (Conso_NaOH_kg/1000 * reagentsTypes.NaOH.co2PerTrip) : 0;
  const CO2_NaOHCO3 = reagentsTypes?.NaOHCO3 ? (Conso_NaOHCO3_kg/1000 * reagentsTypes.NaOHCO3.co2PerTrip) : 0;
  const CO2_Ammonia = reagentsTypes?.Ammonia ? (Conso_Ammonia_kg/1000 * reagentsTypes.Ammonia.co2PerTrip) : 0;
  const CO2_NaBrCaBr2 = reagentsTypes?.NaBr_CaBr2 ? (Conso_NaBrCaBr2_kg/1000 * reagentsTypes.NaBr_CaBr2.co2PerTrip) : 0;
const CO2_CAP = reagentsTypes?.CAP ? (Conso_CAP_kg/1000 * reagentsTypes.CAP.co2PerTrip) : 0;


  // Coût total de consommation des réactifs
  const cout_conso_reactifs = Cout_CaCO3 + Cout_CaO + Cout_CaOH2wet + Cout_CaOH2dry + 
                             Cout_NaOH + Cout_NaOHCO3 + Cout_Ammonia + Cout_NaBrCaBr2+ Cout_CAP;

  // Émissions CO2 totales des réactifs
  const CO2_total_reactifs = CO2_CaCO3 + CO2_CaO + CO2_CaOH2wet + CO2_CaOH2dry + 
                            CO2_NaOH + CO2_NaOHCO3 + CO2_Ammonia + CO2_NaBrCaBr2+CO2_CAP;








  // Objet de consommation des réactifs
  const Conso_Reactifs = {
    CaCO3: Conso_CaCO3_kg,
    CaO: Conso_CaO_kg,
    CaOH2wet: Conso_CaOH2wet_kg,
    CaOH2dry: Conso_CaOH2dry_kg, // CORRECTION: nom cohérent
    NaOH: Conso_NaOH_kg,
    NaOHCO3: Conso_NaOHCO3_kg,
    Ammonia: Conso_Ammonia_kg,
    NaBrCaBr2: Conso_NaBrCaBr2_kg,
    CAP : Conso_CAP_kg,
    cout: cout_conso_reactifs,
    CO2_transport: CO2_total_reactifs,
  };

  const Residus = {
    DryBottomAsh_kg_h,
    WetBottomAsh_kg_h,
    FlyAsh_kg_h,
  };

  // Paramètres pour Input_bilan
  const calculationParameters = {
    'Mercury treatment threshold [micro g / Nm3]': emissions2['Mercury treatment threshold [micro g / Nm3]'],
    'NOx IN [mg/Nm3]': emissions2['NOx IN [mg/Nm3]'],
    'PCDDF [micro g / Nm3]': emissions2['PCDDF [micro g / Nm3]'],
    'HF [%]': emissions2['HF [%]'],
    'Cd + TI [mg/Nm3]': emissions2['Cd + TI [mg/Nm3]'],
    'Sb +As + Pb +Cr +Co +Cu +Mn + Ni +V [mg/Nm3]': emissions2['Sb +As + Pb +Cr +Co +Cu +Mn + Ni +V [mg/Nm3]'],
    'Fly ashes content [g/Nm3]': emissions2['Fly ashes content [g/Nm3]'],
    'siccity bottom ash [%]': emissions2['siccity bottom ash [%]'],
    'O2 ref [%]': emissions2['O2 ref [%]'],
    'NOx limit [mg/Nm3]': emissions2['NOx limit [mg/Nm3]'],
    'Br/Hg ratio': emissions2['Br/Hg ratio'],
  };


  const handleChange = (name, value) => {
    // Empêcher les valeurs négatives pour les paramètres numériques
    if (typeof value === 'number' && value < 0) {
      value = 0;
    }
    
    setEmissions2((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    const defaultValues = {
      'Mercury treatment threshold [micro g / Nm3]': 9,
      'NOx IN [mg/Nm3]': 296,
      'PCDDF [micro g / Nm3]': 500,
      'HF [%]': 1,
      'Cd + TI [mg/Nm3]': 0.05,
      'Sb +As + Pb +Cr +Co +Cu +Mn + Ni +V [mg/Nm3]': 0.5,
      'Fly ashes content [g/Nm3]': 2.3,
      'siccity bottom ash [%]': 66,
      'O2 ref [%]': 11,
      'SNCR enabled': false,
      'NOx limit [mg/Nm3]': 150,
      'Stoichiometry': 1.2,
      'Hg treatment enabled': false,
      'Br/Hg ratio': 400,
      'SOx reactif': 'None',
      'HCl reactif': 'None',
      'HF reactif': 'None',
      'efficacite_SOx': 40,
      'HCl efficacité': 40,
      'HF efficacité': 40,
      'SOx stoechiométrie': 1.2,
      'HCl stoechiométrie': 1.2,
      'HF stoechiométrie': 1.2,
    };
    
    setEmissions2(defaultValues);
    localStorage.removeItem('emissions2');
  };


  const elementsGeneric = [
    { text: 'Waste Flow [kg/h]', value: masse_dechets },
    { text: 'Flue gas Flow Wet [Nm3/h]', value: Debit_fumees_humide_Nm3_h.toFixed(0) },
    { text: 'Flue gas Flow Dry [Nm3/h]', value: Debit_fumees_sec_Nm3_h.toFixed(0) },
    { text: 'O2 calculated [%]', value: FG_O2_calcule.toFixed(2) },
    { text: 'inert mass [kg/h]', value: Inert_kg_h.toFixed(2) },
  ];

  const residusCalculations = [
    { text: 'Bottom ash [kg/h]', value: DryBottomAsh_kg_h },
    { text: 'Bottom ash wet [kg/h]', value: WetBottomAsh_kg_h },
    { text: 'Fly ash [kg/h]', value: FlyAsh_kg_h },
  ];

  // Mise à jour de innerData
  if (innerData) {
    innerData['Residus'] = Residus;
    innerData['PInput'] = masses_pollutant_input;
    innerData['Poutput'] = masses_pollutant_output;
    innerData['REFIDIS'] = mass_residus_tot;
    innerData['Conso_reactifs'] = Conso_Reactifs;
  }


  return (
    <div className="cadre_pour_onglet">
      <h3>Calculation parameters</h3>
      <div className="cadre_param_bilan">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span></span>
          <button 
            onClick={handleReset}
            style={{
              padding: '8px 16px',
              backgroundColor: '#ff6b6b',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#ff5252'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#ff6b6b'}
          >
            Reset to Default Values
          </button>
        </div>
        <Input_bilan input={calculationParameters} handleChange={handleChange}/>
      </div>

      <h3>Calculated parameters</h3>
      <TableGeneric elements={elementsGeneric} />

      <h3>Flue gas composition</h3>
      <h4>Input flue gas</h4>
      <PollutantCalculator 
        masses={masses_pollutant_input} 
        O2_mesure={FG_O2_calcule} 
        O2_ref={O2ref} 
        Debit_fumees_sec_Nm3_h={Debit_fumees_sec_Nm3_h}
      />

      {/* Section SNCR */}
      <h4>SNCR (Selective Non-Catalytic Reduction)</h4>
      <div className="cadre_param_bilan">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <label style={{ marginBottom: '5px', fontSize: '12px' }}>SNCR enabled:</label>
            <input
              type="checkbox"
              checked={SNCR_enabled}
              onChange={(e) => handleChange('SNCR enabled', e.target.checked)}
            />
          </div>
          
          {SNCR_enabled && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <label style={{ marginBottom: '5px', fontSize: '12px' }}>NOx limit [mg/Nm3]:</label>
                <input
                  type="number"
                  value={NOx_limit_mg_Nm3}
                  onChange={(e) => handleChange('NOx limit [mg/Nm3]', parseFloat(e.target.value) || 0)}
                  style={{ width: '80px' }}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <label style={{ marginBottom: '5px', fontSize: '12px' }}>Stoichiometry:</label>
                <input
                  type="number"
                  step="0.1"
                  value={Stoichiometry}
                  onChange={(e) => handleChange('Stoichiometry', parseFloat(e.target.value) || 1)}
                  style={{ width: '80px' }}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <label style={{ marginBottom: '5px', fontSize: '12px' }}>NH3 consumption [kg/h]:</label>
                <input
                  type="text"
                  value={NH3_consumption_kg_h.toFixed(3)}
                  readOnly
                  style={{ width: '80px', backgroundColor: '#f0f0f0' }}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Section traitement Hg */}
      <h4>Mercury Treatment</h4>
      <div className="cadre_param_bilan">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <label style={{ marginBottom: '5px', fontSize: '12px' }}>Hg treatment enabled:</label>
            <input
              type="checkbox"
              checked={Hg_treatment_enabled}
              onChange={(e) => handleChange('Hg treatment enabled', e.target.checked)}
            />
          </div>
          
          {Hg_treatment_enabled && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <label style={{ marginBottom: '5px', fontSize: '12px' }}>Br/Hg ratio:</label>
                <input
                  type="number"
                  step="0.1"
                  value={Br_Hg_ratio}
                  onChange={(e) => handleChange('Br/Hg ratio', parseFloat(e.target.value) || 1)}
                  style={{ width: '80px' }}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <label style={{ marginBottom: '5px', fontSize: '12px' }}>Hg mass [kg/h]:</label>
                <input
                  type="text"
                  value={hg_treatment.hg_mass.toFixed(6)}
                  readOnly
                  style={{ width: '80px', backgroundColor: '#f0f0f0' }}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <label style={{ marginBottom: '5px', fontSize: '12px' }}>NaBr/CaBr2 [kg/h]:</label>
                <input
                  type="text"
                  value={hg_treatment.bromide_consumption.toFixed(6)}
                  readOnly
                  style={{ width: '80px', backgroundColor: '#f0f0f0' }}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Tableau de traitement des polluants */}
      <h4>Pollutant Treatment Table</h4>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse', 
          fontSize: '10px',
          tableLayout: 'fixed'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Polluant</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Réactif</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Masse (kg/h)</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Efficacité (%)</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Coeff. Stoech</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Masse sortie</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Masse résidu</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Masse réactif</th>
              <th style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>Masse abattue</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>SOx</td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <select 
                  value={SOx_reactif}
                  onChange={(e) => handleChange('SOx reactif', e.target.value)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px' }}
                >
                  <option value="None">None</option>
                  <option value="CaCO3">CaCO3</option>
                  <option value="CaO">CaO</option>
                  <option value="CaOH2dry">CaOH2dry</option>
                  <option value="CaOH2wet">CaOH2wet</option>
                  <option value="CAP">CAP</option>
                </select>
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {SOx_reactif !== 'None' ? Masse_polluant_SO2_kg_h.toFixed(3) : ''}
              </td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <input
                  type="number"
                  value={efficacite_SOx}
                  onChange={(e) => handleChange('efficacite_SOx', parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px', textAlign: 'center' }}
                  min="0"
                  max="100"
                  disabled={SOx_reactif === 'None'}
                />
              </td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <input
                  type="number"
                  step="0.1"
                  value={SOx_stoechiométrie}
                  onChange={(e) => handleChange('SOx stoechiométrie', parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px', textAlign: 'center' }}
                  min="0"
                  disabled={SOx_reactif === 'None'}
                />
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {masses_pollutant_output.SO2.toFixed(3)}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {SOx_reactif !== 'None' ? mass_residus_SOx.toFixed(3) : '0.000'}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {SOx_reactif !== 'None' ? mass_reactif_reel_SOx.toFixed(3) : '0.000'}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {SOx_reactif !== 'None' ? mass_reduction_SOx.toFixed(3) : '0.000'}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>HCl</td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <select 
                  value={HCl_reactif}
                  onChange={(e) => handleChange('HCl reactif', e.target.value)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px' }}
                >
                  <option value="None">None</option>
                  <option value="CaCO3">CaCO3</option>
                  <option value="CaO">CaO</option>
                  <option value="CaOH2dry">CaOH2dry</option>
                  <option value="CaOH2wet">CaOH2wet</option>
                  <option value="CAP">CAP</option>
                </select>
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HCl_reactif !== 'None' ? Masse_polluant_HCl_kg_h.toFixed(3) : ''}
              </td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <input
                  type="number"
                  value={HCl_efficacité}
                  onChange={(e) => handleChange('HCl efficacité', parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px', textAlign: 'center' }}
                  min="0"
                  max="100"
                  disabled={HCl_reactif === 'None'}
                />
              </td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <input
                  type="number"
                  step="0.1"
                  value={HCl_stoechiométrie}
                  onChange={(e) => handleChange('HCl stoechiométrie', parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px', textAlign: 'center' }}
                  min="0"
                  disabled={HCl_reactif === 'None'}
                />
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {masses_pollutant_output.HCl.toFixed(3)}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HCl_reactif !== 'None' ? mass_residus_HCl.toFixed(3) : '0.000'}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HCl_reactif !== 'None' ? mass_reactif_reel_HCl.toFixed(3) : '0.000'}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HCl_reactif !== 'None' ? mass_reduction_HCl.toFixed(3) : '0.000'}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>HF</td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <select 
                  value={HF_reactif}
                  onChange={(e) => handleChange('HF reactif', e.target.value)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px' }}
                >
                  <option value="None">None</option>
                  <option value="CaCO3">CaCO3</option>
                  <option value="CaO">CaO</option>
                  <option value="CaOH2dry">CaOH2dry</option>
                  <option value="CaOH2wet">CaOH2wet</option>
                  <option value="CAP">CAP</option>
                </select>
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HF_reactif !== 'None' ? Masse_polluant_HF_kg_h.toFixed(3) : ''}
              </td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <input
                  type="number"
                  value={HF_efficacité}
                  onChange={(e) => handleChange('HF efficacité', parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px', textAlign: 'center' }}
                  min="0"
                  max="100"
                  disabled={HF_reactif === 'None'}
                />
              </td>
              <td style={{ padding: '4px', textAlign: 'center', width: '11.11%' }}>
                <input
                  type="number"
                  step="0.1"
                  value={HF_stoechiométrie}
                  onChange={(e) => handleChange('HF stoechiométrie', parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '2px', fontSize: '10px', textAlign: 'center' }}
                  min="0"
                  disabled={HF_reactif === 'None'}
                />
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {masses_pollutant_output.HF.toFixed(3)}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HF_reactif !== 'None' ? mass_residus_HF.toFixed(3) : '0.000'}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HF_reactif !== 'None' ? mass_reactif_reel_HF.toFixed(3) : '0.000'}
              </td>
              <td style={{ padding: '8px', textAlign: 'center', width: '11.11%' }}>
                {HF_reactif !== 'None' ? mass_reduction_HF.toFixed(3) : '0.000'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>Output flue gas</h4>
      <PollutantCalculator 
        masses={masses_pollutant_output} 
        O2_mesure={FG_O2_calcule} 
        O2_ref={O2ref} 
        Debit_fumees_sec_Nm3_h={Debit_fumees_sec_Nm3_h}
      />

      <h3>Bottom ashes calculated</h3>
      <TableGeneric elements={residusCalculations} />
    </div>
  );
};

export default FlueGasPollutantEmission;