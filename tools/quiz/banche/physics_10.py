# Banca di physics-10 «Rotazioni e corpo rigido» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-10')
k = lambda *p: cerca(C, *p)

B = Banca('physics-10', 34, 'Fisica', 'base', 'Rotazioni e corpo rigido · modelli parametrici')
m = B.modello

m(
    'pf10-velocita-angolare',
    'velocità angolare',
    [k('posizione e velocità angolare')],
    'base',
    70,
    [vs('ang', [12, 18, 24, 30, 36, 40, 48, 60, 72, 90, 120, 144, 180, 240]), vs('t', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(ang)',
        'abs(t)',
        'abs(ang-t)',
        'max(0,1-abs(ang-round(ang/t)*t))',
        'abs(ang/t-ang)',
        'abs(ang/t-t)',
        'abs(ang/t-ang*t)',
        'abs(ang/t-1)',
    ],
    'ang/t',
    'risposta*t-ang',
    'Un disco ruota di \\({{ang}}\\) radianti in \\({{t}}\\) secondi, con velocità costante. Quanto vale la sua velocità angolare?',
    'La velocità angolare vale \\(\\omega=\\Delta\\theta/\\Delta t={{ang}}/{{t}}={{risposta}}\\) radianti al secondo.',
    format='\\({{valore}}\\ \\mathrm{rad/s}\\)',
    distractors=[
        ('ang*t', 'Angolo e tempo si dividono, perché il risultato misura radianti al secondo.'),
        ('ang', 'Quello è l’angolo percorso, in radianti.'),
        ('t', 'Quello è il tempo, in secondi.'),
        ('ang/t*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf10-accelerazione-angolare',
    'accelerazione angolare',
    [k('accelerazione angolare')],
    'base',
    80,
    [
        vs('wi', [2, 4, 6, 8, 10, 12, 15, 18, 20, 24, 30]),
        vs('wf', [2, 4, 6, 8, 10, 12, 15, 18, 20, 24, 30]),
        vs('t', [2, 3, 4, 5, 6]),
    ],
    [
        'abs(wi)',
        'abs(wf)',
        'abs(t)',
        'abs(wf-wi)',
        'max(0,1-abs(wf-wi-round((wf-wi)/t)*t))',
        'abs((wf-wi)/t-wf-wi)',
        'abs((wf-wi)/t-wf+wi)',
        'abs((wf-wi)/t-t)',
        'abs((wf-wi)/t-(wf+wi)/t)',
    ],
    '(wf-wi)/t',
    'risposta*t-wf+wi',
    'Una ruota passa da \\({{wi}}\\) a \\({{wf}}\\) radianti al secondo in \\({{t}}\\) secondi. Quanto vale la sua accelerazione angolare?',
    'L’accelerazione angolare vale \\(({{wf}}-{{wi}})/{{t}}={{risposta}}\\) radianti al secondo quadrato.',
    format='\\({{valore}}\\ \\mathrm{rad/s^2}\\)',
    distractors=[
        ('(wf+wi)/t', 'La variazione è una differenza fra stato finale e iniziale.'),
        ('wf-wi', 'Quella è la variazione, ancora da dividere per il tempo.'),
        ('wf/t', 'Anche la velocità angolare iniziale entra nel conto.'),
        ('t', 'Quello è il tempo, in secondi.'),
    ],
)

m(
    'pf10-angolari-lineari',
    'grandezze angolari e lineari',
    [k('angolari e lineari')],
    'base',
    70,
    [vs('w', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('rag', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(w)', 'abs(rag)', 'abs(w-rag)', 'abs(w*rag-w-rag)', 'abs(rag-2)', 'abs(w*rag-2*w)', 'abs(w+rag-2*w*rag)'],
    'w*rag',
    'risposta-w*rag',
    'Un punto sta a \\({{rag}}\\) metri dall’asse di un disco che ruota a \\({{w}}\\) radianti al secondo. Quanto vale la sua velocità lineare?',
    'La velocità lineare vale \\(v=\\omega r={{w}}\\cdot{{rag}}={{risposta}}\\) metri al secondo: cresce con la distanza dall’asse.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('w+rag', 'Velocità angolare e raggio si moltiplicano.'),
        ('w', 'Quella è la velocità angolare, in radianti al secondo.'),
        ('rag', 'Quello è il raggio, in metri.'),
        ('w*rag*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf10-corpo-rigido',
    'corpo rigido',
    [k('corpo rigido'), k('angolari e lineari')],
    'media',
    90,
    [
        vs('w', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('r1', [2, 3, 4, 5, 6, 8, 10]),
        vs('r2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    ['abs(w)', 'abs(r1)', 'abs(r2)', 'abs(r1-r2)', 'abs(w*r2-w*r1)', 'abs(w*r2-r2)', 'abs(w*r2-w-r2)'],
    'w*r2',
    'risposta-w*r2',
    'Su un corpo rigido in rotazione un punto a \\({{r1}}\\) metri dall’asse viaggia a \\({{w*r1}}\\) metri al secondo. Quanto vale la velocità di un punto a \\({{r2}}\\) metri dall’asse?',
    'Tutti i punti condividono la velocità angolare \\({{w*r1}}/{{r1}}={{w}}\\) radianti al secondo, quindi il secondo punto viaggia a \\({{w}}\\cdot{{r2}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('w*r1', 'Quella è la velocità del primo punto.'),
        ('w', 'Quella è la velocità angolare, condivisa da tutto il corpo.'),
        ('r2', 'Quello è il raggio, in metri.'),
        ('w*r1*r2', 'La velocità angolare si ricava dal primo punto e moltiplica il nuovo raggio.'),
    ],
)

m(
    'pf10-momento-inerzia',
    'momento d’inerzia',
    [C[5], k('corpo rigido')],
    'base',
    80,
    [vs('mas', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('rag', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(mas)', 'abs(rag)', 'abs(rag-1)', 'abs(mas*rag*rag-mas*rag)', 'abs(mas*rag*rag-mas)', 'abs(mas-rag)'],
    'mas*rag*rag',
    'risposta-mas*rag*rag',
    'Una massa di \\({{mas}}\\) chilogrammi gira all’estremità di un’asta leggera lunga \\({{rag}}\\) metri. Quanto vale il momento d’inerzia rispetto all’asse?',
    'Per una massa puntiforme \\(I=mr^2={{mas}}\\cdot{{rag}}^2={{risposta}}\\) chilogrammi per metro quadrato.',
    format='\\({{valore}}\\ \\mathrm{kg\\,m^2}\\)',
    distractors=[
        ('mas*rag', 'Il raggio entra al quadrato.'),
        ('mas*rag*rag/2', 'Il fattore un mezzo vale per un disco pieno.'),
        ('mas', 'Quella è la massa, in chilogrammi.'),
        ('rag*rag', 'Anche la massa entra nel conto.'),
    ],
)

m(
    'pf10-inerzia-notevoli',
    'momenti d’inerzia notevoli',
    [k('notevoli')],
    'media',
    90,
    [vs('mas', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('rag', [2, 3, 4, 5, 6, 8, 10])],
    [
        'abs(mas)',
        'abs(rag)',
        'abs(rag-1)',
        'max(0,1-abs(mas*rag*rag-round(mas*rag*rag/2)*2))',
        'abs(mas*rag*rag/2-mas*rag*rag)',
        'abs(mas*rag*rag/2-mas*rag)',
        'abs(mas*rag*rag/2-mas)',
    ],
    'mas*rag*rag/2',
    'risposta*2-mas*rag*rag',
    'Un disco pieno omogeneo di \\({{mas}}\\) chilogrammi ha raggio \\({{rag}}\\) metri. Quanto vale il suo momento d’inerzia rispetto all’asse centrale?',
    'Per il disco pieno \\(I=mr^2/2={{mas}}\\cdot{{rag}}^2/2={{risposta}}\\) chilogrammi per metro quadrato, la metà di un anello di pari massa e raggio.',
    format='\\({{valore}}\\ \\mathrm{kg\\,m^2}\\)',
    distractors=[
        ('mas*rag*rag', 'Quel valore vale per un anello, con tutta la massa sul bordo.'),
        ('mas*rag/2', 'Il raggio entra al quadrato.'),
        ('mas*rag*rag/4', 'Il coefficiente del disco pieno vale un mezzo.'),
        ('mas*rag', 'Il raggio entra al quadrato.'),
    ],
)

m(
    'pf10-assi-paralleli',
    'teorema degli assi paralleli',
    [k('assi paralleli'), C[5]],
    'alta',
    110,
    [
        vs('icm', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]),
        vs('mas', [2, 3, 4, 5, 6, 8, 10]),
        vs('d', [1, 2, 3, 4, 5, 6]),
    ],
    ['abs(icm)', 'abs(mas)', 'abs(d)', 'abs(d-1)', 'abs(icm-mas*d*d)', 'abs(icm+mas*d*d-2*icm)', 'abs(mas*d*d-mas*d)'],
    'icm+mas*d*d',
    'risposta-icm-mas*d*d',
    'Un corpo di \\({{mas}}\\) chilogrammi ha momento d’inerzia \\({{icm}}\\) chilogrammi per metro quadrato rispetto a un asse per il centro di massa. Quanto vale rispetto a un asse parallelo a \\({{d}}\\) metri di distanza?',
    'Il teorema degli assi paralleli aggiunge \\(md^2={{mas}}\\cdot{{d}}^2={{mas*d*d}}\\), quindi \\(I={{icm}}+{{mas*d*d}}={{risposta}}\\) chilogrammi per metro quadrato.',
    format='\\({{valore}}\\ \\mathrm{kg\\,m^2}\\)',
    distractors=[
        ('icm-mas*d*d', 'Spostare l’asse aumenta sempre il momento d’inerzia.'),
        ('icm', 'Il teorema aggiunge un termine quando l’asse si sposta.'),
        ('mas*d*d', 'Anche il momento rispetto al centro di massa resta nel conto.'),
        ('icm+mas*d', 'La distanza entra al quadrato.'),
    ],
)

m(
    'pf10-momento-forza',
    'momento di una forza',
    [C[8], k('accelerazione angolare')],
    'media',
    100,
    [vs('mom', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 144, 180, 240]), vs('inerzia', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(mom)',
        'abs(inerzia)',
        'abs(mom-inerzia)',
        'max(0,1-abs(mom-round(mom/inerzia)*inerzia))',
        'abs(mom/inerzia-mom)',
        'abs(mom/inerzia-inerzia)',
        'abs(mom/inerzia-mom*inerzia)',
        'abs(mom/inerzia-1)',
    ],
    'mom/inerzia',
    'risposta*inerzia-mom',
    'Un momento di \\({{mom}}\\) newton per metro agisce su un corpo con momento d’inerzia \\({{inerzia}}\\) chilogrammi per metro quadrato. Quanto vale l’accelerazione angolare?',
    'La seconda legge per le rotazioni dà \\(\\alpha=M/I={{mom}}/{{inerzia}}={{risposta}}\\) radianti al secondo quadrato.',
    format='\\({{valore}}\\ \\mathrm{rad/s^2}\\)',
    distractors=[
        ('mom*inerzia', 'Momento e inerzia si dividono, come forza e massa nella traslazione.'),
        ('mom', 'Quello è il momento, in newton per metro.'),
        ('inerzia', 'Quello è il momento d’inerzia.'),
        ('mom/inerzia*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf10-energia-rotazione',
    'energia cinetica di rotazione',
    [k('energia cinetica di rotazione')],
    'media',
    90,
    [vs('inerzia', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('w', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(inerzia)',
        'abs(w)',
        'abs(w-1)',
        'max(0,1-abs(inerzia*w*w-round(inerzia*w*w/2)*2))',
        'abs(inerzia*w*w/2-inerzia*w)',
        'abs(inerzia*w*w/2-inerzia*w*w)',
        'abs(inerzia*w*w/2-inerzia)',
    ],
    'inerzia*w*w/2',
    'risposta*2-inerzia*w*w',
    'Un volano con momento d’inerzia \\({{inerzia}}\\) chilogrammi per metro quadrato gira a \\({{w}}\\) radianti al secondo. Quanta energia cinetica di rotazione possiede?',
    'L’energia di rotazione vale \\(I\\omega^2/2={{inerzia}}\\cdot{{w}}^2/2={{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('inerzia*w*w', 'Il fattore un mezzo accompagna l’energia cinetica.'),
        ('inerzia*w', 'Quello è il momento angolare.'),
        ('inerzia*w/2', 'La velocità angolare entra al quadrato.'),
        ('w*w/2', 'Anche il momento d’inerzia entra nel conto.'),
    ],
)

m(
    'pf10-momento-angolare',
    'momento angolare',
    [k('momento angolare')],
    'base',
    80,
    [vs('inerzia', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('w', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(inerzia)',
        'abs(w)',
        'abs(inerzia-w)',
        'abs(inerzia*w-inerzia-w)',
        'abs(w-2)',
        'abs(inerzia*w-2*inerzia)',
        'abs(inerzia*w*w/2-inerzia-w)',
        'abs(inerzia*w*w-2*inerzia*w)',
    ],
    'inerzia*w',
    'risposta-inerzia*w',
    'Un corpo con momento d’inerzia \\({{inerzia}}\\) chilogrammi per metro quadrato gira a \\({{w}}\\) radianti al secondo. Quanto vale il suo momento angolare?',
    'Il momento angolare vale \\(L=I\\omega={{inerzia}}\\cdot{{w}}={{risposta}}\\) chilogrammi per metro quadrato al secondo.',
    format='\\({{valore}}\\ \\mathrm{kg\\,m^2/s}\\)',
    distractors=[
        ('inerzia+w', 'Inerzia e velocità angolare si moltiplicano.'),
        ('inerzia*w*w/2', 'Quella è l’energia cinetica di rotazione.'),
        ('inerzia', 'Quello è il momento d’inerzia.'),
        ('w', 'Quella è la velocità angolare, in radianti al secondo.'),
    ],
)

m(
    'pf10-conservazione-momento-angolare',
    'conservazione del momento angolare',
    [k('conservazione del momento angolare'), k('momento angolare')],
    'alta',
    120,
    [
        vs('i1', [4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 48, 60]),
        vs('i2', [1, 2, 3, 4, 5, 6, 8, 10, 12]),
        vs('w1', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    [
        'abs(i1)',
        'abs(i2)',
        'abs(w1)',
        'max(0,i1-i2)',
        'max(0,1-abs(i1*w1-round(i1*w1/i2)*i2))',
        'abs(i1*w1/i2-w1)',
        'abs(i1*w1/i2-i1*w1)',
        'abs(i1*w1/i2-i2*w1/i1)',
        'abs(i1*w1/i2-i1)',
    ],
    'i1*w1/i2',
    'risposta*i2-i1*w1',
    'Una pattinatrice gira a \\({{w1}}\\) radianti al secondo con momento d’inerzia \\({{i1}}\\) chilogrammi per metro quadrato, poi raccoglie le braccia e scende a \\({{i2}}\\). A quale velocità angolare gira allora?',
    'Senza momenti esterni il momento angolare resta: \\({{i1}}\\cdot{{w1}}={{i2}}\\omega\\), quindi \\(\\omega={{risposta}}\\) radianti al secondo.',
    format='\\({{valore}}\\ \\mathrm{rad/s}\\)',
    distractors=[
        ('w1', 'Un momento d’inerzia minore chiede una rotazione più rapida.'),
        ('i2*w1/i1', 'Il rapporto fra i momenti d’inerzia va preso al contrario.'),
        ('i1*w1', 'Quello è il momento angolare, ancora da dividere per il nuovo momento d’inerzia.'),
        ('i1*w1/i2*2', 'La conservazione si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf10-rotolamento',
    'rotolamento senza strisciamento',
    [k('rotolamento senza strisciamento')],
    'media',
    90,
    [
        vs('rag', [1, 2, 3, 4, 5, 6, 8, 10]),
        vs('giri', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]),
        vs('w', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    ['abs(rag)', 'abs(giri)', 'abs(w)', 'abs(rag-w)', 'abs(w*rag-giri)', 'abs(w*rag-w-rag)', 'abs(rag-1)'],
    'w*rag',
    'risposta-w*rag',
    'Una ruota di raggio \\({{rag}}\\) metri rotola senza strisciare girando a \\({{w}}\\) radianti al secondo. A quale velocità avanza il suo centro?',
    'Nel rotolamento puro il centro avanza a \\(v=\\omega R={{w}}\\cdot{{rag}}={{risposta}}\\) metri al secondo, mentre il punto a contatto resta fermo per un istante.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('w/rag', 'Velocità angolare e raggio si moltiplicano.'),
        ('w*rag*2', 'Quella è la velocità del punto più alto della ruota.'),
        ('w', 'Quella è la velocità angolare, in radianti al secondo.'),
        ('rag', 'Quello è il raggio, in metri.'),
    ],
)

m(
    'pf10-energia-rotolamento',
    'energia nel rotolamento',
    [k('energia nel rotolamento'), k('energia cinetica di rotazione')],
    'alta',
    130,
    [vs('mas', [4, 8, 12, 16, 20, 24, 32, 40, 48, 60, 80, 100]), vs('vel', [2, 4, 6, 8, 10, 12, 14, 16, 20])],
    [
        'abs(mas)',
        'abs(vel)',
        'abs(vel-1)',
        'max(0,1-abs(3*mas*vel*vel-round(3*mas*vel*vel/4)*4))',
        'abs(3*mas*vel*vel/4-mas*vel*vel/2)',
        'abs(3*mas*vel*vel/4-mas*vel*vel)',
        'abs(3*mas*vel*vel/4-mas*vel*vel/4)',
        'abs(3*mas*vel*vel/4-mas*vel)',
    ],
    '3*mas*vel*vel/4',
    'risposta*4-3*mas*vel*vel',
    'Un disco pieno di \\({{mas}}\\) chilogrammi rotola senza strisciare a \\({{vel}}\\) metri al secondo. Quanta energia cinetica possiede in tutto?',
    'Alla traslazione \\(mv^2/2={{mas*vel*vel/2}}\\) joule si aggiunge la rotazione \\(mv^2/4={{mas*vel*vel/4}}\\), quindi in tutto \\({{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('mas*vel*vel/2', 'Quella è la sola parte di traslazione.'),
        ('mas*vel*vel/4', 'Quella è la sola parte di rotazione.'),
        ('mas*vel*vel', 'Per un disco pieno la rotazione aggiunge la metà della traslazione.'),
        ('mas*vel', 'Quella è la quantità di moto, in chilogrammi per metro al secondo.'),
    ],
)

m(
    'pf10-volano',
    'volani e accumulo di energia',
    [k('volani'), k('energia cinetica di rotazione')],
    'alta',
    120,
    [
        vs('inerzia', [2, 4, 6, 8, 10, 20, 40, 50]),
        vs('w', [10, 12, 20, 30, 40, 50, 60, 100]),
        vs('pot', [100, 200, 250, 400, 500, 1000, 1250, 2000, 2500]),
    ],
    [
        'abs(inerzia)',
        'abs(w)',
        'abs(pot)',
        'max(0,1-abs(inerzia*w*w-round(inerzia*w*w/2)*2))',
        'max(0,1-abs(inerzia*w*w-round(inerzia*w*w/(2*pot))*2*pot))',
        'abs(inerzia*w*w/(2*pot)-inerzia*w*w/2)',
        'abs(inerzia*w*w/(2*pot)-pot)',
        'abs(inerzia*w*w/(2*pot)-w)',
        'abs(inerzia*w*w/(2*pot)-inerzia)',
    ],
    'inerzia*w*w/(2*pot)',
    'risposta*2*pot-inerzia*w*w',
    'Un volano con momento d’inerzia \\({{inerzia}}\\) chilogrammi per metro quadrato gira a \\({{w}}\\) radianti al secondo e alimenta una macchina da \\({{pot}}\\) watt. Per quanti secondi la sostiene, cedendo tutta l’energia accumulata?',
    'Il volano accumula \\(I\\omega^2/2={{inerzia*w*w/2}}\\) joule, che a \\({{pot}}\\) watt durano \\({{risposta}}\\) secondi.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('inerzia*w*w/2', 'Quella è l’energia accumulata, in joule.'),
        ('pot', 'Quella è la potenza, in watt.'),
        ('inerzia*w*w/pot', 'Il fattore un mezzo accompagna l’energia di rotazione.'),
        ('inerzia*w/pot', 'La velocità angolare entra al quadrato.'),
    ],
)

m(
    'pf10-precessione',
    'giroscopi e precessione',
    [k('giroscopi'), k('momento angolare')],
    'alta',
    140,
    [
        vs('mom', [10, 12, 20, 24, 30, 40, 48, 60, 80, 120]),
        vs('inerzia', [2, 3, 4, 5, 6, 10]),
        vs('w', [2, 4, 5, 10, 20]),
    ],
    [
        'abs(mom)',
        'abs(inerzia)',
        'abs(w)',
        'max(0,1-abs(mom*100-round(mom*100/(inerzia*w))*inerzia*w))',
        'max(0,1-abs(mom*100-round(mom*100/inerzia)*inerzia))',
        'max(0,1-abs(inerzia*w*100-round(inerzia*w*100/mom)*mom))',
        'abs(mom/(inerzia*w)-mom)',
        'abs(mom/(inerzia*w)-inerzia*w)',
        'abs(mom/(inerzia*w)-w)',
        'abs(mom/(inerzia*w)-mom/inerzia)',
    ],
    'mom/(inerzia*w)',
    'risposta*inerzia*w-mom',
    'Un giroscopio con momento d’inerzia \\({{inerzia}}\\) chilogrammi per metro quadrato gira a \\({{w}}\\) radianti al secondo mentre un momento esterno di \\({{mom}}\\) newton per metro agisce sull’asse. Quanto vale la velocità di precessione?',
    'La precessione vale \\(\\Omega=M/(I\\omega)={{mom}}/({{inerzia}}\\cdot{{w}})={{risposta}}\\) radianti al secondo: più il giroscopio gira veloce, più lenta è la precessione.',
    format='\\({{valore}}\\ \\mathrm{rad/s}\\)',
    distractors=[
        ('mom/inerzia', 'Anche la velocità angolare del giroscopio entra al denominatore.'),
        ('mom*inerzia*w', 'Il momento angolare sta al denominatore.'),
        ('inerzia*w/mom', 'Il rapporto chiesto ha il momento esterno al numeratore.'),
        ('mom', 'Quello è il momento esterno, in newton per metro.'),
    ],
)

m(
    'pf10-rotazione-pianeta',
    'rotazione del pianeta',
    [k('rotazione del pianeta'), k('posizione e velocità angolare')],
    'media',
    100,
    [
        vs('ore', [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]),
        vs('lat', [0, 10, 20, 30, 40, 50]),
    ],
    [
        'abs(ore)',
        'abs(lat-100)',
        'max(0,1-abs(360-round(360/ore)*ore))',
        'abs(360/ore-ore)',
        'abs(360/ore-360)',
        'abs(360/ore-180/ore)',
        'abs(360/ore-24)',
    ],
    '360/ore',
    'risposta*ore-360',
    'Un pianeta compie un giro completo su sé stesso in \\({{ore}}\\) ore. Di quanti gradi ruota in un’ora?',
    'Il giro vale 360 gradi, quindi in un’ora il pianeta ruota di \\(360/{{ore}}={{risposta}}\\) gradi.',
    format='\\({{valore}}^\\circ\\)',
    distractors=[
        ('180/ore', 'Il giro completo vale trecentosessanta gradi.'),
        ('ore', 'Quella è la durata del giorno, in ore.'),
        ('360', 'Quello è il giro completo, percorso in tutto il giorno.'),
        ('24', 'La durata del giorno cambia da un pianeta all’altro.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-10')
