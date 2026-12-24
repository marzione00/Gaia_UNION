# Banca di physics-14 «Fluidi in quiete e in moto» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-14')
k = lambda *p: cerca(C, *p)

B = Banca('physics-14', 38, 'Fisica', 'base', 'Fluidi in quiete e in moto · modelli parametrici')
m = B.modello

m(
    'pf14-pressione',
    'pressione',
    [k('pressione'), k('principio di Pascal')],
    'base',
    70,
    [
        vs('f', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240, 300, 360, 480, 600]),
        vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(f)',
        'abs(area)',
        'abs(f-area)',
        'max(0,1-abs(f-round(f/area)*area))',
        'abs(f/area-f)',
        'abs(f/area-area)',
        'abs(f/area-f*area)',
        'abs(f/area-1)',
    ],
    'f/area',
    'risposta*area-f',
    'Una forza di \\({{f}}\\) newton preme perpendicolarmente su una superficie di \\({{area}}\\) metri quadrati. Quanto vale la pressione?',
    'La pressione vale \\(p=F/A={{f}}/{{area}}={{risposta}}\\) pascal.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('f*area', 'Forza e area si dividono, perché il pascal vale un newton al metro quadrato.'),
        ('f', 'Quella è la forza, in newton.'),
        ('area', 'Quella è l’area, in metri quadrati.'),
        ('f/area*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf14-stevino',
    'legge di Stevino',
    [k('Stevino')],
    'media',
    90,
    [
        vs('dens', [800, 1000, 1030, 1200, 1300, 2000, 2500, 13600]),
        vs('g', [5, 10]),
        vs('prof', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]),
    ],
    ['abs(dens)', 'abs(g)', 'abs(prof)', 'abs(dens*g*prof-dens*g)', 'abs(dens*g*prof-dens*prof)', 'abs(prof-1)'],
    'dens*g*prof',
    'risposta-dens*g*prof',
    'Un liquido di densità \\({{dens}}\\) chilogrammi al metro cubo riempie un recipiente, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto vale la pressione idrostatica a \\({{prof}}\\) metri di profondità?',
    'La legge di Stevino dà \\(p=\\rho g h={{dens}}\\cdot{{g}}\\cdot{{prof}}={{risposta}}\\) pascal, indipendente dalla forma del recipiente.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('dens*g', 'Anche la profondità entra nel conto.'),
        ('dens*prof', 'Anche il campo gravitazionale entra nel conto.'),
        ('g*prof', 'Anche la densità entra nel conto.'),
        ('dens*g*prof*2', 'La pressione vale il prodotto, senza fattori.'),
    ],
)

m(
    'pf14-assoluta-relativa',
    'pressione assoluta e relativa',
    [k('assoluta e relativa'), k('pressione atmosferica')],
    'base',
    80,
    [
        vs('rel', [1000, 2000, 2500, 4000, 5000, 8000, 10000, 12000, 15000, 20000, 25000, 40000, 50000]),
        vs('atm', [95000, 98000, 100000, 101000, 102000, 105000]),
    ],
    ['abs(rel)', 'abs(atm)', 'abs(rel-atm)', 'abs(rel+atm-2*rel)', 'abs(rel+atm-2*atm)', 'abs(atm-rel-rel)'],
    'rel+atm',
    'risposta-rel-atm',
    'Un manometro segna \\({{rel}}\\) pascal mentre la pressione atmosferica vale \\({{atm}}\\) pascal. Quanto vale la pressione assoluta?',
    'La pressione assoluta somma quella atmosferica alla relativa: \\({{rel}}+{{atm}}={{risposta}}\\) pascal.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('atm-rel', 'Il manometro misura quanto la pressione supera quella atmosferica.'),
        ('rel', 'Quella è la pressione relativa, letta sul manometro.'),
        ('atm', 'Quella è la sola pressione atmosferica.'),
        ('rel*atm', 'Le due pressioni si sommano.'),
    ],
)

m(
    'pf14-vasi-comunicanti',
    'vasi comunicanti',
    [k('vasi comunicanti'), k('Stevino')],
    'alta',
    120,
    [
        vs('d1', [800, 900, 1000, 1200, 1250, 1500, 2000, 2500]),
        vs('d2', [800, 900, 1000, 1200, 1250, 1500, 2000, 2500]),
        vs('h1', [4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50]),
    ],
    [
        'abs(d1)',
        'abs(d2)',
        'abs(h1)',
        'abs(d1-d2)',
        'max(0,1-abs(d1*h1-round(d1*h1/d2)*d2))',
        'abs(d1*h1/d2-h1)',
        'abs(d1*h1/d2-d2*h1/d1)',
        'abs(d1*h1/d2-d1)',
        'abs(d1*h1/d2-d2)',
    ],
    'd1*h1/d2',
    'risposta*d2-d1*h1',
    'In un tubo a U stanno due liquidi che non si mescolano, di densità \\({{d1}}\\) e \\({{d2}}\\) chilogrammi al metro cubo. Se la colonna del primo è alta \\({{h1}}\\) centimetri, quanto è alta quella del secondo sopra la superficie di separazione?',
    'All’equilibrio le pressioni si eguagliano: \\({{d1}}\\cdot{{h1}}={{d2}}h\\), quindi \\(h={{risposta}}\\) centimetri; il liquido più leggero forma la colonna più alta.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('d2*h1/d1', 'Le altezze stanno in rapporto inverso alle densità.'),
        ('h1', 'Le due colonne hanno la stessa altezza soltanto a densità uguali.'),
        ('d1*h1', 'Quello è il prodotto fra densità e altezza, ancora da dividere.'),
        ('h1*2', 'Il rapporto dipende dalle due densità.'),
    ],
)

m(
    'pf14-manometro',
    'manometri e barometri',
    [k('manometri'), k('Stevino')],
    'media',
    100,
    [
        vs('dens', [800, 1000, 1200, 13600]),
        vs('g', [5, 10]),
        vs('disl', [2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 76]),
    ],
    [
        'abs(dens)',
        'abs(g)',
        'abs(disl)',
        'max(0,1-abs(dens*g*disl-round(dens*g*disl/100)*100))',
        'abs(dens*g*disl/100-dens*g*disl)',
        'abs(dens*g*disl/100-dens*disl/100)',
        'abs(dens*g*disl/100-disl)',
    ],
    'dens*g*disl/100',
    'risposta*100-dens*g*disl',
    'Un manometro a liquido di densità \\({{dens}}\\) chilogrammi al metro cubo segna un dislivello di \\({{disl}}\\) centimetri, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto vale la pressione misurata?',
    'Il dislivello vale \\({{disl}}/100={{disl/100|2}}\\) metri, quindi la pressione vale \\({{dens}}\\cdot{{g}}\\cdot{{disl/100|2}}={{risposta}}\\) pascal.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('dens*g*disl', 'Il dislivello va portato in metri.'),
        ('dens*disl/100', 'Anche il campo gravitazionale entra nel conto.'),
        ('disl', 'Quello è il dislivello, in centimetri.'),
        ('dens*g*disl/10', 'Un centimetro vale un centesimo di metro.'),
    ],
)

m(
    'pf14-pascal',
    'principio di Pascal',
    [k('principio di Pascal'), k('assoluta e relativa')],
    'media',
    90,
    [
        vs('p0', [20000, 25000, 40000, 50000, 80000, 100000, 120000, 150000]),
        vs('agg', [5000, 8000, 10000, 12000, 15000, 20000, 25000, 40000, 50000]),
    ],
    ['abs(p0)', 'abs(agg)', 'abs(p0-agg)', 'abs(p0+agg-2*p0)', 'abs(p0+agg-2*agg)', 'abs(p0-2*agg)'],
    'p0+agg',
    'risposta-p0-agg',
    'Un liquido chiuso sta a \\({{p0}}\\) pascal; un pistone aggiunge \\({{agg}}\\) pascal su una parte della superficie. Quanto vale la pressione in un altro punto del liquido, alla stessa quota?',
    'Il principio di Pascal trasmette l’aumento a ogni punto del fluido: \\({{p0}}+{{agg}}={{risposta}}\\) pascal.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('p0', 'L’aumento si trasmette a tutto il fluido.'),
        ('agg', 'Alla pressione aggiunta si somma quella che c’era.'),
        ('p0-agg', 'Il pistone aumenta la pressione.'),
        ('p0+agg*2', 'L’aumento si trasmette una volta sola.'),
    ],
)

m(
    'pf14-torchio',
    'macchine idrauliche',
    [k('macchine idrauliche'), k('principio di Pascal')],
    'alta',
    110,
    [
        vs('f1', [20, 24, 30, 36, 40, 48, 50, 60, 80, 100, 120, 150]),
        vs('a1', [2, 3, 4, 5, 6, 8, 10]),
        vs('a2', [20, 24, 30, 40, 50, 60, 80, 100, 120, 150, 200]),
    ],
    [
        'abs(f1)',
        'abs(a1)',
        'abs(a2)',
        'max(0,a2-a1)',
        'max(0,1-abs(f1*a2-round(f1*a2/a1)*a1))',
        'abs(f1*a2/a1-f1)',
        'abs(f1*a2/a1-f1*a1/a2)',
        'abs(f1*a2/a1-a2)',
        'abs(f1*a2/a1-f1*a2)',
    ],
    'f1*a2/a1',
    'risposta*a1-f1*a2',
    'In un torchio idraulico una forza di \\({{f1}}\\) newton agisce sul pistone piccolo di \\({{a1}}\\) centimetri quadrati. Quanta forza compare sul pistone grande di \\({{a2}}\\) centimetri quadrati?',
    'La pressione è la stessa nei due rami, quindi \\(F_2=F_1A_2/A_1={{f1}}\\cdot{{a2}}/{{a1}}={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('f1*a1/a2', 'Il pistone grande riceve una forza maggiore.'),
        ('f1', 'Le due aree diverse cambiano la forza.'),
        ('f1*a2', 'L’area del pistone piccolo sta al denominatore.'),
        ('f1*2', 'Il rapporto fra le aree decide il guadagno.'),
    ],
)

m(
    'pf14-viscosita',
    'viscosità',
    [k('viscosità')],
    'alta',
    120,
    [
        vs('eta100', [50, 100, 150, 200, 250, 400, 500, 800, 1000]),
        vs('area', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
        vs('vel', [2, 4, 5, 8, 10, 20]),
        vs('dist', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(eta100)',
        'abs(area)',
        'abs(vel)',
        'abs(dist)',
        'max(0,1-abs(eta100*area*vel-round(eta100*area*vel/(100*dist))*100*dist))',
        'abs(eta100*area*vel/(100*dist)-eta100*area*vel/100)',
        'abs(eta100*area*vel/(100*dist)-area*vel/dist)',
        'abs(eta100*area*vel/(100*dist)-eta100/100)',
    ],
    'eta100*area*vel/(100*dist)',
    'risposta*100*dist-eta100*area*vel',
    'Due lastre di area \\({{area}}\\) metri quadrati scorrono una sull’altra a \\({{vel}}\\) metri al secondo, separate da \\({{dist}}\\) millimetri di fluido con viscosità \\({{eta100/100|2}}\\) pascal per secondo. Quanta forza serve per mantenere lo scorrimento, in kilonewton?',
    'La forza viscosa vale \\(\\eta Av/d={{eta100/100|2}}\\cdot{{area}}\\cdot{{vel}}/{{dist}}={{risposta}}\\) kilonewton: la distanza in millimetri porta il fattore mille.',
    format='\\({{valore}}\\ \\mathrm{kN}\\)',
    distractors=[
        ('eta100*area*vel/100', 'La distanza fra le lastre sta al denominatore.'),
        ('area*vel/dist', 'Anche la viscosità entra nel conto.'),
        ('eta100*area*vel*dist/100', 'La distanza sta al denominatore.'),
        ('eta100/100', 'Quella è la viscosità, in pascal per secondo.'),
    ],
)

m(
    'pf14-reynolds',
    'numero di Reynolds',
    [k('Reynolds')],
    'alta',
    130,
    [
        vs('dens', [800, 1000, 1200, 1500, 2000]),
        vs('vel', [1, 2, 4, 5, 8, 10, 20]),
        vs('diam', [1, 2, 4, 5, 8, 10, 20, 25, 50]),
        vs('eta1000', [1, 2, 4, 5, 8, 10, 20, 25, 50]),
    ],
    [
        'abs(dens)',
        'abs(vel)',
        'abs(diam)',
        'abs(eta1000)',
        'max(0,1-abs(dens*vel*diam-round(dens*vel*diam/(eta1000*1000/1000))*eta1000))',
        'max(0,1-abs(dens*vel*diam*1000-round(dens*vel*diam*1000/eta1000)*eta1000))',
        'abs(dens*vel*diam*1000/eta1000-dens*vel*diam)',
        'abs(dens*vel*diam*1000/eta1000-dens*vel/eta1000)',
    ],
    'dens*vel*diam*1000/eta1000',
    'risposta*eta1000-dens*vel*diam*1000',
    'Un fluido di densità \\({{dens}}\\) chilogrammi al metro cubo scorre a \\({{vel}}\\) metri al secondo in un tubo di diametro \\({{diam}}\\) metri, con viscosità \\({{eta1000/1000|3}}\\) pascal per secondo. Quanto vale il numero di Reynolds?',
    'Il numero di Reynolds vale \\(\\rho v d/\\eta={{dens}}\\cdot{{vel}}\\cdot{{diam}}/{{eta1000/1000|3}}={{risposta}}\\), un numero puro.',
    format='\\({{valore}}\\)',
    distractors=[
        ('dens*vel*diam', 'La viscosità sta al denominatore.'),
        ('dens*vel*1000/eta1000', 'Anche il diametro entra nel conto.'),
        ('vel*diam*1000/eta1000', 'Anche la densità entra nel conto.'),
        ('dens*vel*diam*eta1000/1000', 'La viscosità sta al denominatore.'),
    ],
)

m(
    'pf14-laminare-turbolento',
    'moto laminare e turbolento',
    [k('laminare'), k('Reynolds')],
    'media',
    100,
    [vs('soglia', [2000, 2300, 2500]), vs('volte', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30])],
    ['abs(soglia)', 'abs(volte)', 'abs(volte-1)', 'abs(soglia*volte-soglia-volte)', 'abs(soglia*volte-2*soglia)'],
    'soglia*volte',
    'risposta-soglia*volte',
    'In un condotto il moto diventa turbolento oltre un numero di Reynolds di \\({{soglia}}\\). Un flusso lo supera di \\({{volte}}\\) volte. Quanto vale il suo numero di Reynolds?',
    'Il numero di Reynolds vale \\({{soglia}}\\cdot{{volte}}={{risposta}}\\): ben oltre la soglia, quindi il moto è turbolento e la resistenza cresce con il quadrato della velocità.',
    format='\\({{valore}}\\)',
    distractors=[
        ('soglia+volte', 'Il superamento è un rapporto, quindi i due numeri si moltiplicano.'),
        ('soglia', 'Quella è la soglia del passaggio alla turbolenza.'),
        ('volte', 'Quello è il rapporto con la soglia.'),
        ('soglia*volte*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf14-continuita',
    'portata ed equazione di continuità',
    [k('continuità')],
    'media',
    100,
    [
        vs('a1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('v1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('a2', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(a1)',
        'abs(v1)',
        'abs(a2)',
        'abs(a1-a2)',
        'max(0,1-abs(a1*v1-round(a1*v1/a2)*a2))',
        'abs(a1*v1/a2-v1)',
        'abs(a1*v1/a2-a2*v1/a1)',
        'abs(a1*v1/a2-a1*v1)',
        'abs(a1*v1/a2-a1)',
    ],
    'a1*v1/a2',
    'risposta*a2-a1*v1',
    'Un condotto di sezione \\({{a1}}\\) centimetri quadrati porta un fluido a \\({{v1}}\\) metri al secondo e si restringe a \\({{a2}}\\) centimetri quadrati. Quanto vale la velocità nella parte stretta?',
    'La portata si conserva: \\({{a1}}\\cdot{{v1}}={{a2}}v\\), quindi \\(v={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('a2*v1/a1', 'Nella sezione stretta il fluido accelera.'),
        ('v1', 'La sezione cambia, quindi la velocità cambia.'),
        ('a1*v1', 'Quella è la portata, in centimetri quadrati per metro al secondo.'),
        ('v1*2', 'Il rapporto fra le sezioni decide il fattore.'),
    ],
)

m(
    'pf14-bernoulli',
    'equazione di Bernoulli',
    [k('Bernoulli')],
    'alta',
    140,
    [vs('dens', [800, 1000, 1200, 2000]), vs('v1', [2, 4, 6, 8, 10, 12]), vs('v2', [2, 4, 6, 8, 10, 12, 14, 16, 20])],
    [
        'abs(dens)',
        'abs(v1)',
        'abs(v2)',
        'max(0,v2-v1)',
        'max(0,1-abs(dens*(v2*v2-v1*v1)-round(dens*(v2*v2-v1*v1)/2)*2))',
        'abs(dens*(v2*v2-v1*v1)/2-dens*(v2-v1))',
        'abs(dens*(v2*v2-v1*v1)/2-dens*(v2*v2-v1*v1))',
        'abs(dens*(v2*v2-v1*v1)/2-dens*(v2*v2+v1*v1)/2)',
    ],
    'dens*(v2*v2-v1*v1)/2',
    'risposta*2-dens*(v2*v2-v1*v1)',
    'Un fluido di densità \\({{dens}}\\) chilogrammi al metro cubo passa da \\({{v1}}\\) a \\({{v2}}\\) metri al secondo lungo un condotto orizzontale. Di quanto cala la pressione?',
    'L’equazione di Bernoulli dà \\(\\Delta p=\\rho(v_2^2-v_1^2)/2={{risposta}}\\) pascal: dove il fluido accelera la pressione scende.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('dens*(v2-v1)', 'Nel termine di Bernoulli le velocità entrano al quadrato.'),
        ('dens*(v2*v2-v1*v1)', 'Il fattore un mezzo accompagna il termine cinetico.'),
        ('dens*(v2*v2+v1*v1)/2', 'Conta la differenza fra i quadrati delle velocità.'),
        ('dens*v2*v2/2', 'Anche la velocità iniziale entra nel bilancio.'),
    ],
)

m(
    'pf14-venturi',
    'effetto Venturi',
    [k('Venturi'), k('Bernoulli')],
    'alta',
    130,
    [vs('dens', [800, 1000, 1200, 2000]), vs('vel', [2, 4, 6, 8, 10, 12, 14, 16, 20]), vs('fat', [2, 3, 4])],
    [
        'abs(dens)',
        'abs(vel)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(dens*vel*vel*(fat*fat-1)-round(dens*vel*vel*(fat*fat-1)/2)*2))',
        'abs(dens*vel*vel*(fat*fat-1)/2-dens*vel*vel/2)',
        'abs(dens*vel*vel*(fat*fat-1)/2-dens*vel*vel*fat*fat/2)',
    ],
    'dens*vel*vel*(fat*fat-1)/2',
    'risposta*2-dens*vel*vel*(fat*fat-1)',
    'In una strozzatura la velocità di un fluido di densità \\({{dens}}\\) chilogrammi al metro cubo passa da \\({{vel}}\\) metri al secondo a \\({{fat}}\\) volte tanto. Di quanto cala la pressione rispetto al tratto largo?',
    'Il calo vale \\(\\rho(v^2{{fat}}^2-v^2)/2={{risposta}}\\) pascal: la strozzatura accelera il fluido e ne abbassa la pressione.',
    format='\\({{valore}}\\ \\mathrm{Pa}\\)',
    distractors=[
        ('dens*vel*vel*fat*fat/2', 'Conta la differenza fra i quadrati delle due velocità.'),
        ('dens*vel*vel/2', 'Quello è il termine cinetico del tratto largo.'),
        ('dens*vel*fat/2', 'Le velocità entrano al quadrato.'),
        ('dens*vel*vel*(fat-1)/2', 'Le velocità entrano al quadrato, quindi conta il quadrato del fattore.'),
    ],
)

m(
    'pf14-efflusso',
    'velocità di efflusso',
    [k('efflusso'), k('Bernoulli')],
    'alta',
    120,
    [
        vs('g', [2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 40, 45, 50]),
        vs('h', [1, 2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 36, 40, 45, 49, 50, 64, 72, 80, 98, 100]),
    ],
    [
        'abs(g)',
        'abs(h)',
        'max(0,1-abs(2*g*h-round(sqrt(2*g*h))*round(sqrt(2*g*h))))',
        'abs(sqrt(2*g*h)-1)',
        'abs(sqrt(2*g*h)-g)',
        'abs(sqrt(2*g*h)-h)',
        'abs(sqrt(2*g*h)-2*g*h)',
        'abs(sqrt(2*g*h)-g*h)',
    ],
    'sqrt(2*g*h)',
    'risposta*risposta-2*g*h',
    'Un serbatoio aperto ha un foro \\({{h}}\\) metri sotto il pelo libero, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. A quale velocità esce il liquido?',
    'Il teorema di Torricelli dà \\(v=\\sqrt{2gh}=\\sqrt{{{2*g*h}}}={{risposta}}\\) metri al secondo, come un corpo lasciato cadere da quella quota.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('2*g*h', 'Il prodotto va estratto sotto radice.'),
        ('g*h', 'Il prodotto va raddoppiato e poi estratto sotto radice.'),
        ('h', 'Quella è la profondità del foro, in metri.'),
        ('g', 'Quello è il campo gravitazionale, in newton al chilogrammo.'),
    ],
)

m(
    'pf14-limiti-fluido-ideale',
    'limiti del fluido ideale',
    [k('limiti del fluido')],
    'media',
    110,
    [vs('ideale', [20, 24, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250]), vs('perso', [10, 20, 25, 40, 50, 60, 75])],
    [
        'abs(ideale)',
        'abs(perso)',
        'abs(perso-100)',
        'max(0,1-abs(ideale*perso-round(ideale*perso/100)*100))',
        'abs(ideale*(100-perso)/100-ideale*perso/100)',
        'abs(ideale*(100-perso)/100-ideale)',
        'abs(ideale*(100-perso)/100-perso)',
    ],
    'ideale*(100-perso)/100',
    'risposta*100-ideale*(100-perso)',
    'Il modello del fluido ideale prevede una portata di \\({{ideale}}\\) litri al minuto, mentre viscosità e turbolenza ne tolgono il \\({{perso}}\\) per cento. Quanta portata resta?',
    'Resta il \\({{100-perso}}\\) per cento del valore ideale: \\({{ideale}}\\cdot{{100-perso}}/100={{risposta}}\\) litri al minuto.',
    format='\\({{valore}}\\ \\mathrm{L/min}\\)',
    distractors=[
        ('ideale*perso/100', 'Quella è la parte perduta.'),
        ('ideale', 'Il modello ideale sovrastima la portata.'),
        ('perso', 'Quella è la percentuale perduta.'),
        ('ideale*(100+perso)/100', 'Gli attriti riducono la portata.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-14')
