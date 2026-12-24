# Banca di chemistry-20 «Perturbazioni dell’equilibrio» (2.4.0).
# L'equazione di van 't Hoff, con esponenziali e logaritmi, è avanzata.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-20')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-20', 69, 'Chimica', 'base', 'Perturbazioni dell’equilibrio · modelli parametrici')
m = B.modello


def e(x):
    return f'(1-min(1,abs({x})))'


def sci(x='valore', d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pc20-aggiunta',
    'aggiunta di un reagente',
    [k('principio di Le Chatelier'), k('aggiunta di un reagente'), k('perturbazione')],
    'base',
    70,
    [v('n', 0.1, 2.0, 0.1), v('P', 100, 300, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Un reattore contiene all’equilibrio azoto, idrogeno e ammoniaca, \\(\\mathrm{N_2}+3\\,\\mathrm{H_2}\\rightleftharpoons2\\,\\mathrm{NH_3}\\), a \\({{P}}\\ \\mathrm{atm}\\). Si aggiungono \\({{n}}\\ \\mathrm{mol}\\) di azoto a temperatura e volume costanti. Che cosa accade?',
    'L’aggiunta di un reagente rende \\(Q<K\\): la reazione procede verso destra, consuma parte dell’azoto aggiunto e forma ammoniaca, attenuando la perturbazione senza annullarla.',
    choices=[
        ('si forma altra ammoniaca, e l’azoto aggiunto si consuma in parte', None),
        ('si decompone ammoniaca, per compensare', 'Un reagente in più sposta l’equilibrio verso i prodotti.'),
        ('l’azoto aggiunto si consuma tutto', 'L’equilibrio attenua la perturbazione senza annullarla.'),
        ('la costante di equilibrio aumenta', 'A temperatura costante la costante resta la stessa: cambia \\(Q\\).'),
        ('nulla, perché l’azoto è in eccesso', 'Ogni aggiunta di un reagente gassoso cambia \\(Q\\).'),
    ],
)

m(
    'pc20-nuovo-equilibrio',
    'nuovo equilibrio dopo un’aggiunta',
    [k('aggiunta di un reagente'), k('costante di equilibrio'), k('quoziente di reazione')],
    'media',
    120,
    [vs('K', [0.5, 1, 2, 3, 4]), v('a', 0.1, 0.5, 0.05), v('d', 0.05, 0.5, 0.05)],
    ['abs(d)'],
    'K*(a+K*a+d)/(1+K)',
    'risposta*(1+K)-K*(a+K*a+d)',
    'Per l’isomerizzazione \\(\\mathrm A\\rightleftharpoons\\mathrm B\\), con \\(K={{K}}\\), all’equilibrio \\([\\mathrm A]={{a}}\\ \\mathrm M\\) e \\([\\mathrm B]={{K*a}}\\ \\mathrm M\\). Si aggiunge A, portandone subito la concentrazione a \\({{a+d}}\\ \\mathrm M\\). Quanto vale \\([\\mathrm B]\\) al nuovo equilibrio?',
    'La somma delle concentrazioni, \\({{a+K*a+d}}\\ \\mathrm M\\), si conserva e si ripartisce di nuovo con \\([\\mathrm B]/[\\mathrm A]={{K}}\\): \\([\\mathrm B]={{K}}\\cdot{{a+K*a+d}}/(1+{{K}})\\simeq{{risposta|3}}\\ \\mathrm M\\).',
    format='\\({{valore|3}}\\ \\mathrm M\\)',
    distractors=[
        ('K*a', 'Quella è la concentrazione prima dell’aggiunta: l’equilibrio si sposta.'),
        ('K*(a+d)', 'Una parte di A si trasforma in B, e A diminuisce rispetto a \\({{a+d}}\\).'),
        ('K*a+d', 'Soltanto una parte di A aggiunto si trasforma in B.'),
        ('(a+K*a+d)/(1+K)', 'Quella è la concentrazione di A al nuovo equilibrio.'),
    ],
)

m(
    'pc20-quoziente',
    'quoziente dopo una perturbazione',
    [k('quoziente di reazione'), k('perturbazione')],
    'media',
    100,
    [vs('c1', [0.02, 0.03, 0.033, 0.04, 0.05]), vs('c2', [0.01, 0.012, 0.014, 0.016]), v('dd', 0.002, 0.02, 0.002)],
    ['abs(dd)'],
    '(c2+dd)*(c2+dd)/c1',
    'risposta*c1-(c2+dd)*(c2+dd)',
    'Una miscela all’equilibrio di \\(\\mathrm{N_2O_4}\\rightleftharpoons2\\,\\mathrm{NO_2}\\) ha \\([\\mathrm{N_2O_4}]={{c1}}\\ \\mathrm M\\) e \\([\\mathrm{NO_2}]={{c2}}\\ \\mathrm M\\). Si aggiunge diossido di azoto portandolo a \\({{c2+dd}}\\ \\mathrm M\\). Quanto vale il quoziente subito dopo l’aggiunta?',
    'Si usano le concentrazioni del momento: \\(Q={{c2+dd}}^2/{{c1}}\\simeq'
    + sci('risposta')
    + '\\), maggiore della costante \\('
    + sci('c2*c2/c1')
    + '\\): la reazione procede verso sinistra.',
    format='\\(' + sci() + '\\)',
    distractors=[
        ('c2*c2/c1', 'Quella è la costante, calcolata prima dell’aggiunta.'),
        ('(c2+dd)/c1', 'La concentrazione di \\(\\mathrm{NO_2}\\) va elevata al quadrato.'),
        ('c1/((c2+dd)*(c2+dd))', 'Il prodotto sta al numeratore.'),
        ('(c2*c2+dd)/c1', 'Si eleva al quadrato la nuova concentrazione.'),
    ],
)

m(
    'pc20-sottrazione',
    'sottrazione continua del prodotto',
    [k('sottrazione di un prodotto'), k('sottrazione continua')],
    'base',
    70,
    [v('T', 60, 120, 5), v('ctx', 1, 2)],
    ['abs(T)'],
    '1',
    '0',
    'In un’esterificazione, \\(\\text{acido}+\\text{alcol}\\rightleftharpoons\\text{estere}+\\text{acqua}\\), l’estere viene distillato via appena si forma, a \\({{T}}\\ ^\\circ\\mathrm{C}\\) (esempio \\({{ctx}}\\)). Che cosa ottiene questa scelta?',
    'Togliendo continuamente un prodotto il quoziente resta sempre minore della costante: la reazione continua verso destra fino a consumare i reagenti.',
    choices=[
        ('la reazione procede fino a consumare quasi tutti i reagenti', None),
        ('la costante di equilibrio aumenta', 'La costante dipende soltanto dalla temperatura.'),
        (
            'la reazione si ferma, perché manca l’estere',
            'Senza prodotto il quoziente resta minore della costante, e la reazione prosegue.',
        ),
        ('si forma altro acido', 'Togliere un prodotto sposta l’equilibrio verso i prodotti.'),
        ('l’acqua si trasforma in estere', 'L’acqua è un prodotto, insieme all’estere.'),
    ],
)

m(
    'pc20-ione-comune',
    'effetto dello ione comune',
    [k('effetto dello ione comune')],
    'base',
    70,
    [v('c', 0.05, 1.0, 0.05), v('cs', 0.05, 1.0, 0.05)],
    ['abs(c)'],
    '1',
    '0',
    'A una soluzione \\({{c}}\\ \\mathrm M\\) di acido acetico, in equilibrio secondo \\(\\mathrm{CH_3COOH}\\rightleftharpoons\\mathrm{H^+}+\\mathrm{CH_3COO^-}\\), si aggiunge acetato di sodio fino a \\({{cs}}\\ \\mathrm M\\). Che cosa accade alla dissociazione dell’acido?',
    'Lo ione acetato è comune all’equilibrio: aggiungerlo rende \\(Q>K\\), e la dissociazione arretra. La concentrazione di ioni idrogeno diminuisce.',
    choices=[
        ('diminuisce, perché lo ione acetato è un prodotto dell’equilibrio', None),
        (
            'aumenta, perché c’è più sale in soluzione',
            'Lo ione acetato aggiunto sposta l’equilibrio verso l’acido indissociato.',
        ),
        (
            'resta la stessa, perché la costante è fissa',
            'La costante resta la stessa, ma la posizione dell’equilibrio si sposta.',
        ),
        ('diventa completa', 'Lo ione comune riduce la dissociazione.'),
        ('l’acetato di sodio non si scioglie', 'Il sale si scioglie e libera ioni acetato.'),
    ],
)

m(
    'pc20-compressione',
    'variazione di volume',
    [k('variazione di volume'), k('costante in pressione')],
    'media',
    100,
    [vs('f', [2, 3, 4]), vs('dn', [-3, -2]), v('ctx', 1, 4)],
    ['abs(dn)'],
    'pow(f,dn)',
    'risposta-pow(f,dn)',
    'Un equilibrio fra gas ha \\(\\Delta n={{dn}}\\) (esempio \\({{ctx}}\\)). Il volume viene ridotto di \\({{f}}\\) volte a temperatura costante, e tutte le pressioni parziali si moltiplicano per \\({{f}}\\). Quanto vale \\(Q_p/K_p\\) subito dopo la compressione?',
    'Ogni pressione si moltiplica per \\({{f}}\\), e il quoziente per \\({{f}}^{\\Delta n}\\): \\(Q/K={{frac(round(risposta*20736),20736)}}\\). Se è minore di uno la reazione procede verso i prodotti, il lato con meno molecole di gas; se è maggiore, verso i reagenti.',
    format='\\({{frac(round(valore*20736),20736)}}\\)',
    distractors=[
        ('pow(f,-dn)', 'L’esponente è \\(\\Delta n\\), con il suo segno.'),
        ('1', 'Il quoziente cambia quando \\(\\Delta n\\) è diverso da zero.'),
        ('pow(f,dn-1)', 'L’esponente è \\(\\Delta n\\).'),
        ('pow(f,dn+1)', 'L’esponente è \\(\\Delta n\\).'),
    ],
)

m(
    'pc20-dissociazione',
    'variazione di pressione totale',
    [k('variazione di pressione totale')],
    'media',
    110,
    [vs('Kp', [0.148, 0.5, 0.88, 1.5, 3.0]), vs('P', [0.1, 0.25, 0.5, 1, 2, 5, 10])],
    ['abs(P)'],
    'sqrt(Kp/(Kp+4*P))',
    'risposta*risposta*(Kp+4*P)-Kp',
    'Per la dissociazione \\(\\mathrm{N_2O_4}\\rightleftharpoons2\\,\\mathrm{NO_2}\\), con \\(K_p={{Kp}}\\), la frazione dissociata alla pressione totale \\(P\\) vale \\(\\alpha=\\sqrt{K_p/(K_p+4P)}\\). Quanto vale a \\({{P}}\\ \\mathrm{bar}\\)?',
    'Si sostituisce: \\(\\alpha=\\sqrt{{{Kp}}/({{Kp}}+4\\cdot{{P}})}\\simeq{{risposta|3}}\\). Una pressione più alta riduce la dissociazione, che aumenta le molecole di gas.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('Kp/(Kp+4*P)', 'Va estratta la radice quadrata.'),
        ('sqrt(Kp/(Kp+P))', 'Nella formula compare \\(4P\\).'),
        ('sqrt(Kp/(4*P))', 'Al denominatore c’è \\(K_p+4P\\).'),
        ('1-sqrt(Kp/(Kp+4*P))', 'Quella è la frazione non dissociata.'),
    ],
)

m(
    'pc20-inerte-volume',
    'gas inerte a volume costante',
    [k('gas inerte a volume costante')],
    'media',
    70,
    [v('n', 0.1, 2.0, 0.1), v('ctx', 1, 2)],
    ['abs(n)'],
    '1',
    '0',
    'A un equilibrio fra gas con \\(\\Delta n\\neq0\\), in un recipiente rigido, si aggiungono \\({{n}}\\ \\mathrm{mol}\\) di argon (esempio \\({{ctx}}\\)). Che cosa accade?',
    'A volume costante l’argon aumenta la pressione totale ma lascia invariate le pressioni parziali dei gas che reagiscono: \\(Q\\) resta uguale a \\(K\\), e l’equilibrio resta dov’era.',
    choices=[
        ('l’equilibrio resta dov’era', None),
        (
            'si sposta verso il lato con meno molecole di gas',
            'Le pressioni parziali dei gas che reagiscono restano le stesse.',
        ),
        ('si sposta verso il lato con più molecole di gas', 'Quello accade aggiungendo il gas a pressione costante.'),
        ('la costante di equilibrio diminuisce', 'La costante dipende soltanto dalla temperatura.'),
        ('l’argon reagisce con i prodotti', 'L’argon è inerte e resta fuori dalla reazione.'),
    ],
)

m(
    'pc20-inerte-pressione',
    'gas inerte a pressione costante',
    [k('gas inerte a pressione costante')],
    'media',
    70,
    [v('n', 0.1, 2.0, 0.1), v('ctx', 1, 2)],
    ['abs(n)'],
    '1',
    '0',
    'A un equilibrio fra gas, \\(\\mathrm{N_2O_4}\\rightleftharpoons2\\,\\mathrm{NO_2}\\), si aggiungono \\({{n}}\\ \\mathrm{mol}\\) di argon mantenendo costante la pressione totale (esempio \\({{ctx}}\\)). Che cosa accade?',
    'Per tenere costante la pressione il volume cresce, e le pressioni parziali dei gas che reagiscono diminuiscono: come in un’espansione, l’equilibrio si sposta verso il lato con più molecole di gas, il diossido di azoto.',
    choices=[
        ('si forma altro diossido di azoto', None),
        ('l’equilibrio resta dov’era', 'Quello accade aggiungendo il gas inerte a volume costante.'),
        (
            'si forma altro tetrossido di diazoto',
            'Le pressioni parziali diminuiscono, e si favorisce il lato con più molecole.',
        ),
        ('la costante di equilibrio aumenta', 'La costante dipende soltanto dalla temperatura.'),
        ('l’argon si lega al diossido di azoto', 'L’argon è inerte e resta fuori dalla reazione.'),
    ],
)

m(
    'pc20-esotermica',
    'reazione esotermica',
    [k('reazione esotermica'), k('entalpia standard di reazione')],
    'base',
    70,
    [v('dH', 20, 200, 10), v('T1', 300, 500, 50), v('dT', 50, 200, 50)],
    ['abs(dH)'],
    '1',
    '0',
    'Una reazione all’equilibrio ha \\(\\Delta H^\\circ=-{{dH}}\\ \\mathrm{kJ}\\). La temperatura passa da \\({{T1}}\\) a \\({{T1+dT}}\\ \\mathrm K\\). Che cosa accade alla costante di equilibrio?',
    'In una reazione esotermica il calore è un prodotto: scaldare equivale ad aggiungere un prodotto, e la costante diminuisce. L’equilibrio si sposta verso i reagenti.',
    choices=[
        ('diminuisce, e l’equilibrio si sposta verso i reagenti', None),
        ('aumenta, e l’equilibrio si sposta verso i prodotti', 'Accade con una reazione endotermica.'),
        ('resta la stessa, perché è una costante', 'La costante di equilibrio cambia con la temperatura.'),
        (
            'diminuisce, e l’equilibrio si sposta verso i prodotti',
            'Una costante minore significa meno prodotti all’equilibrio.',
        ),
        ('diventa negativa', 'Una costante di equilibrio è sempre positiva.'),
    ],
)

m(
    'pc20-endotermica',
    'reazione endotermica',
    [k('reazione endotermica')],
    'base',
    70,
    [v('t1', 0, 20, 5), v('t2', 40, 90, 10)],
    ['abs(t2)'],
    '1',
    '0',
    'Un’ampolla sigillata contiene tetrossido di diazoto, incolore, e diossido di azoto, bruno, in equilibrio; la dissociazione \\(\\mathrm{N_2O_4}\\rightleftharpoons2\\,\\mathrm{NO_2}\\) è endotermica. L’ampolla passa da \\({{t1}}\\) a \\({{t2}}\\ ^\\circ\\mathrm{C}\\). Che cosa si osserva?',
    'In una reazione endotermica la costante cresce con la temperatura: si forma altro diossido, e il colore bruno si intensifica.',
    choices=[
        ('il colore bruno si intensifica', None),
        ('il gas diventa incolore', 'Scaldando una reazione endotermica si formano altri prodotti.'),
        ('il colore resta lo stesso', 'La costante cambia con la temperatura.'),
        ('il gas condensa', 'Scaldando il gas si espande, senza condensare.'),
        ('il colore diventa verde', 'Il diossido di azoto è bruno-rossastro.'),
    ],
)

m(
    'pc20-van-t-hoff',
    'equazione di van ’t Hoff',
    [k("van 't Hoff"), k('entalpia standard di reazione')],
    'alta',
    130,
    [vs('K1', [0.148, 0.5, 1.0, 2.0, 10.0]), v('dH', -100, 100, 10), v('T1', 290, 310, 10), v('dT', 10, 50, 5)],
    ['abs(dH)'],
    'K1*exp(-dH*1000/8.314*(1/(T1+dT)-1/T1))',
    'risposta/(K1*exp(-dH*1000/8.314*(1/(T1+dT)-1/T1)))-1',
    'Una reazione ha \\(K={{K1}}\\) a \\({{T1}}\\ \\mathrm K\\) e \\(\\Delta H^\\circ={{dH}}\\ \\mathrm{kJ}\\). Quanto vale la costante a \\({{T1+dT}}\\ \\mathrm K\\), supponendo costante \\(\\Delta H^\\circ\\)?',
    'Con l’equazione di van ’t Hoff, \\(\\ln(K_2/K_1)=-\\tfrac{\\Delta H^\\circ}{R}\\left(\\tfrac1{T_2}-\\tfrac1{T_1}\\right)\\), si ottiene \\(K_2\\simeq'
    + sci('risposta')
    + '\\).',
    format='\\(' + sci() + '\\)',
    distractors=[
        (
            'K1*exp(dH*1000/8.314*(1/(T1+dT)-1/T1))',
            'Il segno meno conta: una reazione endotermica ha costante crescente con la temperatura.',
        ),
        ('K1', 'La costante cambia con la temperatura.'),
        ('K1*exp(-dH/8.314*(1/(T1+dT)-1/T1))', 'L’entalpia va in joule.'),
        ('K1*(T1+dT)/T1', 'La dipendenza dalla temperatura è esponenziale.'),
    ],
    avanzato=True,
)

m(
    'pc20-van-t-hoff-pendenza',
    'entalpia dal grafico di van ’t Hoff',
    [k("van 't Hoff"), k('entalpia standard di reazione')],
    'alta',
    110,
    [v('s', -15.0, 15.0, 0.5)],
    ['abs(s)'],
    '-s*8.314',
    'risposta+s*8.314',
    'In un grafico di van ’t Hoff, con \\(\\ln K\\) in ordinata e \\(1/T\\) in ascissa, la retta ha pendenza \\({{s}}\\cdot10^3\\ \\mathrm K\\). Quanto vale \\(\\Delta H^\\circ\\)?',
    'La pendenza vale \\(-\\Delta H^\\circ/R\\): \\(\\Delta H^\\circ=-({{s}}\\cdot10^3)\\cdot8{,}314\\ \\mathrm J\\simeq{{risposta|1}}\\ \\mathrm{kJ}\\). Una pendenza positiva indica una reazione esotermica.',
    format='\\({{valore|1}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('s*8.314', 'La pendenza vale \\(-\\Delta H^\\circ/R\\): il segno si inverte.'),
        ('-s/8.314', 'La pendenza va moltiplicata per R.'),
        ('-s*8.314*1000', 'Il risultato in joule va portato in kilojoule.'),
        ('-s*0.08314', 'Con la pendenza in kelvin si usa \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\).'),
    ],
    avanzato=True,
)

VALS = [(300, 4.34e-3), (400, 1.64e-4), (450, 4.51e-5), (500, 1.45e-5), (550, 5.38e-6), (600, 2.25e-6)]


def scelta(var, idx):
    return '(' + '+'.join(f'{val[idx]}*{e(f"{var}-{n}")}' for n, val in enumerate(VALS)) + ')'


KA, TA, KB, TB = scelta('i', 1), scelta('i', 0), scelta('j', 1), scelta('j', 0)
m(
    'pc20-ammoniaca',
    'costante e temperatura nella sintesi dell’ammoniaca',
    [k('Haber'), k('costante in pressione'), k('reazione esotermica')],
    'media',
    90,
    [v('i', 0, 4), v('j', 1, 5), v('ctx', 1, 2)],
    ['max(0,j-i)'],
    f'{KA}/{KB}',
    f'risposta*{KB}-{KA}',
    'La costante \\(K_p\\) della sintesi dell’ammoniaca, con le pressioni in atmosfere, vale \\('
    + sci(KA)
    + '\\) a \\('
    + '{{'
    + TA
    + '}}'
    + '\\ ^\\circ\\mathrm{C}\\) e \\('
    + sci(KB)
    + '\\) a \\('
    + '{{'
    + TB
    + '}}'
    + '\\ ^\\circ\\mathrm{C}\\) (esempio \\({{ctx}}\\)). Di quante volte diminuisce?',
    'Il rapporto vale \\({{risposta|1}}\\): la reazione è esotermica, e scaldando la costante diminuisce.',
    format='\\({{valore|1}}\\)',
    distractors=[
        (f'log10({KA}/{KB})', 'Quello è il logaritmo decimale del rapporto.'),
        (f'{KA}/{KB}/10', 'Il conto va rifatto con le potenze di dieci.'),
        (f'{KA}/{KB}*10', 'Il conto va rifatto con le potenze di dieci.'),
        (f'({TB}-{TA})/10', 'Si chiede il rapporto fra le costanti.'),
    ],
)

m(
    'pc20-catalizzatore',
    'catalizzatore ed equilibrio',
    [k('catalizzatore')],
    'base',
    70,
    [v('t', 300, 500, 25), v('ctx', 1, 3)],
    ['abs(t)'],
    '1',
    '0',
    'Nella sintesi dell’ammoniaca a \\({{t}}\\ ^\\circ\\mathrm{C}\\) (esempio \\({{ctx}}\\)) si usa un catalizzatore a base di ferro. Che effetto ha sull’equilibrio?',
    'Il catalizzatore abbassa nella stessa misura le barriere della reazione diretta e di quella inversa: l’equilibrio si raggiunge prima, nella stessa posizione.',
    choices=[
        ('l’equilibrio si raggiunge prima, nella stessa posizione', None),
        ('l’equilibrio si sposta verso l’ammoniaca', 'Il catalizzatore accelera allo stesso modo le due reazioni.'),
        ('la costante di equilibrio aumenta', 'La costante dipende soltanto dalla temperatura.'),
        ('il catalizzatore si consuma formando ammoniaca', 'Il catalizzatore viene rigenerato.'),
        ('la reazione diventa endotermica', 'Il catalizzatore lascia invariato \\(\\Delta H\\).'),
    ],
)

m(
    'pc20-compromesso',
    'compromesso fra resa e velocità',
    [k('compromesso'), k('condizioni di lavoro')],
    'media',
    80,
    [v('t', 400, 500, 10), v('P', 150, 300, 10)],
    ['abs(P)'],
    '1',
    '0',
    'Gli impianti di sintesi dell’ammoniaca lavorano a circa \\({{t}}\\ ^\\circ\\mathrm{C}\\) e \\({{P}}\\ \\mathrm{atm}\\). Perché la temperatura non è più bassa, dato che la reazione è esotermica?',
    'A temperatura più bassa la costante sarebbe più grande, ma la reazione troppo lenta anche con il catalizzatore: la temperatura scelta è un compromesso fra resa all’equilibrio e velocità.',
    choices=[
        ('a temperatura più bassa la reazione sarebbe troppo lenta', None),
        (
            'a temperatura più bassa la costante sarebbe più piccola',
            'Per una reazione esotermica la costante cresce raffreddando.',
        ),
        ('a temperatura più bassa l’ammoniaca si decomporrebbe', 'Raffreddando l’equilibrio favorisce l’ammoniaca.'),
        ('a temperatura più bassa il catalizzatore fonderebbe', 'Il ferro fonde sopra i 1500 gradi.'),
        (
            'a temperatura più bassa servirebbe una pressione minore',
            'La pressione serve a spostare l’equilibrio verso l’ammoniaca.',
        ),
    ],
)

m(
    'pc20-ricircolo',
    'processo Haber-Bosch',
    [k('Haber'), k('condizioni di lavoro')],
    'media',
    90,
    [v('X', 10, 30, 1), v('ctx', 1, 2)],
    ['abs(X)'],
    '100/X',
    'risposta*X-100',
    'Nel ciclo di sintesi dell’ammoniaca un singolo passaggio nel reattore converte il \\({{X}}\\%\\) dei gas; l’ammoniaca condensa e i gas non reagiti tornano al reattore (esempio \\({{ctx}}\\)). Quante volte, in media, una molecola di azoto attraversa il reattore prima di diventare ammoniaca?',
    'A ogni passaggio reagisce una frazione \\({{X/100}}\\): in media servono \\(1/{{X/100}}\\simeq{{risposta|1}}\\) passaggi. Il riciclo porta la conversione complessiva oltre il \\(95\\%\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('X/100', 'Quella è la frazione convertita in un passaggio.'),
        ('1', 'Un passaggio converte soltanto una parte dei gas.'),
        ('100-X', 'Quella è la percentuale non convertita in un passaggio.'),
        ('100/(100-X)', 'Si divide per la frazione convertita.'),
    ],
)

m(
    'pc20-contatto',
    'processo di contatto',
    [k('processo di contatto')],
    'media',
    100,
    [v('ms', 10, 1000, 10), v('r', 95, 100, 0.5)],
    ['abs(ms)'],
    'ms/32.06*98.08*r/100',
    'risposta-ms/32.06*98.08*r/100',
    'Nel processo di contatto lo zolfo diventa anidride solforosa, triossido di zolfo e infine acido solforico, un atomo di zolfo per molecola di acido. Quanti chilogrammi di \\(\\mathrm{H_2SO_4}\\), \\(98{,}08\\ \\mathrm{g/mol}\\), si ottengono da \\({{ms}}\\ \\mathrm{kg}\\) di zolfo, \\(32{,}06\\ \\mathrm{g/mol}\\), con una conversione complessiva del \\({{r}}\\%\\)?',
    'Le moli di acido sono quelle di zolfo per la conversione: \\({{ms}}/32{,}06\\cdot98{,}08\\cdot{{r/100}}\\simeq{{risposta|1}}\\ \\mathrm{kg}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kg}\\)',
    distractors=[
        ('ms*r/100', 'La massa cambia: l’acido contiene, oltre allo zolfo, ossigeno e idrogeno.'),
        ('ms/32.06*98.08', 'Va applicata la conversione.'),
        ('ms/98.08*32.06*r/100', 'Il rapporto delle masse molari è rovesciato.'),
        ('ms/32.06*80.06*r/100', 'Quella sarebbe la massa del triossido di zolfo.'),
    ],
)

m(
    'pc20-selettivita',
    'selettività',
    [k('selettività')],
    'media',
    80,
    [v('t', 200, 300, 10), v('S', 70, 95, 5)],
    ['abs(S)'],
    '1',
    '0',
    'Una reazione con un prodotto desiderato e un sottoprodotto, a \\({{t}}\\ ^\\circ\\mathrm{C}\\), ha selettività del \\({{S}}\\%\\). Un nuovo catalizzatore porta la selettività oltre il \\(95\\%\\). Che cosa cambia?',
    'Il catalizzatore accelera di più la reazione desiderata: a parità di reagente convertito si forma meno sottoprodotto. La posizione di ciascun equilibrio dipende dalla temperatura e resta la stessa con qualunque catalizzatore.',
    choices=[
        ('una parte maggiore del reagente convertito diventa prodotto desiderato', None),
        (
            'la costante di equilibrio della reazione desiderata aumenta',
            'Il catalizzatore lascia invariate le costanti.',
        ),
        ('la reazione diventa completa', 'La selettività riguarda la ripartizione fra i prodotti.'),
        (
            'il sottoprodotto si trasforma nel prodotto desiderato',
            'Il catalizzatore favorisce una via fin dall’inizio.',
        ),
        ('la conversione diventa del cento per cento', 'Selettività e conversione sono grandezze diverse.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-20')
