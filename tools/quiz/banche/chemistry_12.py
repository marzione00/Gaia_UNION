# Banca di chemistry-12 «Soluzioni e concentrazione» (2.4.0).
# Le diluizioni in serie stanno in un approfondimento: quel modello è avanzato.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-12')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-12', 61, 'Chimica', 'base', 'Soluzioni e concentrazione · modelli parametrici')
m = B.modello

SALI = [58.44, 74.55, 101.1, 84.01, 142.04, 110.98, 40.0, 180.16]

m(
    'pc12-solvente',
    'soluti e solventi',
    [k('soluti e solventi')],
    'base',
    60,
    [v('V1', 5, 45, 5), v('V2', 55, 200, 5)],
    ['abs(V1)'],
    '1',
    '0',
    'Si mescolano \\({{V1}}\\ \\mathrm{mL}\\) di etanolo e \\({{V2}}\\ \\mathrm{mL}\\) di acqua, e si ottiene un liquido omogeneo. Quale componente è il solvente?',
    'Il solvente è il componente presente in quantità maggiore, nel quale gli altri sono dispersi: qui l’acqua.',
    choices=[
        ('l’acqua, presente in quantità maggiore', None),
        ('l’etanolo, perché è un liquido organico', 'Il solvente si riconosce dalla quantità di ciascun componente.'),
        ('l’etanolo, perché evapora prima', 'La volatilità non decide quale sia il solvente.'),
        ('nessuno dei due, perché sono entrambi liquidi', 'Anche fra due liquidi il più abbondante fa da solvente.'),
        ('entrambi, in parti uguali', 'Le quantità sono diverse: \\({{V1}}\\) e \\({{V2}}\\) millilitri.'),
    ],
)

m(
    'pc12-ioni',
    'dissociazione e ioni in soluzione',
    [k('idratazione degli ioni')],
    'base',
    80,
    [v('c', 0.05, 1.0, 0.05), v('a', 1, 3), v('b', 1, 3)],
    ['abs(a-b)+abs(a-1)*abs(b-1)'],
    'c*(a+b)',
    'risposta-c*(a+b)',
    'Un sale si dissocia completamente liberando \\({{a}}\\) cationi e \\({{b}}\\) anioni per unità di formula. Quale concentrazione totale di ioni ha una sua soluzione \\({{c}}\\ \\mathrm{M}\\)?',
    'Ogni unità di formula libera \\({{a}}+{{b}}={{a+b}}\\) ioni: \\({{c}}\\cdot{{a+b}}={{risposta}}\\ \\mathrm{M}\\).',
    format='\\({{valore}}\\ \\mathrm{M}\\)',
    distractors=[
        ('c', 'Ogni unità di formula libera più di uno ione.'),
        ('c*a*b', 'Gli ioni di un’unità di formula si sommano.'),
        ('c*a', 'Quella è la sola concentrazione dei cationi.'),
        ('c*b', 'Quella è la sola concentrazione degli anioni.'),
    ],
)

m(
    'pc12-dielettrica',
    'idratazione e costante dielettrica',
    [k('idratazione degli ioni')],
    'media',
    90,
    [vs('eps', [78.4, 32.7, 24.6, 1.9]), v('F', 10, 100, 5)],
    ['abs(F)'],
    'F/eps',
    'risposta*eps-F',
    'Nel vuoto due ioni, a una certa distanza, si attraggono con una forza di \\({{F}}\\ \\mathrm{nN}\\). Quanto vale la forza alla stessa distanza in un solvente di costante dielettrica relativa \\({{eps}}\\)?',
    'Il solvente riduce l’attrazione di un fattore pari alla sua costante dielettrica: \\({{F}}/{{eps}}\\simeq{{risposta|2}}\\ \\mathrm{nN}\\). Per questo nell’acqua gli ioni idratati restano separati.',
    format='\\({{valore|2}}\\ \\mathrm{nN}\\)',
    distractors=[
        ('F*eps', 'Il solvente indebolisce l’attrazione.'),
        ('F', 'Il solvente cambia la forza fra gli ioni.'),
        ('F/(eps*eps)', 'La costante dielettrica divide la forza una volta.'),
        ('F-eps', 'La costante dielettrica divide la forza.'),
    ],
)

m(
    'pc12-elettroliti',
    'elettroliti forti, deboli e non elettroliti',
    [k('elettroliti')],
    'base',
    70,
    [v('c', 0.01, 0.5, 0.01)],
    ['abs(c)'],
    '1',
    '0',
    'Si confrontano tre soluzioni acquose \\({{c}}\\ \\mathrm{M}\\): cloruro di sodio, acido acetico e glucosio. Una lampadina collegata a due elettrodi brilla nella prima, appena si accende nella seconda e resta spenta nella terza. Come si classifica l’acido acetico?',
    'L’acido acetico è un elettrolita debole: soltanto una piccola frazione delle sue molecole si separa in ioni, e la soluzione conduce poco.',
    choices=[
        ('elettrolita debole', None),
        ('elettrolita forte', 'Un elettrolita forte, come il cloruro di sodio, farebbe brillare la lampadina.'),
        ('non elettrolita', 'Un non elettrolita, come il glucosio, lascerebbe la lampadina spenta.'),
        ('composto ionico insolubile', 'L’acido acetico si scioglie in acqua.'),
        ('metallo', 'L’acido acetico è una sostanza molecolare.'),
    ],
)

m(
    'pc12-molarita',
    'molarità',
    [k('molarità')],
    'base',
    90,
    [v('mg', 1, 60), vs('M', SALI), v('V', 100, 1000, 50)],
    ['abs(mg)'],
    'mg/M/(V/1000)',
    'risposta*M*V/1000-mg',
    'Si sciolgono \\({{mg}}\\ \\mathrm{g}\\) di un soluto di massa molare \\({{M}}\\ \\mathrm{g/mol}\\) e si porta la soluzione a \\({{V}}\\ \\mathrm{mL}\\). Quanto vale la molarità?',
    'Le moli sono \\({{mg}}/{{M}}\\); divise per il volume in litri, \\({{V/1000}}\\), danno \\({{risposta|3}}\\ \\mathrm{M}\\).',
    format='\\({{valore|3}}\\ \\mathrm{M}\\)',
    distractors=[
        ('mg/M/V', 'Il volume va in litri.'),
        ('mg/(V/1000)', 'Quella è la concentrazione in grammi al litro.'),
        ('M/mg/(V/1000)', 'Le moli sono la massa divisa per la massa molare.'),
        ('mg/M*(V/1000)', 'Le moli si dividono per il volume.'),
    ],
)

m(
    'pc12-preparazione',
    'preparazione di una soluzione',
    [k('preparazione di una soluzione')],
    'base',
    90,
    [v('c', 0.05, 2.0, 0.05), vs('M', SALI), vs('V', [50, 100, 250, 500, 1000])],
    ['abs(c)'],
    'c*V/1000*M',
    'risposta-c*V/1000*M',
    'Quanti grammi di soluto, di massa molare \\({{M}}\\ \\mathrm{g/mol}\\), servono per preparare \\({{V}}\\ \\mathrm{mL}\\) di soluzione \\({{c}}\\ \\mathrm{M}\\) in un matraccio tarato?',
    'Servono \\({{c}}\\cdot{{V/1000}}\\) moli, cioè \\({{risposta|2}}\\ \\mathrm{g}\\); il soluto si scioglie in poca acqua e si porta a volume fino alla tacca.',
    format='\\({{valore|2}}\\ \\mathrm{g}\\)',
    distractors=[
        ('c*V*M', 'Il volume va in litri.'),
        ('c*V/1000', 'Quelle sono le moli; servono i grammi.'),
        ('c*M', 'Quella è la massa per un litro di soluzione.'),
        ('c*V/1000/M', 'Le moli si moltiplicano per la massa molare.'),
    ],
)

m(
    'pc12-diluizione',
    'diluizione',
    [k('diluizione')],
    'base',
    90,
    [v('c1', 1, 18), v('c2', 0.05, 0.9, 0.05), vs('V2', [100, 250, 500, 1000])],
    ['abs(c1)'],
    'c2*V2/c1',
    'risposta*c1-c2*V2',
    'Quanti millilitri di una soluzione \\({{c1}}\\ \\mathrm{M}\\) servono per preparare \\({{V2}}\\ \\mathrm{mL}\\) di soluzione \\({{c2}}\\ \\mathrm{M}\\)?',
    'Le moli di soluto restano le stesse: \\(c_1V_1=c_2V_2\\), e \\(V_1={{c2}}\\cdot{{V2}}/{{c1}}\\simeq{{risposta|1}}\\ \\mathrm{mL}\\).',
    format='\\({{valore|1}}\\ \\mathrm{mL}\\)',
    distractors=[
        ('c1*V2/c2', 'Il rapporto delle concentrazioni è rovesciato.'),
        ('V2-c2*V2/c1', 'Quella è l’acqua da aggiungere; si chiede il volume della soluzione concentrata.'),
        ('c2*V2', 'Il prodotto va diviso per la concentrazione iniziale.'),
        ('c2/c1', 'Il rapporto delle concentrazioni va moltiplicato per il volume finale.'),
    ],
)

m(
    'pc12-serie',
    'diluizioni in serie',
    [k('diluizione')],
    'alta',
    100,
    [vs('f', [2, 4, 5, 10]), v('n', 2, 5), v('ctx', 1, 2)],
    ['abs(ctx)'],
    'pow(f,n)',
    'risposta-pow(f,n)',
    'Una soluzione (esempio \\({{ctx}}\\)) viene diluita \\({{n}}\\) volte di seguito, ogni volta di un fattore \\({{f}}\\). Di quale fattore complessivo si è ridotta la concentrazione?',
    'Ogni diluizione divide di nuovo la concentrazione: dopo \\({{n}}\\) passaggi il fattore è \\({{f}}^{{{n}}}={{risposta}}\\), e la concentrazione vale \\(c_0/f^n\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('f*n', 'I fattori si moltiplicano a ogni passaggio: \\(f^n\\).'),
        ('f', 'Ogni diluizione divide di nuovo.'),
        ('pow(f,n-1)', 'Le diluizioni sono \\(n\\), tutte dello stesso fattore.'),
        ('pow(f,n+1)', 'Le diluizioni sono \\(n\\), tutte dello stesso fattore.'),
    ],
    avanzato=True,
)

m(
    'pc12-reazioni',
    'reazioni in soluzione',
    [k('reazioni in soluzione')],
    'media',
    110,
    [v('cA', 0.05, 0.2, 0.01), v('VA', 5, 30, 0.5), vs('Vs', [10, 20, 25, 50])],
    ['abs(cA)'],
    'cA*VA/Vs',
    'risposta*Vs-cA*VA',
    'Per far precipitare tutto il cloruro di \\({{Vs}}\\ \\mathrm{mL}\\) di un campione, secondo \\(\\mathrm{Ag^+}+\\mathrm{Cl^-}\\to\\mathrm{AgCl}\\), servono \\({{VA}}\\ \\mathrm{mL}\\) di nitrato d’argento \\({{cA}}\\ \\mathrm{M}\\). Quale concentrazione di cloruro ha il campione?',
    'Gli ioni reagiscono uno a uno: le moli di cloruro sono \\({{cA}}\\cdot{{VA}}\\ \\mathrm{mmol}\\), divise per \\({{Vs}}\\ \\mathrm{mL}\\) danno \\({{risposta|3}}\\ \\mathrm{M}\\).',
    format='\\({{valore|3}}\\ \\mathrm{M}\\)',
    distractors=[
        ('cA*Vs/VA', 'Il rapporto dei volumi è rovesciato.'),
        ('cA', 'I volumi delle due soluzioni sono diversi.'),
        ('cA*VA', 'Quelle sono le millimoli; vanno divise per il volume del campione.'),
        ('2*cA*VA/Vs', 'Argento e cloruro reagiscono uno a uno.'),
    ],
)

m(
    'pc12-percentuale',
    'percentuali in massa',
    [k('percentuali in massa')],
    'media',
    110,
    [v('p', 10, 98, 1), v('rho', 1.05, 1.84, 0.01), vs('M', [36.46, 98.08, 63.01, 60.05, 17.03])],
    ['abs(p)'],
    'p/100*rho*1000/M',
    'risposta*M-p/100*rho*1000',
    'Una soluzione al \\({{p}}\\%\\) in massa ha densità \\({{rho}}\\ \\mathrm{g/mL}\\), e il soluto ha massa molare \\({{M}}\\ \\mathrm{g/mol}\\). Quanto vale la molarità?',
    'Un litro pesa \\({{rho*1000}}\\ \\mathrm{g}\\) e contiene \\({{p/100*rho*1000}}\\ \\mathrm{g}\\) di soluto, cioè \\({{risposta|2}}\\) moli: la soluzione è \\({{risposta|2}}\\ \\mathrm{M}\\).',
    format='\\({{valore|2}}\\ \\mathrm{M}\\)',
    distractors=[
        ('p*10/M', 'Per passare dalla massa al volume serve la densità.'),
        ('p/100*rho/M', 'Un litro di soluzione pesa mille volte la densità in grammi al millilitro.'),
        ('p*rho*1000/M', 'La percentuale va divisa per cento.'),
        ('p/100*1000/(rho*M)', 'La densità moltiplica il volume per dare la massa.'),
    ],
)

m(
    'pc12-volume',
    'percentuali in volume e massa su volume',
    [k('percentuali in massa')],
    'base',
    80,
    [v('p', 0.5, 15, 0.5), vs('V', [100, 250, 330, 500, 750, 1000])],
    ['abs(p)'],
    'p*V/100',
    'risposta*100-p*V',
    'Una soluzione è al \\({{p}}\\%\\) in volume. Quanti millilitri di soluto contengono \\({{V}}\\ \\mathrm{mL}\\) di soluzione?',
    'La percentuale in volume dà i millilitri di soluto in cento millilitri di soluzione: \\({{p}}\\cdot{{V}}/100={{risposta}}\\ \\mathrm{mL}\\).',
    format='\\({{valore}}\\ \\mathrm{mL}\\)',
    distractors=[
        ('p*V', 'La percentuale va divisa per cento.'),
        ('p', 'Quelli sono i millilitri in cento millilitri di soluzione.'),
        ('V-p*V/100', 'Quello è il volume del resto della soluzione.'),
        ('p*V/1000', 'La percentuale si riferisce a cento millilitri.'),
    ],
)

m(
    'pc12-ppm',
    'parti per milione',
    [k('parti per milione')],
    'base',
    80,
    [v('x', 0.5, 50, 0.5), v('V', 1, 20)],
    ['abs(x)'],
    'x*V',
    'risposta-x*V',
    'Un’acqua contiene \\({{x}}\\ \\mathrm{ppm}\\) di nitrati. Quanti milligrammi di nitrati ci sono in \\({{V}}\\ \\mathrm{L}\\)?',
    'Per le soluzioni acquose diluite una parte per milione vale un milligrammo al litro: \\({{x}}\\cdot{{V}}={{risposta}}\\ \\mathrm{mg}\\).',
    format='\\({{valore}}\\ \\mathrm{mg}\\)',
    distractors=[
        ('x*V*10', 'Una parte per milione corrisponde a un milligrammo al litro.'),
        ('x*V*1000', 'Mille volte tanto sarebbero microgrammi.'),
        ('x+V', 'I milligrammi al litro si moltiplicano per i litri.'),
        ('x', 'Quelli sono i milligrammi in un solo litro.'),
    ],
)

m(
    'pc12-molalita',
    'molalità',
    [k('molalità')],
    'media',
    100,
    [v('mg', 1, 50), vs('M', SALI), v('ms', 100, 1000, 50)],
    ['abs(mg)'],
    'mg/M/(ms/1000)',
    'risposta*M*ms/1000-mg',
    'Si sciolgono \\({{mg}}\\ \\mathrm{g}\\) di un soluto di massa molare \\({{M}}\\ \\mathrm{g/mol}\\) in \\({{ms}}\\ \\mathrm{g}\\) di acqua. Quanto vale la molalità?',
    'La molalità è la quantità di soluto per chilogrammo di solvente: \\(({{mg}}/{{M}})/{{ms/1000}}\\simeq{{risposta|3}}\\ \\mathrm{mol/kg}\\).',
    format='\\({{valore|3}}\\ \\mathrm{mol/kg}\\)',
    distractors=[
        ('mg/M/((ms+mg)/1000)', 'Al denominatore va la massa del solo solvente.'),
        ('mg/M/ms', 'La massa del solvente va in chilogrammi.'),
        ('mg/(ms/1000)', 'Al numeratore vanno le moli di soluto.'),
        ('mg/M*(ms/1000)', 'Le moli si dividono per la massa del solvente.'),
    ],
)

m(
    'pc12-frazione',
    'frazione molare',
    [k('frazione molare')],
    'media',
    100,
    [v('n1', 0.1, 2.0, 0.1), v('mw', 50, 500, 50)],
    ['abs(n1)'],
    'n1/(n1+mw/18.02)',
    'risposta*(n1+mw/18.02)-n1',
    'Una soluzione contiene \\({{n1}}\\ \\mathrm{mol}\\) di soluto in \\({{mw}}\\ \\mathrm{g}\\) di acqua, di massa molare \\(18{,}02\\ \\mathrm{g/mol}\\). Quanto vale la frazione molare del soluto?',
    'Le moli di acqua sono \\({{mw}}/18{,}02\\); la frazione molare è il rapporto fra le moli di soluto e le moli totali: \\({{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('n1/(mw/18.02)', 'Al denominatore vanno le moli totali, comprese quelle del soluto.'),
        ('n1/(n1+mw)', 'L’acqua va contata in moli.'),
        ('(mw/18.02)/(n1+mw/18.02)', 'Quella è la frazione molare dell’acqua.'),
        ('n1/(mw/1000)', 'Quella è la molalità.'),
    ],
)

m(
    'pc12-satura',
    'solubilità e soluzioni sature',
    [k('soluzioni sature')],
    'media',
    90,
    [v('S', 10, 60, 2), v('W', 50, 300, 50), v('extra', 5, 40, 5)],
    ['abs(S)'],
    'extra',
    'risposta-extra',
    'La solubilità di un sale è di \\({{S}}\\ \\mathrm{g}\\) in \\(100\\ \\mathrm{g}\\) di acqua. In \\({{W}}\\ \\mathrm{g}\\) di acqua se ne aggiungono \\({{S*W/100+extra}}\\ \\mathrm{g}\\) e si mescola a lungo. Quanti grammi restano sul fondo?',
    'L’acqua ne scioglie al massimo \\({{S}}\\cdot{{W}}/100={{S*W/100}}\\ \\mathrm{g}\\); il resto, \\({{risposta}}\\ \\mathrm{g}\\), resta sul fondo in equilibrio con la soluzione satura.',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('S*W/100+extra-S', 'La solubilità si riferisce a cento grammi di acqua: va scalata sulla massa usata.'),
        ('S*W/100', 'Quella è la massa disciolta.'),
        ('0', 'Si è aggiunto più sale di quanto l’acqua possa sciogliere.'),
        ('S*W/100+extra', 'Quella è tutta la massa aggiunta.'),
    ],
)

m(
    'pc12-cristallizzazione',
    'curve di solubilità e temperatura',
    [k('curve di solubilità')],
    'media',
    100,
    [v('S1', 100, 240, 5), v('S2', 13, 60, 1), v('W', 50, 500, 50)],
    ['abs(S1)'],
    '(S1-S2)*W/100',
    'risposta*100-(S1-S2)*W',
    'Il nitrato di potassio ha solubilità di \\({{S1}}\\ \\mathrm{g}\\) per \\(100\\ \\mathrm{g}\\) di acqua a caldo e di \\({{S2}}\\ \\mathrm{g}\\) a freddo. Una soluzione satura a caldo, con \\({{W}}\\ \\mathrm{g}\\) di acqua, viene raffreddata. Quanti grammi di sale cristallizzano?',
    'Ogni cento grammi di acqua trattengono a freddo \\({{S2}}\\ \\mathrm{g}\\) invece di \\({{S1}}\\): cristallizzano \\(({{S1}}-{{S2}})\\cdot{{W}}/100={{risposta}}\\ \\mathrm{g}\\).',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('S1-S2', 'Le solubilità si riferiscono a cento grammi di acqua: vanno scalate sulla massa usata.'),
        ('S1*W/100', 'Quello è tutto il sale disciolto a caldo; una parte resta in soluzione.'),
        ('S2*W/100', 'Quello è il sale che resta disciolto a freddo.'),
        ('(S1+S2)*W/100', 'Cristallizza la differenza fra le due quantità disciolte.'),
    ],
)

m(
    'pc12-soprassatura',
    'soluzioni soprassature',
    [k('soprassature')],
    'base',
    70,
    [v('t', 15, 30), v('ctx', 1, 3)],
    ['abs(t)'],
    '1',
    '0',
    'Uno scaldamani contiene una soluzione soprassatura di acetato di sodio a \\({{t}}\\ ^\\circ\\mathrm{C}\\) (esempio \\({{ctx}}\\)). Piegando una lamina metallica si liberano minuscoli cristalli. Che cosa accade?',
    'La soluzione soprassatura è instabile: i cristallini fanno da nuclei, la cristallizzazione si propaga in tutto il sacchetto e libera calore.',
    choices=[
        ('il sale cristallizza in pochi secondi e libera calore', None),
        (
            'i cristallini si sciolgono e la soluzione si raffredda',
            'In una soluzione soprassatura un cristallo cresce invece di sciogliersi.',
        ),
        ('nulla, perché la soluzione è satura', 'La soluzione contiene più soluto di quella satura, ed è instabile.'),
        ('il sale cristallizza assorbendo calore', 'La cristallizzazione dell’acetato di sodio libera calore.'),
        ('l’acqua evapora di colpo', 'Il fenomeno riguarda il sale disciolto.'),
    ],
)

m(
    'pc12-henry',
    'legge di Henry',
    [k('legge di Henry')],
    'media',
    100,
    [vs('kH', [1.2e-5, 3.4e-4]), v('P', 5, 400, 5)],
    ['abs(P)'],
    'kH*P*1000',
    'risposta-kH*P*1000',
    'Un gas ha costante di Henry in acqua \\(k_\\mathrm H={{kH*1e5}}\\cdot10^{-5}\\ \\mathrm{mol/(m^3\\,Pa)}\\). Quale concentrazione raggiunge se la sua pressione parziale sopra l’acqua vale \\({{P}}\\ \\mathrm{kPa}\\)?',
    'La concentrazione è proporzionale alla pressione parziale, in pascal: \\(c=k_\\mathrm H P\\simeq{{risposta|3}}\\ \\mathrm{mol/m^3}\\).',
    format='\\({{valore|3}}\\ \\mathrm{mol/m^3}\\)',
    distractors=[
        ('kH*P', 'La pressione va in pascal: un kilopascal vale mille pascal.'),
        ('kH*P*1000*2', 'La concentrazione è \\(k_\\mathrm H\\) per la pressione, senza fattori.'),
        ('kH*P*100', 'Un kilopascal vale mille pascal.'),
        ('kH*P*1000/2', 'La concentrazione è \\(k_\\mathrm H\\) per la pressione, senza fattori.'),
    ],
)

m(
    'pc12-gas-temperatura',
    'solubilità dei gas e temperatura',
    [k('legge di Henry')],
    'base',
    70,
    [v('t1', 5, 15), v('dt', 10, 25)],
    ['abs(dt)'],
    '1',
    '0',
    'L’acqua di un lago passa d’estate da \\({{t1}}\\ ^\\circ\\mathrm{C}\\) a \\({{t1+dt}}\\ ^\\circ\\mathrm{C}\\), restando in equilibrio con l’aria. Che cosa accade all’ossigeno disciolto?',
    'Quasi tutti i gas sono meno solubili a temperatura più alta: le molecole disciolte, con più energia, sfuggono più facilmente dal liquido, e i pesci che ne hanno più bisogno ne soffrono.',
    choices=[
        ('diminuisce, perché i gas sono meno solubili a caldo', None),
        ('aumenta, come la solubilità di quasi tutti i solidi', 'I gas si comportano al contrario dei solidi.'),
        (
            'resta uguale, perché la pressione dell’ossigeno non cambia',
            'A pressione costante conta anche la temperatura.',
        ),
        ('aumenta, perché l’acqua calda evapora', 'L’evaporazione non aggiunge ossigeno disciolto.'),
        ('si annulla appena l’acqua supera i venti gradi', 'La solubilità diminuisce gradualmente.'),
    ],
)

m(
    'pc12-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('diluizione')],
    'media',
    100,
    [vs('c0', [0.1, 0.5, 1, 2, 5]), vs('f', [10, 100]), v('n', 1, 12)],
    ['min(1,max(0,c0*6.02e23/pow(f,n)-1))'],
    'floor(log10(c0*6.02e23/pow(f,n)))',
    'risposta-floor(log10(c0*6.02e23/pow(f,n)))',
    'Una soluzione \\({{c0}}\\ \\mathrm{M}\\) viene diluita \\({{n}}\\) volte di seguito di un fattore \\({{f}}\\). Qual è l’ordine di grandezza del numero di molecole di soluto in un litro della soluzione finale?',
    'La concentrazione finale è \\({{c0}}/{{f}}^{{{n}}}\\ \\mathrm{M}\\); per la costante di Avogadro dà circa \\(10^{{{risposta}}}\\) molecole al litro.',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(c0*6.02e23/pow(f,n)))+1', 'Il conto va rifatto con la concentrazione finale.'),
        ('floor(log10(c0*6.02e23/pow(f,n)))-1', 'Il conto va rifatto con la concentrazione finale.'),
        ('floor(log10(c0*6.02e23/(f*n)))', 'Le diluizioni si moltiplicano: \\(f^n\\).'),
        ('floor(log10(c0*6.02e23))', 'Quello è il numero prima delle diluizioni.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-12')
