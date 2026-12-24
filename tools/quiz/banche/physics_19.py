# Banca di physics-19 «Calore e trasporto dell'energia» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-19')
k = lambda *p: cerca(C, *p)

B = Banca('physics-19', 43, 'Fisica', 'base', 'Calore e trasporto dell’energia · modelli parametrici')
m = B.modello

m(
    'pf19-calore-temperatura',
    'calore e temperatura',
    [k('calore e temperatura'), k('calore specifico')],
    'base',
    80,
    [
        vs('cap', [20, 24, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250]),
        vs('dt', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]),
    ],
    ['abs(cap)', 'abs(dt)', 'abs(cap-dt)', 'abs(cap*dt-cap-dt)', 'abs(dt-2)', 'abs(cap*dt-2*cap)'],
    'cap*dt',
    'risposta-cap*dt',
    'Un corpo con capacità termica \\({{cap}}\\) joule al kelvin si scalda di \\({{dt}}\\) kelvin. Quanto calore ha assorbito?',
    'Il calore vale \\(Q=C\\Delta T={{cap}}\\cdot{{dt}}={{risposta}}\\) joule: la temperatura misura lo stato, il calore l’energia scambiata.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('cap/dt', 'Capacità termica e salto di temperatura si moltiplicano.'),
        ('cap', 'Quella è la capacità termica, in joule al kelvin.'),
        ('dt', 'Quello è il salto di temperatura, in kelvin.'),
        ('cap*dt/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf19-calore-specifico',
    'calore specifico',
    [k('calore specifico')],
    'media',
    100,
    [
        vs('mas', [100, 200, 250, 400, 500, 800, 1000, 1200, 1500, 2000]),
        vs('cs', [1, 2, 4, 5, 8, 10, 20, 25, 42]),
        vs('dt', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(mas)',
        'abs(cs)',
        'abs(dt)',
        'max(0,1-abs(mas*cs*dt-round(mas*cs*dt/10)*10))',
        'abs(mas*cs*dt/10-mas*cs/10)',
        'abs(mas*cs*dt/10-mas*dt/10)',
        'abs(mas*cs*dt/10-mas)',
    ],
    'mas*cs*dt/10',
    'risposta*10-mas*cs*dt',
    'Un campione di \\({{mas}}\\) grammi con calore specifico \\({{cs/10|1}}\\) joule al grammo per kelvin si scalda di \\({{dt}}\\) kelvin. Quanto calore ha assorbito?',
    'Il calore vale \\(Q=mc\\Delta T={{mas}}\\cdot{{cs/10|1}}\\cdot{{dt}}={{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('mas*cs/10', 'Anche il salto di temperatura entra nel conto.'),
        ('mas*dt/10', 'Anche il calore specifico entra nel conto.'),
        ('mas', 'Quella è la massa, in grammi.'),
        ('mas*cs*dt', 'Il calore specifico si legge in decimi di joule al grammo per kelvin.'),
    ],
)

m(
    'pf19-capacita-molari',
    'capacità molari',
    [k('capacità molari')],
    'alta',
    120,
    [vs('cv', [12, 15, 20, 21, 25, 29, 30]), vs('r', [8]), vs('moli', [1, 2, 3, 4, 5, 6, 8, 10])],
    ['abs(cv)', 'abs(r)', 'abs(moli)', 'abs(cv-r)', 'abs(cv+r-cv)', 'abs(moli-1)'],
    'cv+r',
    'risposta-cv-r',
    'Un gas ideale ha capacità molare a volume costante di \\({{cv}}\\) joule per mole e kelvin, con la costante dei gas arrotondata a \\({{r}}\\). Quanto vale la capacità molare a pressione costante?',
    'La relazione di Mayer aggiunge la costante dei gas: \\({{cv}}+{{r}}={{risposta}}\\) joule per mole e kelvin, perché a pressione costante il gas compie anche lavoro.',
    format='\\({{valore}}\\ \\mathrm{J/(mol\\,K)}\\)',
    distractors=[
        ('cv-r', 'A pressione costante serve più calore, perché il gas si espande.'),
        ('cv', 'A pressione costante il gas compie anche lavoro.'),
        ('cv*r', 'La relazione di Mayer somma la costante dei gas.'),
        ('cv*moli', 'La capacità molare riguarda una mole.'),
    ],
)

m(
    'pf19-calorimetria',
    'calorimetria e bilancio energetico',
    [k('calorimetria')],
    'alta',
    130,
    [
        vs('m1', [100, 200, 250, 400, 500]),
        vs('m2', [100, 200, 250, 400, 500]),
        vs('t1', [10, 20, 30, 40, 50]),
        vs('t2', [50, 60, 70, 80, 90, 100]),
    ],
    [
        'abs(m1)',
        'abs(m2)',
        'abs(t1)',
        'abs(t2)',
        'max(0,t2-t1)',
        'max(0,1-abs(m1*t1+m2*t2-round((m1*t1+m2*t2)/(m1+m2))*(m1+m2)))',
        'abs((m1*t1+m2*t2)/(m1+m2)-(t1+t2)/2)',
        'abs((m1*t1+m2*t2)/(m1+m2)-t1)',
        'abs((m1*t1+m2*t2)/(m1+m2)-t2)',
    ],
    '(m1*t1+m2*t2)/(m1+m2)',
    'risposta*(m1+m2)-m1*t1-m2*t2',
    'In un calorimetro si mescolano \\({{m1}}\\) grammi d’acqua a \\({{t1}}\\) gradi e \\({{m2}}\\) grammi a \\({{t2}}\\) gradi. A quale temperatura arriva la miscela?',
    'Il bilancio energetico dà la media pesata dalle masse: \\(({{m1}}\\cdot{{t1}}+{{m2}}\\cdot{{t2}})/({{m1}}+{{m2}})={{risposta}}\\) gradi.',
    format='\\({{valore}}\\ \\mathrm{^\\circ C}\\)',
    distractors=[
        ('(t1+t2)/2', 'La media semplice vale soltanto per masse uguali.'),
        ('t1', 'Anche l’acqua calda entra nel bilancio.'),
        ('t2', 'Anche l’acqua fredda entra nel bilancio.'),
        ('t1+t2', 'Le temperature non si sommano.'),
    ],
)

m(
    'pf19-calore-latente',
    'calore latente',
    [k('calore latente')],
    'media',
    100,
    [vs('mas', [10, 20, 25, 40, 50, 100, 200, 250, 400, 500, 1000]), vs('lat', [23, 33, 80, 100, 200, 226, 334, 540])],
    ['abs(mas)', 'abs(lat)', 'abs(mas-lat)', 'abs(mas*lat-mas-lat)', 'abs(mas-10)', 'abs(mas*lat-2*mas)'],
    'mas*lat',
    'risposta-mas*lat',
    'Quanto calore serve per far cambiare stato a \\({{mas}}\\) grammi di una sostanza con calore latente \\({{lat}}\\) joule al grammo, a temperatura costante?',
    'Il calore latente vale \\(Q=mL={{mas}}\\cdot{{lat}}={{risposta}}\\) joule, assorbiti senza che la temperatura cambi.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('mas+lat', 'Massa e calore latente si moltiplicano.'),
        ('lat', 'Quello è il calore latente di un solo grammo.'),
        ('mas', 'Quella è la massa, in grammi.'),
        ('mas*lat/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf19-curva-riscaldamento',
    'curve di riscaldamento',
    [k('curve di riscaldamento'), k('calore latente')],
    'alta',
    130,
    [
        vs('mas', [10, 20, 50, 100, 200, 500]),
        vs('cs', [2, 4, 10, 20, 42]),
        vs('dt', [10, 20, 25, 40, 50, 80, 100]),
        vs('lat', [23, 33, 80, 100, 200, 334]),
    ],
    [
        'abs(mas)',
        'abs(cs)',
        'abs(dt)',
        'abs(lat)',
        'max(0,1-abs(mas*cs*dt-round(mas*cs*dt/10)*10))',
        'abs(mas*cs*dt/10-mas*lat)',
        'abs(mas*cs*dt/10+mas*lat-mas*lat)',
        'abs(mas*cs*dt/10+mas*lat-mas*cs*dt/10)',
    ],
    'mas*cs*dt/10+mas*lat',
    'risposta*10-mas*cs*dt-10*mas*lat',
    'Su una curva di riscaldamento \\({{mas}}\\) grammi di sostanza salgono di \\({{dt}}\\) kelvin con calore specifico \\({{cs/10|1}}\\) joule al grammo per kelvin, poi cambiano stato con calore latente \\({{lat}}\\) joule al grammo. Quanto calore serve in tutto?',
    'Il tratto in salita chiede \\({{mas*cs*dt/10}}\\) joule e il tratto piatto \\({{mas*lat}}\\), quindi in tutto \\({{risposta}}\\) joule.',
    format='\\({{valore}}\\ \\mathrm{J}\\)',
    distractors=[
        ('mas*cs*dt/10', 'Manca il tratto piatto del cambiamento di stato.'),
        ('mas*lat', 'Manca il tratto in salita, dove la temperatura cresce.'),
        ('mas*cs*dt/10-mas*lat', 'I due tratti si sommano.'),
        ('mas*lat*2', 'Il cambiamento di stato entra una volta sola.'),
    ],
)

m(
    'pf19-inerzia-termica',
    'inerzia termica',
    [k('inerzia termica')],
    'media',
    110,
    [
        vs('cap', [100, 200, 250, 400, 500, 800, 1000, 1250, 2000]),
        vs('pot', [20, 25, 40, 50, 80, 100, 125, 200, 250]),
        vs('dt', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(cap)',
        'abs(pot)',
        'abs(dt)',
        'max(0,1-abs(cap*dt-round(cap*dt/pot)*pot))',
        'abs(cap*dt/pot-cap*dt)',
        'abs(cap*dt/pot-dt)',
        'abs(cap*dt/pot-cap/pot)',
        'abs(cap*dt/pot-pot)',
    ],
    'cap*dt/pot',
    'risposta*pot-cap*dt',
    'Un corpo con capacità termica \\({{cap}}\\) joule al kelvin riceve \\({{pot}}\\) watt. Quanti secondi servono per alzarne la temperatura di \\({{dt}}\\) kelvin?',
    'Il calore necessario vale \\({{cap*dt}}\\) joule, che a \\({{pot}}\\) watt arrivano in \\({{risposta}}\\) secondi: ecco l’inerzia termica di un corpo capace.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('cap*dt', 'Quello è il calore, in joule, ancora da dividere per la potenza.'),
        ('cap/pot', 'Anche il salto di temperatura entra nel conto.'),
        ('dt', 'Quello è il salto di temperatura, in kelvin.'),
        ('pot', 'Quella è la potenza, in watt.'),
    ],
)

m(
    'pf19-microstati',
    'microstati e molteplicità',
    [k('microstati')],
    'alta',
    130,
    [vs('part', [2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), vs('stati', [2, 3, 4, 5])],
    [
        'abs(part)',
        'abs(stati)',
        'abs(part-stati)',
        'abs(pow(stati,part)-stati*part)',
        'abs(pow(stati,part)-stati)',
        'abs(part-1)',
    ],
    'pow(stati,part)',
    'risposta-pow(stati,part)',
    'Ogni particella di un sistema può stare in \\({{stati}}\\) stati, e le particelle sono \\({{part}}\\). Quanti microstati ha il sistema?',
    'I microstati sono \\({{stati}}^{{part}}={{risposta}}\\): la molteplicità cresce in modo esplosivo con il numero delle particelle.',
    format='\\({{valore}}\\)',
    distractors=[
        ('stati*part', 'Le scelte di ciascuna particella si moltiplicano fra loro.'),
        ('pow(part,stati)', 'La base è il numero degli stati e l’esponente quello delle particelle.'),
        ('stati', 'Quello è il numero degli stati di una sola particella.'),
        ('part', 'Quello è il numero delle particelle.'),
    ],
)

m(
    'pf19-boltzmann',
    'fattore di Boltzmann',
    [k('fattore di Boltzmann'), k('microstati')],
    'alta',
    140,
    [
        vs('rap', [2, 3, 4, 5, 8, 10, 20, 25, 50, 100]),
        vs('n0', [1000, 2000, 2500, 4000, 5000, 10000, 20000, 25000, 50000, 100000]),
    ],
    [
        'abs(rap)',
        'abs(n0)',
        'abs(rap-1)',
        'max(0,1-abs(n0-round(n0/rap)*rap))',
        'abs(n0/rap-n0)',
        'abs(n0/rap-rap)',
        'abs(n0/rap-n0*rap)',
        'abs(n0/rap-1)',
    ],
    'n0/rap',
    'risposta*rap-n0',
    'A una certa temperatura il fattore di Boltzmann rende uno stato eccitato \\({{rap}}\\) volte meno popolato di quello fondamentale, che conta \\({{n0}}\\) particelle. Quante ne stanno nello stato eccitato?',
    'La popolazione scende del fattore di Boltzmann: \\({{n0}}/{{rap}}={{risposta}}\\) particelle.',
    format='\\({{valore}}\\) particelle',
    distractors=[
        ('n0*rap', 'Lo stato eccitato è meno popolato di quello fondamentale.'),
        ('n0', 'Il fattore di Boltzmann riduce la popolazione dello stato eccitato.'),
        ('rap', 'Quello è il rapporto fra le popolazioni.'),
        ('n0/rap*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf19-dulong-petit',
    'legge di Dulong-Petit',
    [k('Dulong')],
    'media',
    110,
    [vs('moli', [1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), vs('cmol', [25]), vs('molare', [27, 56, 63, 65, 108, 197, 207])],
    [
        'abs(moli)',
        'abs(cmol)',
        'abs(molare)',
        'abs(moli-1)',
        'abs(moli*cmol-cmol)',
        'abs(moli*cmol-moli)',
        'abs(moli*cmol-molare)',
    ],
    'moli*cmol',
    'risposta-moli*cmol',
    'Un metallo di massa molare \\({{molare}}\\) grammi alla mole segue la legge di Dulong-Petit, con capacità molare \\({{cmol}}\\) joule per mole e kelvin. Quanto vale la capacità termica di \\({{moli}}\\) moli?',
    'La capacità termica vale \\({{moli}}\\cdot{{cmol}}={{risposta}}\\) joule al kelvin: la legge vale alle temperature alte, dove ogni modo vibrazionale è attivo.',
    format='\\({{valore}}\\ \\mathrm{J/K}\\)',
    distractors=[
        ('cmol', 'Quella è la capacità di una sola mole.'),
        ('moli', 'Quello è il numero delle moli.'),
        ('moli*cmol*2', 'Il prodotto vale senza fattori.'),
        ('molare', 'Quella è la massa molare, in grammi alla mole.'),
    ],
)

m(
    'pf19-einstein',
    'modello di Einstein',
    [k('Einstein'), k('Dulong')],
    'alta',
    140,
    [vs('alta', [20, 24, 25, 30, 40, 50]), vs('frazione', [10, 20, 25, 40, 50, 60, 75, 80])],
    [
        'abs(alta)',
        'abs(frazione)',
        'abs(frazione-100)',
        'max(0,1-abs(alta*frazione-round(alta*frazione/100)*100))',
        'abs(alta*frazione/100-alta)',
        'abs(alta*frazione/100-frazione)',
        'abs(alta*frazione/100-alta*(100-frazione)/100)',
    ],
    'alta*frazione/100',
    'risposta*100-alta*frazione',
    'Il modello di Einstein fa scendere la capacità molare sotto il valore di Dulong-Petit, che vale \\({{alta}}\\) joule per mole e kelvin, fino al \\({{frazione}}\\) per cento alle basse temperature. Quanto vale allora la capacità molare?',
    'Resta il \\({{frazione}}\\) per cento di \\({{alta}}\\), cioè \\({{risposta}}\\) joule per mole e kelvin: i modi vibrazionali si spengono quando il quanto di energia supera \\(kT\\).',
    format='\\({{valore}}\\ \\mathrm{J/(mol\\,K)}\\)',
    distractors=[
        ('alta', 'Alle basse temperature la capacità scende sotto il valore classico.'),
        ('alta*(100-frazione)/100', 'Quella è la parte perduta rispetto al valore classico.'),
        ('frazione', 'Quella è la percentuale residua, espressa in centesimi.'),
        ('alta*2', 'La capacità resta sotto il valore classico.'),
    ],
    avanzato=True,
)

m(
    'pf19-debye',
    'modello di Debye e fononi',
    [k('Debye')],
    'alta',
    140,
    [vs('c0', [2, 4, 5, 8, 10, 16, 20, 25, 40, 50]), vs('fat', [2, 3, 4, 5])],
    ['abs(c0)', 'abs(fat)', 'abs(fat-1)', 'abs(c0*fat*fat*fat-c0*fat)', 'abs(c0*fat*fat*fat-c0*fat*fat)', 'abs(c0-1)'],
    'c0*fat*fat*fat',
    'risposta-c0*fat*fat*fat',
    'Alle temperature basse il modello di Debye fa crescere la capacità termica con il cubo della temperatura. Se a una certa temperatura vale \\({{c0}}\\) millijoule al kelvin, quanto vale a \\({{fat}}\\) volte quella temperatura, restando nel regime cubico?',
    'La capacità segue \\(T^3\\): \\({{c0}}\\cdot{{fat}}^3={{risposta}}\\) millijoule al kelvin, un andamento che i fononi spiegano e il modello di Einstein manca.',
    format='\\({{valore}}\\ \\mathrm{mJ/K}\\)',
    distractors=[
        ('c0*fat', 'La crescita segue il cubo della temperatura.'),
        ('c0*fat*fat', 'La crescita segue il cubo della temperatura.'),
        ('c0', 'La temperatura diversa cambia la capacità.'),
        ('c0*fat*fat*fat*fat', 'L’esponente del regime di Debye vale tre.'),
    ],
    avanzato=True,
)

m(
    'pf19-conduzione',
    'conduzione termica',
    [k('conduzione')],
    'alta',
    130,
    [
        vs('lam', [1, 2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 400]),
        vs('area', [2, 4, 5, 8, 10, 20]),
        vs('dt', [10, 20, 25, 40, 50, 100]),
        vs('spes', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(lam)',
        'abs(area)',
        'abs(dt)',
        'abs(spes)',
        'max(0,1-abs(lam*area*dt*100-round(lam*area*dt*100/spes)*spes))',
        'abs(lam*area*dt*100/spes-lam*area*dt)',
        'abs(lam*area*dt*100/spes-area*dt*100/spes)',
        'abs(lam*area*dt*100/spes-lam*area*dt*spes)',
    ],
    'lam*area*dt*100/spes',
    'risposta*spes-lam*area*dt*100',
    'Una parete di area \\({{area}}\\) metri quadrati e spessore \\({{spes}}\\) centimetri ha conducibilità \\({{lam}}\\) watt per metro e kelvin, con \\({{dt}}\\) kelvin di salto fra le due facce. Quanto calore la attraversa al secondo?',
    'La conduzione dà \\(\\lambda A\\Delta T/d={{lam}}\\cdot{{area}}\\cdot{{dt}}/{{spes/100|2}}={{risposta}}\\) watt.',
    format='\\({{valore}}\\ \\mathrm{W}\\)',
    distractors=[
        ('lam*area*dt', 'Lo spessore va portato in metri e sta al denominatore.'),
        ('area*dt*100/spes', 'Anche la conducibilità entra nel conto.'),
        ('lam*area*dt*spes', 'Lo spessore sta al denominatore.'),
        ('lam*area*dt*10/spes', 'Un centimetro vale un centesimo di metro.'),
    ],
)

m(
    'pf19-convezione',
    'convezione',
    [k('convezione')],
    'media',
    120,
    [
        vs('h', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100]),
        vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('dt', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    ['abs(h)', 'abs(area)', 'abs(dt)', 'abs(h*area*dt-h*area)', 'abs(h*area*dt-area*dt)', 'abs(dt-1)'],
    'h*area*dt',
    'risposta-h*area*dt',
    'Una superficie di \\({{area}}\\) metri quadrati scambia calore per convezione con coefficiente \\({{h}}\\) watt per metro quadrato e kelvin, con \\({{dt}}\\) kelvin di differenza. Quanta potenza termica cede?',
    'La convezione dà \\(hA\\Delta T={{h}}\\cdot{{area}}\\cdot{{dt}}={{risposta}}\\) watt.',
    format='\\({{valore}}\\ \\mathrm{W}\\)',
    distractors=[
        ('h*area', 'Anche la differenza di temperatura entra nel conto.'),
        ('area*dt', 'Anche il coefficiente di convezione entra nel conto.'),
        ('h*dt', 'Anche l’area entra nel conto.'),
        ('h*area*dt*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf19-irraggiamento',
    'irraggiamento termico',
    [k('irraggiamento')],
    'alta',
    140,
    [vs('p0', [1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 100]), vs('fat', [2, 3])],
    [
        'abs(p0)',
        'abs(fat)',
        'abs(fat-1)',
        'abs(p0*fat*fat*fat*fat-p0*fat*fat)',
        'abs(p0*fat*fat*fat*fat-p0*fat)',
        'abs(p0-1)',
    ],
    'p0*fat*fat*fat*fat',
    'risposta-p0*fat*fat*fat*fat',
    'Un corpo irraggia \\({{p0}}\\) watt alla sua temperatura assoluta. Quanto irraggia se la temperatura assoluta diventa \\({{fat}}\\) volte maggiore?',
    'La legge di Stefan-Boltzmann va con la quarta potenza: \\({{p0}}\\cdot{{fat}}^4={{risposta}}\\) watt.',
    format='\\({{valore}}\\ \\mathrm{W}\\)',
    distractors=[
        ('p0*fat*fat', 'L’esponente della legge di Stefan-Boltzmann vale quattro.'),
        ('p0*fat', 'L’esponente della legge di Stefan-Boltzmann vale quattro.'),
        ('p0*fat*fat*fat', 'L’esponente della legge di Stefan-Boltzmann vale quattro.'),
        ('p0', 'Una temperatura diversa cambia la potenza irraggiata.'),
    ],
)

m(
    'pf19-raffreddamento',
    'raffreddamento di Newton',
    [k('raffreddamento di Newton')],
    'alta',
    130,
    [
        vs('t0', [40, 48, 60, 64, 80, 96, 100, 120, 160, 200]),
        vs('tamb', [10, 20, 25, 30, 40, 50]),
        vs('dim', [1, 2, 3, 4]),
    ],
    [
        'abs(t0)',
        'abs(tamb)',
        'abs(dim)',
        'max(0,t0-tamb)',
        'max(0,1-abs(t0-tamb-round((t0-tamb)/pow(2,dim))*pow(2,dim)))',
        'abs(tamb+(t0-tamb)/pow(2,dim)-t0)',
        'abs(tamb+(t0-tamb)/pow(2,dim)-tamb)',
        'abs(tamb+(t0-tamb)/pow(2,dim)-(t0-tamb)/pow(2,dim))',
    ],
    'tamb+(t0-tamb)/pow(2,dim)',
    'risposta*pow(2,dim)-tamb*pow(2,dim)-t0+tamb',
    'Un corpo a \\({{t0}}\\) gradi si raffredda verso un ambiente a \\({{tamb}}\\) gradi, e ogni tempo di dimezzamento la differenza si riduce a metà. A quale temperatura arriva dopo \\({{dim}}\\) tempi di dimezzamento?',
    'La differenza iniziale vale \\({{t0-tamb}}\\) gradi e si riduce a \\({{(t0-tamb)/pow(2,dim)}}\\), quindi il corpo arriva a \\({{risposta}}\\) gradi: il raffreddamento di Newton è esponenziale.',
    format='\\({{valore}}\\ \\mathrm{^\\circ C}\\)',
    distractors=[
        ('t0/pow(2,dim)', 'A dimezzarsi è la differenza con l’ambiente, mentre la scala Celsius ha origine altrove.'),
        ('tamb', 'Il corpo arriva alla temperatura dell’ambiente soltanto dopo molto tempo.'),
        ('t0', 'Il corpo si raffredda.'),
        ('(t0-tamb)/pow(2,dim)', 'Alla differenza residua va aggiunta la temperatura dell’ambiente.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-19')
