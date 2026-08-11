/**
 * Motore di calcolo fotovoltaico — mercato italiano.
 *
 * Tutti i parametri sono dichiarati e citabili: un preventivo che non spiega
 * da dove escono i numeri non converte, e con un cliente informato si ritorce
 * contro. Ogni costante qui sotto ha una fonte o un razionale esplicito.
 */

export type Zona = "nord" | "centro" | "sud";
export type Esposizione = "ottimale" | "buona" | "parziale";

/**
 * Producibilità media annua per kWp installato (kWh/kWp/anno).
 * Valori prudenziali per impianto su falda, dati PVGIS / Atlaimpianti GSE.
 * Sono volutamente sotto la media ottimistica di settore: meglio un cliente
 * che produce più del previsto.
 */
export const PRODUCIBILITA: Record<Zona, number> = {
  nord: 1_150,
  centro: 1_300,
  sud: 1_450,
};

/** Correttivo per orientamento/inclinazione della falda. */
export const FATTORE_ESPOSIZIONE: Record<Esposizione, number> = {
  ottimale: 1.0, // sud, 30°, nessuna ombra
  buona: 0.9, // sud-est / sud-ovest
  parziale: 0.78, // est/ovest o ombreggiamenti parziali
};

/** Prezzo medio energia elettrica per il domestico (€/kWh, tutto incluso). */
export const PREZZO_ENERGIA = 0.25;

/** Valorizzazione dell'energia immessa in rete (Ritiro Dedicato, €/kWh). */
export const PREZZO_IMMISSIONE = 0.1;

/** Quota di produzione auto-consumata: senza accumulo vs con accumulo. */
export const AUTOCONSUMO_SENZA_BATTERIA = 0.32;
export const AUTOCONSUMO_CON_BATTERIA = 0.72;

/** Costo impianto €/kWp. Decresce con la taglia (economia di scala). */
export function costoPerKwp(kwp: number): number {
  if (kwp <= 3) return 2_600;
  if (kwp <= 6) return 2_300;
  if (kwp <= 10) return 2_050;
  return 1_850;
}

/** Costo accumulo al kWh di capacità. */
export const COSTO_BATTERIA_KWH = 780;

/** Detrazione fiscale IRPEF: 50% ripartito in 10 quote annuali. */
export const ALIQUOTA_DETRAZIONE = 0.5;
export const ANNI_DETRAZIONE = 10;

/** Decadimento annuo di resa dei moduli (garanzia lineare tipica). */
export const DEGRADO_ANNUO = 0.005;

/** Emissioni evitate: mix elettrico italiano, kg CO₂ per kWh. */
export const KG_CO2_PER_KWH = 0.28;

export interface InputCalcolo {
  /** Spesa annua attuale in bolletta, € */
  spesaAnnua: number;
  zona: Zona;
  esposizione: Esposizione;
  /** Capacità accumulo in kWh; 0 = nessun accumulo */
  accumuloKwh: number;
}

export interface RisultatoCalcolo {
  kwp: number;
  produzioneAnnua: number;
  consumoAnnuo: number;
  autoconsumoKwh: number;
  immessaKwh: number;
  risparmioAutoconsumo: number;
  ricavoImmissione: number;
  risparmioAnnuo: number;
  costoImpianto: number;
  costoAccumulo: number;
  costoTotale: number;
  detrazioneTotale: number;
  detrazioneAnnua: number;
  costoNetto: number;
  rientroAnni: number;
  guadagno25Anni: number;
  co2EvitataAnnua: number;
  coperturaPercentuale: number;
}

/**
 * Dimensiona l'impianto sul consumo reale e calcola il ritorno economico.
 *
 * Il dimensionamento punta a coprire il fabbisogno annuo, arrotondato a 0,5 kWp
 * e limitato a 20 kWp (oltre si esce dal regime domestico semplificato).
 */
export function calcola(input: InputCalcolo): RisultatoCalcolo {
  const { spesaAnnua, zona, esposizione, accumuloKwh } = input;

  const consumoAnnuo = spesaAnnua / PREZZO_ENERGIA;
  const resaUnitaria = PRODUCIBILITA[zona] * FATTORE_ESPOSIZIONE[esposizione];

  const kwp = Math.min(20, Math.max(2, Math.round((consumoAnnuo / resaUnitaria) * 2) / 2));
  const produzioneAnnua = Math.round(kwp * resaUnitaria);

  const quotaAutoconsumo =
    accumuloKwh > 0 ? AUTOCONSUMO_CON_BATTERIA : AUTOCONSUMO_SENZA_BATTERIA;

  // L'autoconsumo non può superare né la produzione né il fabbisogno.
  const autoconsumoKwh = Math.round(
    Math.min(produzioneAnnua * quotaAutoconsumo, consumoAnnuo),
  );
  const immessaKwh = Math.max(0, produzioneAnnua - autoconsumoKwh);

  const risparmioAutoconsumo = autoconsumoKwh * PREZZO_ENERGIA;
  const ricavoImmissione = immessaKwh * PREZZO_IMMISSIONE;
  const risparmioAnnuo = Math.round(risparmioAutoconsumo + ricavoImmissione);

  const costoImpianto = Math.round(kwp * costoPerKwp(kwp));
  const costoAccumulo = Math.round(accumuloKwh * COSTO_BATTERIA_KWH);
  const costoTotale = costoImpianto + costoAccumulo;

  const detrazioneTotale = Math.round(costoTotale * ALIQUOTA_DETRAZIONE);
  const detrazioneAnnua = Math.round(detrazioneTotale / ANNI_DETRAZIONE);
  const costoNetto = costoTotale - detrazioneTotale;

  const rientroAnni = risparmioAnnuo > 0 ? costoNetto / risparmioAnnuo : 0;

  // Guadagno a 25 anni tenendo conto del degrado lineare dei moduli.
  let cumulato = 0;
  for (let anno = 0; anno < 25; anno++) {
    cumulato += risparmioAnnuo * (1 - DEGRADO_ANNUO * anno);
  }
  const guadagno25Anni = Math.round(cumulato - costoNetto);

  return {
    kwp,
    produzioneAnnua,
    consumoAnnuo: Math.round(consumoAnnuo),
    autoconsumoKwh,
    immessaKwh,
    risparmioAutoconsumo: Math.round(risparmioAutoconsumo),
    ricavoImmissione: Math.round(ricavoImmissione),
    risparmioAnnuo,
    costoImpianto,
    costoAccumulo,
    costoTotale,
    detrazioneTotale,
    detrazioneAnnua,
    costoNetto,
    rientroAnni: Math.round(rientroAnni * 10) / 10,
    guadagno25Anni,
    co2EvitataAnnua: Math.round(produzioneAnnua * KG_CO2_PER_KWH),
    coperturaPercentuale: Math.min(
      100,
      Math.round((produzioneAnnua / consumoAnnuo) * 100),
    ),
  };
}

const fmtEuro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const fmtNum = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0 });

export const euro = (v: number) => fmtEuro.format(v);
export const numero = (v: number) => fmtNum.format(v);
