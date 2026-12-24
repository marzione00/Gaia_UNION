# Banca di chemistry-03 «Mole e quantità di sostanza» (2.4.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-03')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-03', 52, 'Chimica', 'base', 'Mole e quantità di sostanza · modelli parametrici')
m = B.modello

MOLI = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5]

m(
    'pc03-contare-pesando',
    'contare pesando',
    [k('contare pesando')],
    'base',
    70,
    [
        vs('G', [12, 15, 18, 20, 24, 25, 30, 35, 40, 45, 50]),
        vs('N', [60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600]),
    ],
    ['abs(G*N/10-N)', 'abs(G-N/10)', 'abs(G*N/10-10*N)', 'max(0,1-abs(G*N-10*round(G*N/10)))'],
    'N',
    'risposta-N',
    'Dieci viti identiche pesano \\({{G}}\\) grammi, e una scatola piena di quelle viti ne contiene \\({{G*N/10}}\\) grammi. Quante viti ci sono nella scatola?',
    'Una vite pesa \\({{G}}/10\\) grammi, quindi la scatola ne contiene \\({{G*N/10}}/({{G}}/10)={{risposta}}\\): lo stesso principio con cui la mole conta gli atomi pesandoli.',
    format='\\({{valore}}\\)',
    distractors=[
        ('N/10', 'La massa data è quella di dieci viti: il conto va moltiplicato per dieci.'),
        ('G*N/10', 'Quella è la massa della scatola, in grammi.'),
        ('10*N', 'La massa di dieci viti già tiene conto del fattore dieci, contato una volta.'),
        ('G', 'Quella è la massa di dieci viti, in grammi.'),
    ],
)

m(
    'pc03-particelle',
    'dalle moli alle particelle',
    [k('costante di Avogadro'), k('conversioni fra massa')],
    'base',
    80,
    [vs('n', [0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), vs('ctx', [1, 2, 3, 4])],
    ['abs(n-1)', 'abs(ctx)', 'abs(6.02*n-n*2)'],
    '6.02*n',
    'risposta-6.02*n',
    'Il recipiente numero \\({{ctx}}\\) contiene \\({{n}}\\) moli di una sostanza. Quante molecole contiene, con \\(N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}\\)?',
    'Il numero di particelle vale moli per costante di Avogadro: \\({{n}}\\cdot6{,}02={{risposta}}\\), per \\(10^{23}\\).',
    format='\\({{valore}}\\cdot10^{23}\\)',
    distractors=[
        ('6.02*n*10', 'L’esponente resta 23: nessun fattore dieci in più.'),
        ('6.02*n*2', 'Ogni molecola conta una volta, senza raddoppi.'),
        ('6.02+n', 'Le moli moltiplicano la costante di Avogadro.'),
        ('n', 'Quelle sono le moli, prima della conversione.'),
    ],
)

m(
    'pc03-moli-da-particelle',
    'dalle particelle alle moli',
    [k('quantità di sostanza'), k('costante di Avogadro')],
    'base',
    80,
    [vs('n', [0.25, 0.5, 0.75, 1.25, 1.5, 1.75, 2.5, 3.5, 4.5, 5.5]), vs('ctx', [1, 2, 3])],
    ['abs(6.02*n-2*n)', 'abs(n/2-6.02*n)', 'abs(ctx)'],
    'n',
    'risposta-n',
    'Un campione, il numero \\({{ctx}}\\) della serie, contiene \\({{6.02*n}}\\cdot10^{23}\\) atomi. A quante moli corrisponde, con \\(N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}\\)?',
    'Le moli valgono particelle diviso costante di Avogadro: \\({{6.02*n}}\\cdot10^{23}/6{,}02\\cdot10^{23}={{risposta}}\\) moli.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('6.02*n', 'Quello è il numero di atomi in unità di \\(10^{23}\\), prima della divisione.'),
        ('2*n', 'Ogni mole contiene una sola costante di Avogadro di atomi.'),
        ('n/2', 'Ogni mole contiene una sola costante di Avogadro di atomi.'),
        ('n+1', 'La divisione dà un valore esatto, senza aggiunte.'),
    ],
)

m(
    'pc03-definizione-2019',
    'ridefinizione della mole',
    [k('la mole come unità'), k('ridefinizione del 2019')],
    'media',
    80,
    [vs('n', [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), vs('ctx', [1, 2, 3])],
    ['abs(n)', 'abs(ctx)'],
    '1',
    '0',
    'Un campione numero \\({{ctx}}\\) contiene \\({{n}}\\) moli di elio, cioè esattamente \\({{n}}\\) volte \\(6{,}02214076\\cdot10^{23}\\) atomi. Su che cosa si fonda, dal 2019, la definizione della mole che rende esatto questo conto?',
    'Dal 20 maggio 2019 la mole è definita fissando il valore esatto della costante di Avogadro: una mole contiene \\(6{,}02214076\\cdot10^{23}\\) entità, senza riferimento al carbonio-12.',
    choices=[
        ('sul valore esatto della costante di Avogadro', None),
        ('sulla massa di 12 grammi di carbonio-12', 'Quella era la definizione in vigore fino al 2019.'),
        (
            'sul volume di 22,4 litri di un gas in condizioni normali',
            'Il volume molare dipende da temperatura e pressione, quindi nessuna unità vi si fonda.',
        ),
        (
            'sulla massa del prototipo internazionale del chilogrammo',
            'Anche il chilogrammo, dal 2019, poggia su una costante, quella di Planck.',
        ),
        ('sulla carica di una mole di elettroni', 'Quella è la costante di Faraday, che dalla mole discende.'),
    ],
)

m(
    'pc03-moli-da-massa',
    'quantità di sostanza da una massa',
    [k('quantità di sostanza'), k('massa molare')],
    'base',
    80,
    [
        vs('M', [2, 16, 17, 18, 28, 30, 32, 34, 44, 46, 60, 64, 80, 98, 100, 106, 120, 160, 180]),
        vs('n', [0.25, 0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]),
    ],
    ['abs(n*2-M)', 'abs(n/2-M)', 'abs(n*M-2*n)', 'abs(n*M-n/2)', 'abs(M-n)', 'abs(n*M-M)'],
    'n',
    'risposta-n',
    'Un campione pesa \\({{n*M}}\\) grammi e la sostanza ha massa molare \\({{M}}\\ \\mathrm{g/mol}\\). Quante moli contiene?',
    'Le moli valgono massa su massa molare: \\({{n*M}}/{{M}}={{risposta}}\\) moli.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('n*M', 'Quella è la massa del campione, in grammi.'),
        ('M', 'Quella è la massa molare, in grammi alla mole.'),
        ('n*2', 'La divisione della massa per la massa molare dà un valore esatto, senza fattori.'),
        ('n/2', 'La divisione della massa per la massa molare dà un valore esatto, senza fattori.'),
    ],
)

m(
    'pc03-massa-molare',
    'massa molare da una formula',
    [k('massa molare')],
    'base',
    90,
    [v('x', 1, 8), v('y', 2, 18), v('z', 1, 6)],
    ['abs(x-y)', 'abs(x-z)', 'abs(y-z)', 'abs(12*x+y+16*z-29)', 'abs(4*z-15*y)'],
    '12*x+y+16*z',
    'risposta-12*x-y-16*z',
    'Quanto vale la massa molare del composto \\(\\mathrm{C_{{{x}}}H_{{{y}}}O_{{{z}}}}\\), con masse atomiche C 12, H 1 e O 16?',
    'Ogni atomo conta con la sua massa: \\({{x}}\\cdot12+{{y}}\\cdot1+{{z}}\\cdot16={{risposta}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('x+y+z', 'Gli indici contano gli atomi; ognuno va pesato con la sua massa atomica.'),
        ('6*x+y+8*z', 'Quelli sono i numeri atomici, mentre servono le masse atomiche.'),
        ('12*x+16*y+z', 'Le masse di idrogeno e ossigeno sono scambiate.'),
        ('29', 'Quella è la somma delle tre masse atomiche, senza gli indici.'),
    ],
)

m(
    'pc03-atomi-idrogeno',
    'atomi di un elemento in una massa',
    [k('conversioni fra massa'), k('massa molare')],
    'media',
    110,
    [v('x', 1, 6), vs('y', [2, 4, 6, 8, 10, 12, 14]), vs('n', [0.5, 1, 2, 3])],
    ['abs(x-y)', 'abs(y-1)', 'abs(n*y-6.02*n)', 'abs(x+y-2*y)'],
    '6.02*n*y',
    'risposta-6.02*n*y',
    'Un campione di \\({{n*(12*x+y)}}\\) grammi dell’idrocarburo \\(\\mathrm{C_{{{x}}}H_{{{y}}}}\\) (C 12, H 1). Quanti atomi di idrogeno contiene, con \\(N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}\\)?',
    'Le moli di idrocarburo sono \\({{n*(12*x+y)}}/{{12*x+y}}={{n}}\\); ogni molecola porta \\({{y}}\\) atomi di idrogeno, quindi \\({{n}}\\cdot{{y}}\\cdot6{,}02={{risposta}}\\), per \\(10^{23}\\).',
    format='\\({{valore}}\\cdot10^{23}\\)',
    distractors=[
        ('6.02*n', 'Quello è il numero di molecole, mentre si chiedono gli atomi di idrogeno.'),
        ('6.02*n*(x+y)', 'Quelli sono tutti gli atomi, carbonio compreso.'),
        ('6.02*n*x', 'Quelli sono gli atomi di carbonio.'),
        ('n*y', 'Quelle sono le moli di atomi di idrogeno, prima di passare agli atomi.'),
    ],
)

m(
    'pc03-volume-molare',
    'volume molare dei gas',
    [k('volume molare dei gas')],
    'base',
    80,
    [vs('M', [2, 4, 16, 17, 28, 30, 32, 44, 64, 71]), vs('n', [0.25, 0.5, 1.5, 2, 2.5, 3, 4, 5])],
    ['abs(n-1)', 'abs(M-n)'],
    '22.4*n',
    'risposta-22.4*n',
    'Un campione di \\({{n*M}}\\) grammi di un gas di massa molare \\({{M}}\\ \\mathrm{g/mol}\\) si trova a 0 gradi Celsius e 1 atmosfera. Quanti litri occupa?',
    'Le moli sono \\({{n*M}}/{{M}}={{n}}\\), e in condizioni normali una mole di gas occupa 22,4 litri: \\({{n}}\\cdot22{,}4={{risposta}}\\) litri.',
    format='\\({{valore}}\\ \\mathrm{L}\\)',
    distractors=[
        ('n', 'Quelle sono le moli, prima di passare al volume.'),
        ('22.4*n*M', 'Il volume molare moltiplica le moli, e qui moltiplica la massa.'),
        ('24.5*n', 'Il volume di 24,5 litri vale a 25 gradi; a 0 gradi la mole occupa 22,4 litri.'),
        ('44.8*n', 'Il volume molare vale 22,4 litri, senza raddoppi.'),
    ],
)

m(
    'pc03-legge-avogadro',
    'legge di Avogadro',
    [k('legge di Avogadro')],
    'base',
    80,
    [v('n1', 1, 8), vs('V1', [2, 4, 5, 10]), vs('f', [2, 3, 4, 5])],
    ['abs(n1-f)', 'abs(n1+f-n1*f)', 'abs(V1*f-n1*f)', 'abs(n1+f-V1*f)'],
    'n1*f',
    'risposta-n1*f',
    'Un recipiente di \\({{V1}}\\) litri contiene \\({{n1}}\\) moli di elio. Alla stessa temperatura e pressione, quante moli di azoto contiene un recipiente di \\({{V1*f}}\\) litri?',
    'Volumi uguali di gas diversi, alla stessa temperatura e pressione, contengono lo stesso numero di molecole: il volume è \\({{f}}\\) volte più grande, quindi \\({{n1}}\\cdot{{f}}={{risposta}}\\) moli.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('n1', 'Lo stesso numero di moli vale per volumi uguali.'),
        ('n1+f', 'Il volume moltiplica le moli in proporzione.'),
        ('V1*f', 'Quello è il volume del secondo recipiente, in litri.'),
        ('f', 'Quello è il rapporto fra i volumi.'),
    ],
)

m(
    'pc03-percentuale',
    'composizione percentuale',
    [k('composizione percentuale')],
    'base',
    80,
    [
        vs('M', [20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500]),
        vs('p', [10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90]),
    ],
    [
        'max(0,1-abs(M*p-100*round(M*p/100)))',
        'abs(p-50)',
        'abs(M*p/100-p)',
        'abs(M*(100-p)/100-p)',
        'abs(M*p/100-100+p)',
        'abs(M-100)',
    ],
    'p',
    'risposta-p',
    'Un campione di \\({{M}}\\) grammi di un composto contiene \\({{M*p/100}}\\) grammi di carbonio. Qual è la percentuale in massa del carbonio?',
    'La percentuale vale massa dell’elemento su massa del campione, per cento: \\({{M*p/100}}/{{M}}\\cdot100={{risposta}}\\%\\).',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('100-p', 'Quella è la percentuale degli altri elementi.'),
        ('M*p/100', 'Quella è la massa del carbonio, in grammi.'),
        ('M*(100-p)/100', 'Quella è la massa degli altri elementi, in grammi.'),
        ('p/10', 'Il rapporto fra le masse si moltiplica per cento.'),
    ],
)

GCD = 'max(0,1-abs(x-1))+max(0,1-abs(x-2))*abs(y-2*round(y/2))+max(0,1-abs(x-3))*min(1,abs(y-3*round(y/3)))'

m(
    'pc03-formula-minima',
    'formula minima',
    [k('formula minima')],
    'media',
    120,
    [vs('x', [1, 2, 3]), v('y', 1, 8), vs('s', [0.5, 1, 1.5, 2, 2.5, 3])],
    [GCD, 'abs(x-y)', 'abs(12*x-y)', 'abs(x-12*y)'],
    '1',
    '0',
    'Un campione contiene \\({{12*x*s}}\\) grammi di carbonio e \\({{y*s}}\\) grammi di idrogeno (C 12, H 1). In quale rapporto di numeri interi minimi stanno gli atomi di carbonio e di idrogeno?',
    'Le moli sono \\({{12*x*s}}/12={{x*s}}\\) di carbonio e \\({{y*s}}/1={{y*s}}\\) di idrogeno; ridotte ai numeri interi minimi danno \\({{x}}:{{y}}\\), il rapporto della formula minima.',
    choices=[
        ('\\({{x}}:{{y}}\\)', None),
        ('\\({{y}}:{{x}}\\)', 'Il rapporto è scritto al contrario, idrogeno sopra carbonio.'),
        ('\\({{12*x}}:{{y}}\\)', 'Quello è il rapporto fra le masse, prima di passare alle moli.'),
        ('\\({{x}}:{{12*y}}\\)', 'La massa del carbonio va divisa per 12, quella dell’idrogeno per 1.'),
        ('\\({{x+y}}:{{y}}\\)', 'Il primo termine conta tutti gli atomi invece del solo carbonio.'),
    ],
)

m(
    'pc03-formula-molecolare',
    'formula molecolare',
    [k('formula molecolare'), k('formula minima')],
    'media',
    100,
    [vs('Mm', [13, 14, 15, 29, 30, 43, 44, 46, 58, 73]), v('kk', 2, 8)],
    ['abs(kk)', 'abs(Mm-kk)', 'abs(2*kk-Mm)', 'abs(kk+1-Mm)'],
    'kk',
    'risposta-kk',
    'La formula minima di un composto ha massa \\({{Mm}}\\ \\mathrm{g/mol}\\), e la massa molare misurata vale \\({{kk*Mm}}\\ \\mathrm{g/mol}\\). Per quale numero vanno moltiplicati gli indici della formula minima?',
    'La formula molecolare è un multiplo intero della minima: \\({{kk*Mm}}/{{Mm}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('kk*Mm', 'Quella è la massa molare, in grammi alla mole.'),
        ('Mm', 'Quella è la massa della formula minima.'),
        ('2*kk', 'Il rapporto fra le masse dà direttamente il fattore.'),
        ('kk+1', 'Il rapporto fra le masse dà direttamente il fattore.'),
    ],
)

m(
    'pc03-combustione',
    'analisi per combustione',
    [k('analisi elementare per combustione')],
    'alta',
    130,
    [vs('nh', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]), v('nc', 1, 5)],
    ['abs(nh-nc)', 'abs(nh/2-nc)', 'abs(2*nh-nc)'],
    'nh',
    'risposta-nh',
    'Bruciando un idrocarburo si raccolgono \\({{44*nc}}\\) grammi di anidride carbonica e \\({{9*nh}}\\) grammi d’acqua (\\(\\mathrm{CO_2}\\) 44, \\(\\mathrm{H_2O}\\) 18 grammi alla mole). Quante moli di atomi di idrogeno conteneva il campione?',
    'Tutto l’idrogeno finisce nell’acqua: \\({{9*nh}}/18={{nh/2}}\\) moli di acqua, e ogni molecola porta due atomi di idrogeno, quindi \\({{risposta}}\\) moli.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('nh/2', 'Quelle sono le moli d’acqua; ogni molecola porta due atomi di idrogeno.'),
        ('nc', 'Quelle sono le moli di carbonio, ricavate dall’anidride carbonica.'),
        ('2*nh', 'I due atomi per molecola d’acqua vanno contati una volta sola.'),
        ('9*nh', 'Quella è la massa dell’acqua, in grammi.'),
    ],
)

m(
    'pc03-idrati',
    'idrati e acqua di cristallizzazione',
    [k('idrati')],
    'alta',
    130,
    [vs('Ms', [106, 120, 136, 142, 160]), v('x', 1, 10), vs('n', [0.1, 0.2, 0.25, 0.5])],
    ['abs(x-1)', 'abs(n*x-x-1)', 'abs(n*x-2*x)', 'abs(n*x*18-x)', 'abs(n*x-x)', 'abs(18*n*x-2*x)', 'abs(18*n*x-x-1)'],
    'x',
    'risposta-x',
    'Un sale idrato pesa \\({{n*Ms+18*n*x}}\\) grammi; scaldato fino a perdere tutta l’acqua, ne restano \\({{n*Ms}}\\) grammi di sale anidro, di massa molare \\({{Ms}}\\ \\mathrm{g/mol}\\). Quante molecole d’acqua di cristallizzazione ci sono per unità di formula?',
    'L’acqua persa pesa \\({{18*n*x}}\\) grammi, cioè \\({{n*x}}\\) moli; il sale anidro è \\({{n*Ms}}/{{Ms}}={{n}}\\) moli. Il rapporto vale \\({{n*x}}/{{n}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('n*x', 'Quelle sono le moli d’acqua; vanno divise per le moli di sale.'),
        ('18*n*x', 'Quella è la massa dell’acqua persa, in grammi.'),
        ('x+1', 'Il rapporto fra le moli dà un intero esatto.'),
        ('2*x', 'Ogni molecola d’acqua conta una volta.'),
    ],
)

m(
    'pc03-rapporti-molari',
    'rapporti molari',
    [k('rapporti molari')],
    'media',
    100,
    [vs('a', [2, 3]), v('b', 1, 5), v('c', 1, 4), v('q', 1, 6)],
    [
        'abs(a-b)',
        'abs(b-c)',
        'abs(a*b*q-c*q)',
        'abs(a*q-b*q)',
        'abs(a*q-c*q)',
        'abs(b*q-q)',
        'abs(c*q-q)',
        'abs(a*b*q-a*q)',
    ],
    'b*q',
    'risposta-b*q',
    'Nella reazione \\({{a}}\\,\\mathrm{X}+{{b}}\\,\\mathrm{Y}\\to{{c}}\\,\\mathrm{Z}\\) reagiscono \\({{a*q}}\\) moli di X. Quante moli di Y servono?',
    'I coefficienti stanno fra loro come le moli: \\({{a*q}}\\cdot{{b}}/{{a}}={{risposta}}\\) moli di Y.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('a*b*q', 'Le moli di X vanno divise per il loro coefficiente.'),
        ('a*q', 'I coefficienti dicono che le moli stanno nel rapporto b su a.'),
        ('c*q', 'Quelle sono le moli di Z che si formano.'),
        ('q', 'Quello è il numero di volte che la reazione procede; va moltiplicato per il coefficiente di Y.'),
    ],
)

m(
    'pc03-faraday',
    'moli di elettroni',
    [k('moli di elettroni')],
    'alta',
    130,
    [vs('z', [2, 3]), vs('q', [0.05, 0.1, 0.2, 0.25, 0.5, 1]), vs('I', [1, 2, 4, 5, 10])],
    ['max(0,1-abs(96500*z*q-I*round(96500*z*q/I)))', 'abs(z*q-q*z*z)'],
    'q',
    'risposta-q',
    'Una corrente di \\({{I}}\\) ampere passa per \\({{96500*z*q/I}}\\) secondi in una cella che deposita un metallo da ioni di carica \\({{z}}+\\). Quante moli di metallo si depositano, con \\(F=96\\,500\\ \\mathrm{C/mol}\\)?',
    'La carica vale \\({{I}}\\cdot{{96500*z*q/I}}={{96500*z*q}}\\) coulomb, cioè \\({{z*q}}\\) moli di elettroni; ogni ione ne prende \\({{z}}\\), quindi \\({{risposta}}\\) moli di metallo.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('z*q', 'Quelle sono le moli di elettroni; ogni ione ne prende tante quante la sua carica.'),
        ('96500*z*q', 'Quella è la carica passata, in coulomb.'),
        ('96500*q', 'La costante di Faraday converte la carica in moli di elettroni, e va usata come divisore.'),
        ('q*z*z', 'La carica dello ione divide le moli di elettroni.'),
    ],
)

m(
    'pc03-cifre',
    'cifre significative',
    [k('cifre significative')],
    'media',
    80,
    [v('s1', 2, 6), v('s2', 2, 6), v('ctx', 1, 3)],
    ['abs(s1-s2)', 'abs(min(s1,s2)-1)'],
    'min(s1,s2)',
    'risposta-min(s1,s2)',
    'Nel calcolo numero \\({{ctx}}\\) si divide una massa misurata con \\({{s1}}\\) cifre significative per una massa molare nota con \\({{s2}}\\) cifre significative. Con quante cifre significative va scritto il numero di moli?',
    'In un prodotto o in un quoziente il risultato tiene le cifre del dato meno preciso: \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('max(s1,s2)', 'Il risultato vale quanto il dato meno preciso.'),
        ('s1+s2', 'Le cifre significative dei dati restano separate nel conto.'),
        ('min(s1,s2)+1', 'Il risultato tiene le cifre del dato meno preciso, senza aggiunte.'),
        ('min(s1,s2)-1', 'Il risultato tiene le cifre del dato meno preciso, senza togliere.'),
    ],
)

m(
    'pc03-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('costante di Avogadro')],
    'alta',
    110,
    [vs('c', [1, 2, 4, 5, 6, 8]), v('e', -3, 3)],
    ['abs(c)', 'abs(e+4)'],
    'floor(log10(c*6.02/18)+23+e)',
    'risposta-floor(log10(c*6.02/18)+23+e)',
    'Un campione d’acqua pesa \\({{c}}\\cdot10^{{{e}}}\\) grammi (18 grammi alla mole). Qual è l’ordine di grandezza del numero di molecole?',
    'Le moli sono \\({{c}}\\cdot10^{{{e}}}/18\\), e per \\(6{,}02\\cdot10^{23}\\) danno un numero dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(c*6.02/18)+23+e)+1', 'La divisione per 18 abbassa il numero di un ordine di grandezza.'),
        ('floor(log10(c*6.02/18)+23+e)-1', 'Il conto va rifatto con la massa e la massa molare date.'),
        ('e', 'Quello è l’esponente della massa, prima di passare alle molecole.'),
        ('floor(log10(c*6.02/18)+23+e)-3', 'La massa è già in grammi, come la massa molare: nessun fattore mille.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-03')
