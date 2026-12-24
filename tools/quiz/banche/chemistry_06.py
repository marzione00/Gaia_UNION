# Banca di chemistry-06 «Legame ionico e interazioni elettrostatiche» (2.4.0).
# L'equazione di Born e Landé, con la costante di Madelung, resta fuori dal liceo: quel modello è avanzato.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-06')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-06', 55, 'Chimica', 'base', 'Legame ionico e interazioni elettrostatiche · modelli parametrici')
m = B.modello


def sopra(e):
    return f'min(1,max(0,{e}))'


VAL = f'(g-10*{sopra("g-12")})'  # elettroni di valenza di un elemento rappresentativo del gruppo g
CARICA = f'({VAL}-8*{sopra(VAL + "-4")})'  # carica dello ione che raggiunge l'ottetto

m(
    'pc06-lewis',
    'simboli di Lewis',
    [k('simboli di Lewis')],
    'base',
    70,
    [vs('g', [13, 14, 15, 16, 17]), v('p', 2, 6), v('ctx', 1, 3)],
    [
        f'abs({VAL}-p)',
        f'abs(8-{VAL}-p)',
        f'abs(8-2*{VAL})',
        f'abs(2*{VAL}-p)',
        f'abs(g-2*{VAL})',
        f'abs(8-{VAL}-2*{VAL})',
    ],
    VAL,
    f'risposta-{VAL}',
    'Nell’esercizio \\({{ctx}}\\) un elemento rappresentativo sta nel periodo \\({{p}}\\) e nel gruppo \\({{g}}\\). Quanti punti porta il suo simbolo di Lewis?',
    'Il simbolo di Lewis mostra gli elettroni di valenza, che dal gruppo 13 al 17 valgono il numero del gruppo meno dieci: \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('p', 'Quello è il periodo, cioè il guscio di valenza.'),
        (f'8-{VAL}', 'Quelli mancano all’ottetto; il simbolo mostra quelli presenti.'),
        (f'2*{VAL}', 'Ogni elettrone di valenza è un punto solo.'),
        (
            'g',
            'Dal gruppo 13 in poi il numero del gruppo conta anche i dieci elettroni d, che restano fuori dal simbolo.',
        ),
    ],
)

m(
    'pc06-ottetto',
    'regola dell’ottetto',
    [k("regola dell'ottetto")],
    'base',
    70,
    [vs('g', [15, 16, 17]), v('p', 2, 4), v('ctx', 1, 4)],
    ['abs(18-g-p)', 'abs(ctx)'],
    '18-g',
    'risposta-18+g',
    'Un non metallo del gruppo \\({{g}}\\), nel periodo \\({{p}}\\), forma un anione stabile (esercizio \\({{ctx}}\\)). Quanti elettroni acquista?',
    'Ha \\({{g-10}}\\) elettroni di valenza e ne mancano \\(8-{{g-10}}={{risposta}}\\) per completare l’ottetto, la configurazione del gas nobile che lo segue.',
    format='\\({{valore}}\\)',
    distractors=[
        ('g-10', 'Quelli sono gli elettroni di valenza; si chiede quanti ne mancano all’ottetto.'),
        ('8', 'L’ottetto conta tutti gli elettroni di valenza finali; una parte c’è già.'),
        ('p', 'Quello è il periodo.'),
        ('2*(18-g)', 'Ogni elettrone acquistato conta una volta.'),
    ],
)

ALTRO = f'({VAL}-8*(1-{sopra(VAL + "-4")}))'  # lo scambio nel verso sbagliato: il metallo che acquista, il non metallo che cede

m(
    'pc06-ioni',
    'ioni degli elementi rappresentativi',
    [k('ioni degli elementi rappresentativi')],
    'base',
    70,
    [vs('g', [1, 2, 13, 15, 16, 17]), v('p', 2, 6), v('ctx', 1, 3)],
    [
        f'1-{sopra("g-14")}*{sopra("p-4")}',
        f'1-(1-{sopra("abs(g-13)")})*({sopra("3-p")}+{sopra("p-5")})',
        f'abs({CARICA}-p)',
        f'abs({CARICA}+p)',
        f'abs({ALTRO}-p)',
        f'abs(2*{CARICA}-p)',
        f'abs(2*{CARICA}-{ALTRO})',
        f'abs(2*{CARICA}+{CARICA})',
    ],
    CARICA,
    f'risposta-{CARICA}',
    'Nell’esercizio \\({{ctx}}\\) si chiede la carica dello ione monoatomico di un elemento del gruppo \\({{g}}\\) e del periodo \\({{p}}\\). Quale carica assume?',
    'Il numero degli elettroni di valenza è \\('
    + '{{'
    + VAL
    + '}}'
    + '\\): i metalli li cedono, i non metalli acquistano quelli che mancano all’ottetto. La carica vale \\({{sign(risposta)}}\\).',
    format='\\({{sign(valore)}}\\)',
    distractors=[
        (f'-{CARICA}', 'Il segno è invertito: chi cede elettroni diventa positivo.'),
        (ALTRO, 'Lo scambio va nel verso più breve verso l’ottetto: i metalli cedono, i non metalli acquistano.'),
        ('p', 'Quello è il periodo.'),
        (f'2*{CARICA}', 'Ogni elettrone scambiato dà una sola carica.'),
    ],
)

m(
    'pc06-poliatomici',
    'ioni poliatomici',
    [k('ioni poliatomici')],
    'base',
    80,
    [v('n', 2, 8), v('q', 1, 3), v('y', 2, 4)],
    ['abs(n*q-n-q)', 'abs(q-y)', 'abs(n*y-n-q)', 'abs(y-2*q)'],
    'n*q',
    'risposta-n*q',
    'Una soluzione contiene \\({{n}}\\) moli dello ione poliatomico \\(\\mathrm{XO_{{{y}}}^{{{q}}-}}\\). Quante moli di ioni sodio servono a bilanciarne la carica?',
    'Ogni anione porta \\({{q}}\\) cariche negative e ogni ione sodio una positiva: \\({{n}}\\cdot{{q}}={{risposta}}\\) moli.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('n*y', 'Quelle sono le moli di atomi di ossigeno.'),
        ('n+q', 'Ogni anione chiede tante cariche positive quante ne porta: le moli si moltiplicano.'),
        ('q', 'Quelle sono le cariche di un solo anione.'),
        ('2*n*q', 'Ogni ione sodio porta una sola carica positiva.'),
    ],
)

m(
    'pc06-formule',
    'formule dei composti ionici',
    [k('formule e nomi'), k('ioni poliatomici')],
    'media',
    100,
    [v('a', 1, 3), v('b', 1, 3), v('y', 2, 4), v('ctx', 1, 4)],
    [
        'abs(a-b)',
        'abs(y*a-y*b)',
        'abs(y*a-a)',
        'abs(y*a-(y+1)*a)',
        'abs(y*a-y-a)',
        'abs(y*b-a)',
        'abs(y*b-(y+1)*a)',
        'abs(y*b-y-a)',
        'abs(a-y-a)',
        'abs((y+1)*a-y-a)',
    ],
    'y*a',
    'risposta-y*a',
    'Il catione \\(\\mathrm{M^{{{a}}+}}\\) e l’anione \\(\\mathrm{XO_{{{y}}}^{{{b}}-}}\\) formano un composto neutro (esercizio \\({{ctx}}\\)). Quanti atomi di ossigeno ci sono nella sua unità di formula minima?',
    'Per la neutralità servono tante cariche positive quante negative: l’unità di formula contiene \\({{b}}\\) cationi e \\({{a}}\\) anioni, ciascuno con \\({{y}}\\) atomi di ossigeno, quindi \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('y*b', 'Gli indici sono scambiati: gli anioni sono tanti quanta la carica del catione.'),
        ('a', 'Quelli sono gli anioni dell’unità di formula; ognuno porta più atomi di ossigeno.'),
        ('(y+1)*a', 'Quelli sono tutti gli atomi degli anioni, compreso l’elemento X.'),
        ('y+a', 'Gli atomi di ossigeno di un anione vanno moltiplicati per il numero degli anioni.'),
    ],
)

m(
    'pc06-coulomb',
    'legge di Coulomb',
    [k('legge di Coulomb')],
    'media',
    90,
    [v('c1', 1, 3), v('c2', 1, 3), v('d', 2, 4)],
    [
        'abs(c1*c2*d-c1*c2*d*d)',
        'abs(c1*c2-c1*c2*d)',
        'abs((c1+c2)*d*d-c1*c2*d*d)',
        'abs((c1+c2)*d*d-c1*c2*d)',
        'abs((c1+c2)*d*d-c1*c2)',
    ],
    'c1*c2*d*d',
    'risposta-c1*c2*d*d',
    'Due ioni si attraggono. Le loro cariche diventano \\({{c1}}\\) e \\({{c2}}\\) volte più grandi e la distanza \\({{d}}\\) volte più piccola. Di quante volte cresce la forza?',
    'La forza di Coulomb va come il prodotto delle cariche diviso il quadrato della distanza: \\({{c1}}\\cdot{{c2}}\\cdot{{d}}^2={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('c1*c2*d', 'La distanza entra al quadrato.'),
        ('c1*c2', 'Anche la distanza cambia la forza.'),
        ('(c1+c2)*d*d', 'Le cariche si moltiplicano.'),
        ('c1*c2*d*d*d', 'La distanza entra al quadrato, senza il cubo.'),
    ],
)

m(
    'pc06-cella',
    'cella elementare',
    [k('reticolo cristallino')],
    'media',
    100,
    [vs('f', [2, 4, 6]), vs('e', [0, 4, 8, 12]), v('i', 0, 4), v('ctx', 1, 2)],
    ['abs(f)'],
    '1+f/2+e/4+i',
    'risposta-1-f/2-e/4-i',
    'Una cella cubica ha un atomo su ciascuno degli 8 vertici, \\({{f}}\\) atomi sulle facce, \\({{e}}\\) sugli spigoli e \\({{i}}\\) all’interno (disegno \\({{ctx}}\\)). Quanti atomi appartengono alla cella?',
    'Un vertice è condiviso da 8 celle, una faccia da 2, uno spigolo da 4: \\(8\\cdot\\tfrac18+{{f}}\\cdot\\tfrac12+{{e}}\\cdot\\tfrac14+{{i}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('8+f+e+i', 'Gli atomi su vertici, facce e spigoli sono condivisi con le celle vicine.'),
        ('1+f+e/4+i', 'Ogni atomo su una faccia è condiviso da due celle.'),
        ('8+f/2+e/4+i', 'Ogni vertice è condiviso da otto celle, quindi gli otto vertici valgono un atomo.'),
        ('f/2+e/4+i', 'Gli otto vertici danno un atomo in tutto.'),
    ],
)

RAP = 'rp/rn'
NC = f'(4+2*min(1,max(0,({RAP}-0.414)*1000))+2*min(1,max(0,({RAP}-0.732)*1000)))'

m(
    'pc06-coordinazione',
    'numero di coordinazione',
    [k('numero di coordinazione'), k('carica e raggio')],
    'media',
    100,
    [vs('rp', [60, 68, 72, 76, 95, 100, 102, 116, 133, 138, 152, 167, 174]), vs('rn', [133, 140, 181, 184, 196, 220])],
    [f'abs({RAP}-0.414)*1000', f'abs({RAP}-0.732)*1000', f'max(0,1.0-{RAP})'],
    NC,
    f'risposta-{NC}',
    'In un solido ionico il catione ha raggio di \\({{rp}}\\) picometri e l’anione di \\({{rn}}\\). Quale numero di coordinazione prevede il rapporto fra i raggi, con le soglie 0,414 e 0,732?',
    'Il rapporto vale \\({{rp}}/{{rn}}\\): sotto 0,414 il catione ha posto per 4 anioni attorno, fra 0,414 e 0,732 per 6, oltre 0,732 per 8. Qui ne ha \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (f'{NC}+2-6*min(1,max(0,{NC}-7))', 'Il rapporto fra i raggi cade in un’altra fascia.'),
        (f'{NC}-2+6*min(1,max(0,5-{NC}))', 'Il rapporto fra i raggi cade in un’altra fascia.'),
        ('12', 'Dodici vicini si trovano negli impaccamenti compatti di atomi uguali.'),
        ('3', 'Tre vicini darebbero una coordinazione triangolare, rara nei solidi ionici.'),
    ],
)

m(
    'pc06-densita',
    'densità dalla cella elementare',
    [k('densità dalla cella')],
    'alta',
    130,
    [vs('Z', [1, 2, 4, 8]), v('M', 40, 200, 4), vs('V', [83, 166, 332, 664])],
    ['abs(Z-1)', 'min(1,max(0,Z*M*1.66/V-1))', 'min(1,max(0,10-Z*M*1.66/V))'],
    'Z*M*1.66/V',
    'risposta*V-Z*M*1.66',
    'Una cella elementare contiene \\({{Z}}\\) unità di formula di massa \\({{M}}\\ \\mathrm{u}\\) e ha volume \\({{V}}\\cdot10^{-24}\\ \\mathrm{cm^3}\\). Quanto vale la densità del cristallo, con \\(1\\ \\mathrm{u}=1{,}66\\cdot10^{-24}\\ \\mathrm{g}\\)?',
    'La cella pesa \\({{Z}}\\cdot{{M}}\\cdot1{,}66\\cdot10^{-24}\\) grammi; divisa per il volume dà \\({{risposta}}\\) grammi al centimetro cubo.',
    format='\\({{valore}}\\ \\mathrm{g/cm^3}\\)',
    distractors=[
        ('M*1.66/V', 'La cella contiene più di un’unità di formula.'),
        (
            'Z*M*0.166/V',
            'Un’unità di massa atomica vale \\(1{,}66\\cdot10^{-24}\\) grammi: l’esponente è sbagliato di uno.',
        ),
        ('Z*M*16.6/V', 'Un’unità di massa atomica vale \\(1{,}66\\cdot10^{-24}\\) grammi, senza il fattore dieci.'),
        ('2*Z*M*1.66/V', 'La massa della cella si divide per il volume, una volta.'),
    ],
)

m(
    'pc06-born-haber',
    'ciclo di Born e Haber',
    [k('ciclo di Born'), k('energia reticolare')],
    'alta',
    150,
    [
        v('sub', 80, 160, 10),
        v('ie', 420, 520, 10),
        v('hd', 80, 130, 10),
        v('ea', 300, 360, 10),
        v('hf', -450, -300, 25),
    ],
    ['abs(hf)'],
    'sub+ie+hd-ea-hf',
    'risposta-sub-ie-hd+ea+hf',
    'Per un alogenuro alcalino valgono, in kilojoule alla mole: sublimazione del metallo \\({{sub}}\\), prima ionizzazione \\({{ie}}\\), metà della dissociazione dell’alogeno \\({{hd}}\\), affinità elettronica \\({{ea}}\\) liberati, entalpia di formazione del solido \\({{hf}}\\). Quanto vale l’energia reticolare, cioè l’energia per separare il solido in ioni gassosi?',
    'Il ciclo di Born e Haber chiude il bilancio: \\(U={{sub}}+{{ie}}+{{hd}}-{{ea}}-({{hf}})={{risposta}}\\) kilojoule alla mole.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('sub+ie+hd-ea+hf', 'L’entalpia di formazione entra con il segno cambiato.'),
        ('sub+ie+hd+ea-hf', 'L’affinità elettronica è energia liberata e va tolta.'),
        ('sub+ie+2*hd-ea-hf', 'Serve un solo atomo di alogeno, quindi metà della dissociazione.'),
        ('ie-ea-hf', 'Anche sublimazione e dissociazione stanno nel ciclo.'),
    ],
)

m(
    'pc06-carica-raggio',
    'carica e raggio degli ioni',
    [k('carica e raggio'), k('energia reticolare')],
    'media',
    100,
    [v('z1', 1, 3), v('z2', 1, 3), vs('d1', [200, 240, 250, 300, 400]), vs('f', [0.4, 0.5, 0.8, 1.25, 2, 2.5])],
    ['abs(z1*z2-1)', 'abs(z1*z2-z1-z2)'],
    'z1*z2*f',
    'risposta-z1*z2*f',
    'Il sale A ha ioni di cariche \\({{z1}}\\) e \\({{z2}}\\) a distanza \\({{d1}}\\) picometri; il sale B ha ioni di carica unitaria a distanza \\({{d1*f}}\\). Quante volte l’energia reticolare di A supera quella di B, se segue la legge di Coulomb?',
    'L’energia reticolare va come il prodotto delle cariche diviso la distanza fra gli ioni: \\({{z1}}\\cdot{{z2}}\\cdot{{d1*f}}/{{d1}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('z1*z2', 'Anche la distanza fra gli ioni cambia l’energia.'),
        ('z1+z2', 'Le cariche si moltiplicano.'),
        ('z1*z2/f', 'L’energia diminuisce quando la distanza cresce.'),
        ('z1*z2*z1*z2*f', 'Le cariche entrano una volta ciascuna, senza quadrati.'),
    ],
)

m(
    'pc06-born-lande',
    'equazione di Born e Landé',
    [k('Madelung')],
    'alta',
    110,
    [v('A', 800, 1200, 40), vs('n', [4, 5, 8, 10, 20, 25])],
    ['abs(A)'],
    'A*(1-1/n)',
    'risposta-A*(1-1/n)',
    'Nell’equazione di Born e Landé il termine coulombiano, con la costante di Madelung, vale \\({{A}}\\) kilojoule alla mole, e l’esponente di Born vale \\({{n}}\\). Quanto vale l’energia reticolare, \\(U=A(1-1/n)\\)?',
    'La repulsione fra le nuvole elettroniche toglie la frazione \\(1/{{n}}\\): \\({{A}}\\cdot(1-1/{{n}})={{risposta}}\\) kilojoule alla mole.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('A', 'Quello è il solo termine coulombiano, senza la repulsione.'),
        ('A/n', 'Quella è la parte tolta dalla repulsione.'),
        ('A*(1+1/n)', 'La repulsione abbassa l’energia reticolare.'),
        ('A*(1-2/n)', 'La repulsione toglie la frazione \\(1/n\\), una volta.'),
    ],
    avanzato=True,
)

m(
    'pc06-stechiometria',
    'stechiometria dei composti ionici',
    [k('stechiometria dei composti ionici')],
    'base',
    80,
    [vs('n', [0.5, 1, 1.5, 2, 2.5, 3, 4]), v('x', 1, 3), v('y', 1, 4)],
    ['abs(x-y)', 'abs(x*y-x-y)', 'abs(x*y-x)', 'abs(x*y-y)', 'abs(n-1)'],
    'n*(x+y)',
    'risposta-n*(x+y)',
    'Un composto ionico ha \\({{x}}\\) cationi e \\({{y}}\\) anioni per unità di formula. Quante moli di ioni si liberano sciogliendone \\({{n}}\\) moli in acqua?',
    'Ogni unità di formula libera \\({{x}}+{{y}}={{x+y}}\\) ioni: \\({{n}}\\cdot{{x+y}}={{risposta}}\\) moli.',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('n', 'Ogni unità di formula libera più di uno ione.'),
        ('n*x*y', 'Gli ioni di un’unità di formula si sommano.'),
        ('n*x', 'Quelle sono le sole moli di cationi.'),
        ('n*y', 'Quelle sono le sole moli di anioni.'),
    ],
)

m(
    'pc06-proprieta',
    'proprietà dei composti ionici',
    [k('proprietà dei composti ionici')],
    'base',
    70,
    [v('Tf', 600, 1200, 25), v('ctx', 1, 3)],
    ['abs(Tf)', 'abs(ctx)'],
    '1',
    '0',
    'Un cristallo ionico fonde a \\({{Tf}}\\) gradi Celsius e, colpito con un martello, si spezza in frammenti netti (campione \\({{ctx}}\\)). Perché si spezza invece di piegarsi?',
    'Uno scorrimento di mezzo passo reticolare mette di fronte ioni dello stesso segno, che si respingono: il cristallo si apre lungo un piano invece di deformarsi.',
    choices=[
        ('lo scorrimento affianca ioni dello stesso segno, che si respingono', None),
        (
            'i legami ionici sono più deboli di quelli metallici',
            'L’alto punto di fusione dice che i legami ionici sono forti.',
        ),
        ('il cristallo contiene molecole separate', 'Un solido ionico è un reticolo continuo di ioni, senza molecole.'),
        ('gli elettroni liberi si fermano', 'Nei solidi ionici gli elettroni sono legati agli ioni.'),
        ('il calore del colpo lo fonde', 'Il colpo è troppo breve per portarlo a \\({{Tf}}\\) gradi.'),
    ],
)

m(
    'pc06-conducibilita',
    'conducibilità',
    [k('conducibilità di sali fusi')],
    'base',
    70,
    [v('Tf', 600, 1000, 20), v('dT', 10, 100, 10)],
    ['abs(Tf)', 'abs(dT)'],
    '1',
    '0',
    'Un sale fonde a \\({{Tf}}\\) gradi Celsius. Lo si porta a \\({{Tf+dT}}\\) gradi e vi si immergono due elettrodi collegati a una lampadina. Che cosa succede?',
    'Sopra la temperatura di fusione gli ioni si muovono nel liquido e portano la corrente: la lampadina si accende. Il solido conduce poco, perché nel reticolo gli ioni stanno fermi.',
    choices=[
        ('la lampadina si accende, perché gli ioni si muovono nel liquido', None),
        (
            'la lampadina resta spenta, perché il sale è un isolante in ogni stato',
            'Il sale fuso conduce: gli ioni sono liberi di muoversi.',
        ),
        (
            'la lampadina si accende, perché gli elettroni si muovono fra gli ioni',
            'Nel sale fuso portano la corrente gli ioni, gli elettroni restano legati.',
        ),
        ('la lampadina resta spenta, perché il sale fuso evapora', 'Un sale fonde molto prima di bollire.'),
        ('la lampadina si accende soltanto dopo aver aggiunto acqua', 'Il sale fuso conduce anche senza acqua.'),
    ],
)

m(
    'pc06-carattere-ionico',
    'carattere ionico',
    [k('carattere ionico')],
    'media',
    90,
    [
        vs(
            'dx',
            [
                0.2,
                0.3,
                0.4,
                0.5,
                0.6,
                0.7,
                0.8,
                0.9,
                1.1,
                1.2,
                1.3,
                1.4,
                1.5,
                1.6,
                1.7,
                1.8,
                1.9,
                2.0,
                2.1,
                2.2,
                2.3,
                2.4,
                2.5,
                2.6,
                2.8,
                3.0,
                3.2,
            ],
        )
    ],
    ['abs(dx)'],
    '16*dx+3.5*dx*dx',
    'risposta-16*dx-3.5*dx*dx',
    'Due atomi legati differiscono di \\({{dx}}\\) in elettronegatività. Quale percentuale di carattere ionico stima la formula di Hannay e Smyth, \\(16\\Delta\\chi+3{,}5\\Delta\\chi^2\\)?',
    'Con \\(\\Delta\\chi={{dx}}\\) la formula dà \\(16\\cdot{{dx}}+3{,}5\\cdot{{dx}}^2={{risposta}}\\%\\): più grande la differenza, più il legame somiglia a un legame ionico.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('16*dx', 'Manca il termine quadratico.'),
        ('3.5*dx*dx', 'Manca il termine lineare.'),
        ('19.5*dx', 'Il secondo termine va con il quadrato della differenza.'),
        ('100-16*dx-3.5*dx*dx', 'Quella è la parte covalente del legame; si chiede la parte ionica.'),
    ],
)

m(
    'pc06-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('stechiometria dei composti ionici')],
    'media',
    100,
    [vs('c', [1, 2, 3, 5, 6, 8]), v('e', -3, 2), vs('M', [58.5, 74.6, 101.1, 119])],
    ['abs(c)'],
    'floor(log10(c*pow(10,e)/M*6.02e23))',
    'risposta-floor(log10(c*pow(10,e)/M*6.02e23))',
    'Un cristallo di sale di massa molare \\({{M}}\\ \\mathrm{g/mol}\\) pesa \\({{c}}\\cdot10^{{{e}}}\\) grammi. Qual è l’ordine di grandezza del numero di unità di formula che contiene?',
    'Le moli sono \\({{c}}\\cdot10^{{{e}}}/{{M}}\\); per \\(6{,}02\\cdot10^{23}\\) danno un numero dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(c*pow(10,e)/M*6.02e23))+1', 'La massa molare divide la massa del cristallo.'),
        ('floor(log10(c*pow(10,e)/M*6.02e23))+2', 'La massa molare divide la massa del cristallo.'),
        ('floor(log10(c*pow(10,e)/M*6.02e23))-1', 'Il conto va rifatto con la massa e la massa molare date.'),
        ('e', 'Quello è l’esponente della massa, prima di passare alle unità di formula.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-06')
