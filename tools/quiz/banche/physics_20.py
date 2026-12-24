# Banca di physics-20 «Termodinamica ed entropia» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-20')
k = lambda *p: cerca(C, *p)

B = Banca('physics-20', 44, 'Fisica', 'base', 'Termodinamica ed entropia · modelli parametrici')
m = B.modello

m(
    'pf20-primo-principio',
    'primo principio',
    [k('primo principio')],
    'base',
    80,
    [
        vs('q', [20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]),
        vs('lav', [10, 20, 25, 30, 40, 50, 60, 75, 80, 100, 120]),
    ],
    ['abs(q)', 'abs(lav)', 'abs(q-lav)', 'abs(q-2*lav)', 'abs(q-lav-lav)'],
    'q-lav',
    'risposta-q+lav',
    'Un gas assorbe \\({{q}}\\) joule di calore e compie \\({{lav}}\\) joule di lavoro sull’ambiente. Di quanto cambia la sua energia interna?',
    'Il primo principio dà \\(\\Delta U=Q-L={{q}}-{{lav}}={{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('q+lav', 'Il lavoro compiuto dal gas esce dal bilancio dell’energia interna.'),
        ('q', 'Una parte del calore se ne va come lavoro.'),
        ('lav', 'Quello è il lavoro, mentre l’energia interna raccoglie il resto.'),
        ('lav-q', 'Il calore assorbito entra con il segno più.'),
    ],
)

m(
    'pf20-lavoro-isobara',
    'lavoro termodinamico',
    [k('lavoro termodinamico'), k('isobare')],
    'media',
    100,
    [
        vs('pres', [100, 120, 150, 200, 250, 300, 400, 500]),
        vs('v1', [2, 3, 4, 5, 6, 8, 10]),
        vs('v2', [4, 5, 6, 8, 10, 12, 15, 20, 25]),
    ],
    [
        'abs(pres)',
        'abs(v1)',
        'abs(v2)',
        'max(0,v2-v1)',
        'abs(pres*(v2-v1)-pres*v2)',
        'abs(pres*(v2-v1)-pres)',
        'abs(v2-2*v1)',
    ],
    'pres*(v2-v1)',
    'risposta-pres*(v2-v1)',
    'Un gas si espande a pressione costante di \\({{pres}}\\) kilopascal da \\({{v1}}\\) a \\({{v2}}\\) litri. Quanto lavoro compie?',
    'A pressione costante il lavoro vale \\(p\\Delta V={{pres}}({{v2}}-{{v1}})={{risposta}}\\) joule, con il volume in litri e la pressione in kilopascal.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('pres*v2', 'Nel lavoro entra la variazione di volume fra i due stati.'),
        ('pres*v1', 'Nel lavoro entra la differenza fra volume finale e iniziale.'),
        ('pres*(v2+v1)', 'Il lavoro dipende dalla differenza fra i volumi.'),
        ('v2-v1', 'Anche la pressione entra nel conto.'),
    ],
)

m(
    'pf20-isocora',
    'trasformazioni isocore',
    [k('isobare e isocore'), k('primo principio')],
    'media',
    90,
    [vs('q', [20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]), vs('v1', [2, 3, 4, 5, 6, 8, 10, 12])],
    ['abs(q)', 'abs(v1)', 'abs(q-v1)', 'abs(q-2*v1)', 'abs(q-v1-v1)'],
    'q',
    'risposta-q',
    'Un gas chiuso in un recipiente rigido da \\({{v1}}\\) litri assorbe \\({{q}}\\) joule di calore. Di quanto cambia la sua energia interna?',
    'A volume fermo il gas resta senza lavoro da compiere, quindi tutto il calore diventa energia interna: \\({{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('0-q', 'Il calore assorbito alza l’energia interna.'),
        ('q*v1', 'Il volume resta fermo e non entra nel bilancio.'),
        ('v1', 'Quello è il volume, in litri.'),
        ('q/2', 'Senza lavoro il calore entra per intero nell’energia interna.'),
    ],
)

m(
    'pf20-isoterma',
    'trasformazioni isoterme',
    [k('isoterme'), k('primo principio')],
    'media',
    110,
    [vs('q', [20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]), vs('temp', [200, 250, 300, 400, 500])],
    ['abs(q)', 'abs(temp)', 'abs(q-temp)', 'abs(q-2*temp)', 'abs(q*2-temp)'],
    'q',
    'risposta-q',
    'Un gas ideale si espande a temperatura costante assorbendo \\({{q}}\\) joule di calore a \\({{temp}}\\) kelvin. Quanto lavoro compie?',
    'In un gas ideale l’energia interna dipende dalla sola temperatura, quindi a temperatura costante il lavoro eguaglia il calore: \\({{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('0-q', 'Il gas che si espande compie lavoro positivo.'),
        ('q/2', 'A temperatura costante tutto il calore diventa lavoro.'),
        ('q*temp', 'La temperatura resta costante e non moltiplica il calore.'),
        ('temp', 'Quella è la temperatura, in kelvin.'),
    ],
)

m(
    'pf20-adiabatica',
    'trasformazioni adiabatiche',
    [k('adiabatiche'), k('primo principio')],
    'media',
    110,
    [vs('lav', [20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]), vs('temp', [200, 250, 300, 400, 500])],
    ['abs(lav)', 'abs(temp)', 'abs(lav-temp)', 'abs(lav-2*temp)', 'abs(lav*2-temp)'],
    '0-lav',
    'risposta+lav',
    'Un gas si espande senza scambiare calore e compie \\({{lav}}\\) joule di lavoro, partendo da \\({{temp}}\\) kelvin. Di quanto cambia la sua energia interna?',
    'Senza calore scambiato il primo principio dà \\(\\Delta U=-L=-{{lav}}={{risposta}}\\) joule: il gas si raffredda espandendosi.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('lav', 'Il lavoro compiuto dal gas abbassa la sua energia interna.'),
        ('0-lav*2', 'Il lavoro entra nel bilancio una volta sola.'),
        ('temp', 'Quella è la temperatura iniziale, in kelvin.'),
        ('0-temp', 'Nel bilancio entra il lavoro, in joule.'),
    ],
)

m(
    'pf20-ciclo',
    'cicli termodinamici',
    [k('cicli termodinamici'), k('primo principio')],
    'media',
    110,
    [
        vs('qa', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('qc', [20, 25, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250]),
    ],
    ['abs(qa)', 'abs(qc)', 'max(0,qa-qc)', 'abs(qa-2*qc)', 'abs(qa-qc-qc)'],
    'qa-qc',
    'risposta-qa+qc',
    'In un ciclo una macchina assorbe \\({{qa}}\\) joule dalla sorgente calda e ne cede \\({{qc}}\\) a quella fredda. Quanto lavoro compie in un giro?',
    'Su un ciclo l’energia interna torna al punto di partenza, quindi \\(L=Q_a-Q_c={{qa}}-{{qc}}={{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('qa+qc', 'Il calore ceduto esce dal sistema e va sottratto.'),
        ('qa', 'Una parte del calore assorbito viene ceduta alla sorgente fredda.'),
        ('qc', 'Quello è il calore ceduto, mentre il lavoro è la differenza.'),
        ('qc-qa', 'Il calore assorbito supera quello ceduto in una macchina termica.'),
    ],
)

m(
    'pf20-rendimento',
    'motori termici e rendimento',
    [k('rendimento'), k('cicli termodinamici')],
    'media',
    110,
    [
        vs('qa', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('lav', [10, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200]),
    ],
    [
        'abs(qa)',
        'abs(lav)',
        'max(0,qa-lav)',
        'max(0,1-abs(lav*100-round(lav*100/qa)*qa))',
        'abs(lav*100/qa-100)',
        'abs(lav*100/qa-lav)',
        'abs(lav*100/qa-qa*100/lav)',
    ],
    'lav*100/qa',
    'risposta*qa-lav*100',
    'Un motore assorbe \\({{qa}}\\) joule e ne restituisce \\({{lav}}\\) come lavoro. Quanto vale il suo rendimento, in percentuale?',
    'Il rendimento vale \\(L/Q_a={{lav}}/{{qa}}\\), cioè \\({{risposta}}\\) per cento.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('qa*100/lav', 'Il rapporto chiesto ha il lavoro al numeratore.'),
        ('qa-lav', 'Quello è il calore ceduto, in joule.'),
        ('lav', 'Quello è il lavoro, in joule.'),
        ('lav*100/qa*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf20-carnot',
    'ciclo di Carnot',
    [k('Carnot'), k('rendimento')],
    'alta',
    130,
    [
        vs('tc', [200, 250, 300, 320, 400, 500, 600, 625, 800, 1000]),
        vs('tf', [100, 120, 125, 150, 160, 180, 200, 240, 250, 300, 320, 375, 400, 480, 500, 600]),
    ],
    [
        'abs(tc)',
        'abs(tf)',
        'max(0,tc-tf)',
        'max(0,1-abs((tc-tf)*100-round((tc-tf)*100/tc)*tc))',
        'abs((tc-tf)*100/tc-100)',
        'abs((tc-tf)*100/tc-tf*100/tc)',
        'abs((tc-tf)*100/tc-tc)',
    ],
    '(tc-tf)*100/tc',
    'risposta*tc-(tc-tf)*100',
    'Una macchina di Carnot lavora fra \\({{tc}}\\) e \\({{tf}}\\) kelvin. Quanto vale il suo rendimento, in percentuale?',
    'Il rendimento di Carnot vale \\(1-T_f/T_c=({{tc}}-{{tf}})/{{tc}}\\), cioè \\({{risposta}}\\) per cento: il massimo possibile fra quelle due sorgenti.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('tf*100/tc', 'Quella è la frazione di calore ceduta alla sorgente fredda.'),
        ('tc-tf', 'Quella è la differenza di temperatura, in kelvin.'),
        ('tc*100/tf', 'Il rendimento resta sotto il cento per cento.'),
        ('100', 'Nessuna macchina termica raggiunge il cento per cento.'),
    ],
)

m(
    'pf20-frigorifero',
    'frigoriferi e pompe di calore',
    [k('frigoriferi')],
    'alta',
    130,
    [
        vs('qf', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000, 1200]),
        vs('lav', [20, 25, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250]),
    ],
    [
        'abs(qf)',
        'abs(lav)',
        'max(0,qf-lav)',
        'max(0,1-abs(qf-round(qf/lav)*lav))',
        'abs(qf/lav-qf)',
        'abs(qf/lav-lav)',
        'abs(qf/lav-qf*lav)',
        'abs(qf/lav-1)',
    ],
    'qf/lav',
    'risposta*lav-qf',
    'Un frigorifero toglie \\({{qf}}\\) joule dalla cella spendendo \\({{lav}}\\) joule di lavoro. Quanto vale il suo coefficiente di prestazione?',
    'Il coefficiente di prestazione vale \\(Q_f/L={{qf}}/{{lav}}={{risposta}}\\), e può superare uno senza violare alcun principio.',
    format='\\({{valore}}\\)',
    distractors=[
        ('qf+lav', 'Il coefficiente di prestazione nasce da un rapporto.'),
        ('qf-lav', 'Quello è il calore ceduto all’ambiente, in joule.'),
        ('qf', 'Quello è il calore tolto, in joule.'),
        ('qf/lav*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf20-secondo-principio',
    'secondo principio',
    [k('secondo principio'), k('Carnot')],
    'alta',
    130,
    [
        vs('tc', [300, 400, 500, 600, 800]),
        vs('tf', [100, 150, 200, 240, 250, 300, 400]),
        vs('dichiarato', [60, 70, 75, 80, 85, 90, 95]),
    ],
    [
        'abs(tc)',
        'abs(tf)',
        'abs(dichiarato)',
        'max(0,tc-tf)',
        'max(0,1-abs((tc-tf)*100-round((tc-tf)*100/tc)*tc))',
        'max(0,dichiarato-(tc-tf)*100/tc)',
        'abs(dichiarato-(tc-tf)*100/tc-(tc-tf)*100/tc)',
    ],
    'dichiarato-(tc-tf)*100/tc',
    'risposta*tc-dichiarato*tc+(tc-tf)*100',
    'Un costruttore dichiara un rendimento del \\({{dichiarato}}\\) per cento per una macchina fra \\({{tc}}\\) e \\({{tf}}\\) kelvin. Di quanti punti percentuali la dichiarazione supera il limite di Carnot?',
    'Il limite di Carnot vale \\({{(tc-tf)*100/tc}}\\) per cento, quindi la dichiarazione lo supera di \\({{risposta}}\\) punti: il secondo principio la esclude.',
    format='\\({{valore}}\\) punti',
    distractors=[
        ('dichiarato', 'Il confronto va fatto con il limite di Carnot.'),
        ('(tc-tf)*100/tc', 'Quello è il limite di Carnot.'),
        ('dichiarato+(tc-tf)*100/tc', 'Lo scarto nasce da una differenza.'),
        ('100-dichiarato', 'Il confronto va fatto con il limite di Carnot.'),
    ],
)

m(
    'pf20-entropia-clausius',
    'entropia di Clausius',
    [k('Clausius')],
    'media',
    120,
    [vs('q', [200, 240, 300, 400, 480, 600, 800, 1000, 1200, 1500, 2000]), vs('temp', [200, 240, 250, 300, 400, 500])],
    [
        'abs(q)',
        'abs(temp)',
        'max(0,1-abs(q*100-round(q*100/temp)*temp))',
        'abs(q*100/temp-q)',
        'abs(q*100/temp-temp)',
        'abs(q*100/temp-temp*100/q)',
    ],
    'q*100/temp',
    'risposta*temp-q*100',
    'Un sistema assorbe \\({{q}}\\) joule di calore a temperatura costante di \\({{temp}}\\) kelvin. Di quanto cresce la sua entropia, in centesimi di joule al kelvin?',
    'La definizione di Clausius dà \\(\\Delta S=Q/T={{q}}/{{temp}}\\), cioè \\({{risposta}}\\) centesimi di joule al kelvin.',
    format='\\({{valore}}\\) centesimi di J/K',
    distractors=[
        ('temp*100/q', 'Il rapporto chiesto ha il calore al numeratore.'),
        ('q*temp', 'Calore e temperatura si dividono.'),
        ('q', 'Quello è il calore, in joule.'),
        ('temp', 'Quella è la temperatura, in kelvin.'),
    ],
)

m(
    'pf20-entropia-boltzmann',
    'entropia statistica di Boltzmann',
    [k('Boltzmann'), k('Clausius')],
    'alta',
    140,
    [vs('part', [2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 30]), vs('stati', [2, 3, 4, 5])],
    [
        'abs(part)',
        'abs(stati)',
        'abs(part-stati)',
        'abs(pow(stati,part)-stati*part)',
        'abs(pow(stati,part)-part)',
        'abs(part-1)',
    ],
    'pow(stati,part)',
    'risposta-pow(stati,part)',
    'Un sistema di \\({{part}}\\) particelle lascia a ciascuna \\({{stati}}\\) stati. Quante configurazioni conta la molteplicità che entra nell’entropia di Boltzmann?',
    'La molteplicità vale \\({{stati}}^{{part}}={{risposta}}\\), e l’entropia ne prende il logaritmo moltiplicato per la costante di Boltzmann.',
    format='\\({{valore}}\\)',
    distractors=[
        ('stati*part', 'Le scelte delle particelle si moltiplicano fra loro.'),
        ('pow(part,stati)', 'La base è il numero degli stati e l’esponente quello delle particelle.'),
        ('stati', 'Quello è il numero degli stati di una particella.'),
        ('part', 'Quello è il numero delle particelle.'),
    ],
)

m(
    'pf20-entropia-mescolamento',
    'entropia di mescolamento',
    [k('mescolamento')],
    'alta',
    140,
    [vs('part', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('scomparti', [2, 4, 8])],
    ['abs(part)', 'abs(scomparti)', 'abs(part-scomparti)', 'abs(pow(scomparti,part)-scomparti*part)', 'abs(part-1)'],
    'pow(scomparti,part)',
    'risposta-pow(scomparti,part)',
    'Si toglie il setto fra \\({{scomparti}}\\) scomparti e \\({{part}}\\) particelle possono stare in ciascuno. Di quante volte cresce la molteplicità del sistema?',
    'Ogni particella guadagna \\({{scomparti}}\\) possibilità, quindi la molteplicità cresce di \\({{scomparti}}^{{part}}={{risposta}}\\) volte: ecco l’entropia di mescolamento.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('scomparti*part', 'Le possibilità di ciascuna particella si moltiplicano fra loro.'),
        ('pow(part,scomparti)', 'La base è il numero degli scomparti e l’esponente quello delle particelle.'),
        ('scomparti', 'Quello è il numero degli scomparti.'),
        ('part', 'Quello è il numero delle particelle.'),
    ],
)

m(
    'pf20-produzione-entropia',
    'produzione di entropia',
    [k('produzione di entropia')],
    'alta',
    140,
    [
        vs('q', [200, 240, 300, 400, 480, 600, 800, 1000, 1200]),
        vs('tc', [400, 500, 600, 800]),
        vs('tf', [200, 240, 250, 300]),
    ],
    [
        'abs(q)',
        'abs(tc)',
        'abs(tf)',
        'max(0,tc-tf)',
        'max(0,1-abs(q*100-round(q*100/tf)*tf))',
        'max(0,1-abs(q*100-round(q*100/tc)*tc))',
        'abs(q*100/tf-q*100/tc-q*100/tc)',
        'abs(q*100/tf-q*100/tc-q)',
    ],
    'q*100/tf-q*100/tc',
    'risposta*tc*tf-q*100*tc+q*100*tf',
    'Calore per \\({{q}}\\) joule passa da una sorgente a \\({{tc}}\\) kelvin a una a \\({{tf}}\\) kelvin. Quanta entropia produce il passaggio, in centesimi di joule al kelvin?',
    'La sorgente calda perde \\({{q*100/tc}}\\) e quella fredda guadagna \\({{q*100/tf}}\\), quindi restano \\({{risposta}}\\) centesimi di joule al kelvin: l’energia resta, la qualità cala.',
    format='\\({{valore}}\\) centesimi di J/K',
    distractors=[
        ('q*100/tc', 'Quella è l’entropia perduta dalla sorgente calda.'),
        ('q*100/tf', 'Quella è l’entropia guadagnata dalla sorgente fredda.'),
        ('q*100/tf+q*100/tc', 'Il bilancio sottrae l’entropia perduta a quella guadagnata.'),
        ('q', 'Quello è il calore, in joule.'),
    ],
)

m(
    'pf20-helmholtz',
    'energia libera di Helmholtz',
    [k('Helmholtz')],
    'alta',
    130,
    [
        vs('u', [200, 240, 300, 400, 480, 600, 800, 1000]),
        vs('temp', [200, 250, 300, 400, 500]),
        vs('s', [1, 2, 3, 4, 5]),
    ],
    ['abs(u)', 'abs(temp)', 'abs(s)', 'abs(u-temp*s)', 'abs(u-temp)', 'abs(temp*s-u-temp)'],
    'u-temp*s',
    'risposta-u+temp*s',
    'Un sistema ha energia interna \\({{u}}\\) joule a \\({{temp}}\\) kelvin, con entropia \\({{s}}\\) joule al kelvin. Quanto vale la sua energia libera di Helmholtz?',
    'L’energia libera vale \\(F=U-TS={{u}}-{{temp}}\\cdot{{s}}={{risposta}}\\) joule: la parte di energia che può diventare lavoro a temperatura costante.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('u+temp*s', 'Il termine entropico va sottratto.'),
        ('u', 'Il termine entropico abbassa la parte utilizzabile.'),
        ('temp*s', 'Quella è la parte legata all’entropia.'),
        ('u-temp', 'Nel termine entropico entra anche l’entropia.'),
    ],
)

m(
    'pf20-gibbs',
    'entalpia ed energia libera di Gibbs',
    [k('Gibbs')],
    'alta',
    140,
    [
        vs('u', [200, 240, 300, 400, 480, 600, 800, 1000]),
        vs('pres', [100, 120, 150, 200]),
        vs('vol', [1, 2, 3, 4, 5]),
        vs('temp', [200, 250, 300, 400]),
        vs('s', [1, 2, 3, 4, 5]),
    ],
    [
        'abs(u)',
        'abs(pres)',
        'abs(vol)',
        'abs(temp)',
        'abs(s)',
        'abs(u+pres*vol-temp*s-u)',
        'abs(u+pres*vol-temp*s-u-pres*vol)',
        'abs(u+pres*vol-temp*s-temp*s)',
        'abs(pres*vol-temp*s)',
    ],
    'u+pres*vol-temp*s',
    'risposta-u-pres*vol+temp*s',
    'Un sistema ha energia interna \\({{u}}\\) joule, pressione \\({{pres}}\\) kilopascal, volume \\({{vol}}\\) litri, temperatura \\({{temp}}\\) kelvin ed entropia \\({{s}}\\) joule al kelvin. Quanto vale la sua energia libera di Gibbs?',
    'L’entalpia vale \\(U+pV={{u+pres*vol}}\\) joule e l’energia libera di Gibbs toglie \\(TS\\): \\({{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('u+pres*vol', 'Quella è l’entalpia, ancora da ridurre del termine entropico.'),
        ('u-temp*s', 'Quella è l’energia libera di Helmholtz, senza il termine di pressione e volume.'),
        ('u+pres*vol+temp*s', 'Il termine entropico va sottratto.'),
        ('pres*vol-temp*s', 'Anche l’energia interna entra nel conto.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-20')
