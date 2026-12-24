# Banca di physics-30 «Corpo nero, stelle e temperature planetarie» (2.2.0).
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, v, vs, carta, cerca, controlla

C = carta('physics-30')
k = lambda *p: cerca(C, *p)

B = Banca('physics-30', 54, 'Fisica', 'base', 'Corpo nero, stelle e temperature planetarie · modelli parametrici')
m = B.modello

m('pf30-emissivita', 'irraggiamento ed emissività', [k('emissività')],
  'media', 110,
  [vs('nero', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000, 1200]), vs('eps', [10, 20, 25, 40, 50, 60, 75, 80, 90])],
  ['abs(nero)', 'abs(eps)', 'abs(eps-100)', 'max(0,1-abs(nero*eps-round(nero*eps/100)*100))',
   'abs(nero*eps/100-nero*(100-eps)/100)', 'abs(nero*eps/100-nero)', 'abs(nero*eps/100-eps)'],
  'nero*eps/100', 'risposta*100-nero*eps',
  'Una superficie con emissività del \\({{eps}}\\) per cento sta a una temperatura dove un corpo nero irraggerebbe \\({{nero}}\\) watt al metro quadrato. Quanto irraggia?',
  'L’emissività riduce l’irraggiamento: \\({{nero}}\\cdot{{eps}}/100={{risposta}}\\) watt al metro quadrato.',
  format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
  distractors=[('nero*(100-eps)/100', 'Quella è la parte che la superficie non irraggia.'),
               ('nero', 'Soltanto un corpo nero perfetto irraggia quel valore.'),
               ('eps', 'Quella è l’emissività, in percentuale.'),
               ('nero*100/eps', 'L’emissività moltiplica l’irraggiamento del corpo nero.')])

m('pf30-corpo-nero', 'corpo nero', [k('corpo nero'), k('Stefan')],
  'media', 120,
  [vs('p0', [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 400, 500]), vs('fat', [2, 3, 4])],
  ['abs(p0)', 'abs(fat)', 'abs(fat-1)', 'abs(p0*fat*fat*fat*fat-p0*fat*fat)', 'abs(p0*fat*fat*fat*fat-p0*fat)', 'abs(p0-1)'],
  'p0*fat*fat*fat*fat', 'risposta-p0*fat*fat*fat*fat',
  'Un corpo nero irraggia \\({{p0}}\\) watt al metro quadrato a una certa temperatura assoluta. Quanto irraggia a \\({{fat}}\\) volte quella temperatura?',
  'La legge di Stefan-Boltzmann va con la quarta potenza della temperatura assoluta: \\({{p0}}\\cdot{{fat}}^4={{risposta}}\\) watt al metro quadrato.',
  format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
  distractors=[('p0*fat', 'L’esponente della legge di Stefan-Boltzmann vale quattro.'),
               ('p0*fat*fat', 'L’esponente della legge di Stefan-Boltzmann vale quattro.'),
               ('p0*fat*fat*fat', 'L’esponente della legge di Stefan-Boltzmann vale quattro.'),
               ('p0', 'Una temperatura diversa cambia l’irraggiamento.')])

m('pf30-planck', 'legge di Planck e quanti', [k('Planck')],
  'media', 120,
  [vs('hc', [1240, 2480, 3720, 4960]), vs('lam', [2, 4, 5, 8, 10, 20, 31, 40, 62, 124, 155, 248, 310, 620])],
  ['abs(hc)', 'abs(lam)', 'max(0,1-abs(hc-round(hc/lam)*lam))',
   'abs(hc/lam-hc)', 'abs(hc/lam-lam)', 'abs(hc/lam-hc*lam)', 'abs(hc/lam-1)'],
  'hc/lam', 'risposta*lam-hc',
  'La legge di Planck descrive lo spettro in quanti di energia. Quanta energia porta un quanto a \\({{lam}}\\) nanometri, con il prodotto fra costante di Planck e velocità della luce pari a \\({{hc}}\\) elettronvolt per nanometro?',
  'Il quanto vale \\(hc/\\lambda={{hc}}/{{lam}}={{risposta}}\\) elettronvolt, e la quantizzazione evita la catastrofe ultravioletta.',
  format='\\({{valore}}\\ \\mathrm{eV}\\)',
  distractors=[('hc*lam', 'Il prodotto va diviso per la lunghezza d’onda.'),
               ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
               ('hc', 'Quello è il prodotto fra costante di Planck e velocità della luce.'),
               ('hc/lam*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf30-wien', 'legge di Wien', [k('Wien')],
  'media', 120,
  [vs('b', [2900]), vs('temp', [21, 22, 24, 25, 28, 29, 30, 32, 35, 36, 38, 40, 42, 45, 48, 50, 52, 55, 56, 58, 60, 62, 64, 65, 68, 70, 72, 75, 80, 85, 90, 95, 98, 105, 110, 116, 120, 125, 130, 140, 145, 150, 160, 180, 200, 220, 240, 250, 290, 300])],
  ['abs(b)', 'abs(temp)'],
  'b*10/temp', 'risposta*temp-b*10',
  'Una stella ha temperatura \\({{temp}}\\) centinaia di kelvin e la costante di Wien vale \\({{b}}\\ \\mathrm{\\mu m\\,K}\\). Quanto vale la lunghezza d’onda del massimo, in nanometri?',
  'La legge di Wien dà \\(\\lambda_{max}=b/T={{risposta|0}}\\) nanometri: più la stella è calda, più il massimo si sposta verso il blu.',
  format='\\({{valore|0}}\\ \\mathrm{nm}\\)',
  distractors=[('b*100/temp', 'Le centinaia di kelvin e i mille nanometri del micrometro lasciano un fattore dieci.'),
               ('temp*100', 'Quella è la temperatura, in kelvin.'),
               ('b', 'Quella è la costante di Wien, ancora da dividere per la temperatura.'),
               ('b*20/temp', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf30-stefan', 'legge di Stefan-Boltzmann', [k('Stefan'), k('corpo nero')],
  'alta', 130,
  [vs('flusso', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
  ['abs(flusso)', 'abs(area)', 'abs(flusso-area)', 'abs(flusso*area-flusso-area)', 'abs(area-1)', 'abs(flusso*area-2*flusso)'],
  'flusso*area', 'risposta-flusso*area',
  'Un corpo nero irraggia \\({{flusso}}\\) kilowatt al metro quadrato da una superficie di \\({{area}}\\) metri quadrati. Quanta potenza emette in tutto?',
  'La potenza vale flusso per area: \\({{flusso}}\\cdot{{area}}={{risposta}}\\) kilowatt.',
  format='\\({{valore}}\\ \\mathrm{kW}\\)',
  distractors=[('flusso+area', 'Flusso e area si moltiplicano.'),
               ('flusso', 'Quello è il flusso, in kilowatt al metro quadrato.'),
               ('area', 'Quella è l’area, in metri quadrati.'),
               ('flusso*area/2', 'Il prodotto vale senza fattori.')])

m('pf30-fotoni-sorgente', 'fotoni di una sorgente', [k('fotoni di una sorgente')],
  'alta', 130,
  [vs('pot', [120, 180, 240, 300, 360, 480, 600, 720, 900, 1200, 1800, 2400]), vs('energia', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
  ['abs(pot)', 'abs(energia)', 'max(0,1-abs(pot-round(pot/energia)*energia))',
   'abs(pot/energia-pot)', 'abs(pot/energia-energia)', 'abs(pot/energia-pot*energia)', 'abs(pot/energia-1)'],
  'pot/energia', 'risposta*energia-pot',
  'Una sorgente emette \\({{pot}}\\) unità di potenza con fotoni da \\({{energia}}\\) unità di energia ciascuno. Quanti fotoni emette al secondo, nelle stesse unità?',
  'Il numero dei fotoni vale potenza su energia del singolo fotone: \\({{pot}}/{{energia}}={{risposta}}\\) al secondo.',
  format='\\({{valore}}\\)',
  distractors=[('pot*energia', 'Potenza ed energia del fotone si dividono.'),
               ('pot', 'Quella è la potenza, nelle unità scelte.'),
               ('energia', 'Quella è l’energia di un fotone.'),
               ('pot/energia*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf30-luminosita-stella', 'temperatura, raggio e luminosità delle stelle', [k('luminosità delle stelle')],
  'alta', 140,
  [vs('rag', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30, 40, 50]), vs('temp', [2, 3, 4, 5])],
  ['abs(rag)', 'abs(temp)', 'abs(temp-1)', 'abs(rag*rag*temp*temp*temp*temp-rag*rag)', 'abs(rag-1)',
   'abs(rag*rag*temp*temp*temp*temp-rag*temp)'],
  'rag*rag*temp*temp*temp*temp', 'risposta-rag*rag*temp*temp*temp*temp',
  'Una stella ha raggio \\({{rag}}\\) volte quello del Sole e temperatura \\({{temp}}\\) volte tanto. Quante volte il Sole è luminosa?',
  'La luminosità va come \\(R^2T^4\\): \\({{rag}}^2\\cdot{{temp}}^4={{risposta}}\\) volte quella del Sole.',
  format='\\({{valore}}\\) volte',
  distractors=[('rag*rag', 'Anche la temperatura entra, con la quarta potenza.'),
               ('temp*temp*temp*temp', 'Anche il raggio entra, con il quadrato.'),
               ('rag*temp', 'Raggio e temperatura entrano con esponenti diversi.'),
               ('rag*rag*temp*temp', 'La temperatura entra con la quarta potenza.')])

m('pf30-indice-colore', 'indice di colore e classi spettrali', [k('indice di colore')],
  'media', 130,
  [vs('blu', [20, 24, 30, 36, 40, 48, 60, 72, 80, 100, 120]), vs('giallo', [10, 12, 15, 18, 20, 24, 30, 36, 40, 50, 60])],
  ['abs(blu)', 'abs(giallo)', 'abs(blu-giallo)', 'abs(blu-2*giallo)', 'abs(blu-giallo-giallo)'],
  'blu-giallo', 'risposta-blu+giallo',
  'Una stella ha magnitudine \\({{blu}}\\) centesimi nel blu e \\({{giallo}}\\) centesimi nel visibile. Quanto vale il suo indice di colore, in centesimi?',
  'L’indice di colore vale la differenza fra le due magnitudini: \\({{blu}}-{{giallo}}={{risposta}}\\) centesimi; più è grande, più la stella è fredda.',
  format='\\({{valore}}\\) centesimi',
  distractors=[('blu+giallo', 'L’indice di colore nasce da una differenza.'),
               ('blu', 'Quella è la magnitudine nel blu.'),
               ('giallo', 'Quella è la magnitudine nel visibile.'),
               ('giallo-blu', 'L’ordine della differenza decide il segno.')])

m('pf30-hr', 'diagramma di Hertzsprung-Russell', [k('Hertzsprung')],
  'alta', 140,
  [vs('lum', [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 400, 441, 484, 576, 625, 729, 900, 1024, 1225, 1600, 2500]), vs('temp', [2, 3, 4, 5])],
  ['abs(lum)', 'abs(temp)',
   'max(0,1-abs(lum-round(sqrt(lum))*round(sqrt(lum))))',
   'abs(sqrt(lum)-lum)', 'abs(sqrt(lum)-temp)', 'abs(sqrt(lum)-1)'],
  'sqrt(lum)', 'risposta*risposta-lum',
  'Sul diagramma di Hertzsprung-Russell una stella sta \\({{lum}}\\) volte sopra il Sole in luminosità, con la stessa temperatura superficiale. Quante volte è più grande in raggio?',
  'A parità di temperatura la luminosità va con il quadrato del raggio: \\(\\sqrt{{{lum}}}={{risposta}}\\) volte il raggio del Sole.',
  format='\\({{valore}}\\) volte',
  distractors=[('lum', 'Quella è la luminosità, che va con il quadrato del raggio.'),
               ('lum/2', 'Il raggio si ottiene con la radice quadrata della luminosità.'),
               ('temp', 'Quello è il fattore di temperatura.'),
               ('sqrt(lum)*2', 'La radice si legge direttamente, senza fattori.')])

m('pf30-temperatura-equilibrio', 'temperatura di equilibrio dei pianeti', [k('temperatura di equilibrio')],
  'alta', 140,
  [vs('t0', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 22, 24, 25, 28, 30, 36, 40, 50]), vs('fat', [16, 81, 256, 625])],
  ['abs(t0)', 'abs(fat)', 'abs(fat-1)',
   'max(0,1-abs(fat-round(sqrt(fat))*round(sqrt(fat))))',
   'abs(t0-1)'],
  't0*sqrt(sqrt(fat))', 'risposta*risposta*risposta*risposta/(t0*t0*t0*t0)-fat',
  'Un pianeta ha temperatura di equilibrio \\({{t0}}\\) decine di kelvin. Quanto varrebbe se il flusso ricevuto diventasse \\({{fat}}\\) volte maggiore?',
  'La temperatura di equilibrio va come la radice quarta del flusso: un flusso \\({{fat}}\\) volte maggiore la moltiplica per \\(\\sqrt[4]{{{fat}}}\\), cioè \\({{risposta}}\\) decine di kelvin.',
  format='\\({{valore}}\\) decine di K',
  distractors=[('t0*fat', 'La temperatura cresce assai più lentamente del flusso.'),
               ('t0', 'Un flusso diverso cambia la temperatura di equilibrio.'),
               ('t0*sqrt(fat)', 'La potenza irraggiata va con la quarta potenza della temperatura, quindi serve la radice quarta.'),
               ('t0*sqrt(sqrt(fat))+t0', 'Il fattore moltiplica la temperatura di partenza, senza aggiungerla di nuovo.')])

m('pf30-serra', 'effetto serra', [k('serra')],
  'media', 130,
  [vs('senza', [200, 210, 220, 240, 250, 255, 260, 280, 300]), vs('salita', [10, 20, 25, 30, 33, 40, 50, 60])],
  ['abs(senza)', 'abs(salita)', 'abs(senza-salita)', 'abs(senza+salita-senza)', 'abs(senza-2*salita)'],
  'senza+salita', 'risposta-senza-salita',
  'Senza atmosfera un pianeta starebbe a \\({{senza}}\\) kelvin, e l’effetto serra alza la temperatura di \\({{salita}}\\) kelvin. Quanto vale la temperatura al suolo?',
  'La temperatura al suolo vale \\({{senza}}+{{salita}}={{risposta}}\\) kelvin, mentre quella di equilibrio vista da fuori resta la prima.',
  format='\\({{valore}}\\ \\mathrm{K}\\)',
  distractors=[('senza-salita', 'L’effetto serra alza la temperatura al suolo.'),
               ('senza', 'Quella è la temperatura senza atmosfera.'),
               ('salita', 'Quello è l’aumento dovuto all’effetto serra.'),
               ('senza*salita', 'L’aumento si somma alla temperatura di equilibrio.')])

m('pf30-fondo-cosmico', 'fondo cosmico di microonde', [k('fondo cosmico')],
  'alta', 140,
  [vs('b', [2900]), vs('temp', [27, 30, 40, 50, 54, 58, 60, 80, 81, 100, 116, 120, 125, 135, 145, 150, 160, 200, 232, 240, 250, 270, 290, 300, 320, 400, 480, 500, 580, 600, 725, 800, 1000, 1160, 1450, 2000, 2500, 2900])],
  ['abs(b)', 'abs(temp)'],
  'b*10/temp', 'risposta*temp-b*10',
  'In una certa epoca il fondo cosmico ha temperatura \\({{temp/10|1}}\\) kelvin, con la costante di Wien pari a \\({{b}}\\ \\mathrm{\\mu m\\,K}\\). Quanto vale la lunghezza d’onda del suo massimo, in micrometri?',
  'La legge di Wien dà \\(\\lambda_{max}=b/T={{risposta|0}}\\) micrometri. Oggi, a circa 2,7 kelvin, il massimo cade poco sopra il millimetro, nelle microonde.',
  format='\\({{valore|0}}\\ \\mathrm{\\mu m}\\)',
  distractors=[('b*temp/10', 'Costante di Wien e temperatura si dividono.'),
               ('b*100/temp', 'La temperatura è già in kelvin: un fattore dieci è di troppo.'),
               ('b', 'Quella è la costante di Wien, ancora da dividere per la temperatura.'),
               ('b*20/temp', 'Il rapporto si legge direttamente, senza fattori.')])

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-30')
