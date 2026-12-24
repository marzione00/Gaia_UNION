# Banca di chemistry-05 «Periodicità e carica efficace» (2.4.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-05')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-05', 54, 'Chimica', 'base', 'Periodicità e carica efficace · modelli parametrici')
m = B.modello


def sopra(e):
    """Vale 1 quando l'espressione intera è positiva, 0 altrimenti."""
    return f'min(1,max(0,{e}))'


def gas_nobile(p):
    """Numero atomico del gas nobile che chiude il periodo p."""
    return f'(2+8*{sopra(f"{p}-1")}+8*{sopra(f"{p}-2")}+18*{sopra(f"{p}-3")}+18*{sopra(f"{p}-4")}+32*{sopra(f"{p}-5")})'


PERIODO = f'(1+{sopra("Z-2")}+{sopra("Z-10")}+{sopra("Z-18")}+{sopra("Z-36")}+{sopra("Z-54")}+{sopra("Z-86")})'

m(
    'pc05-mendeleev',
    'previsioni di Mendeleev',
    [k('legge periodica')],
    'media',
    100,
    [
        vs('a', [24, 26, 27, 28, 31, 32]),
        vs('b', [112, 115, 119, 122, 127]),
        vs('c', [65, 68, 70, 72]),
        vs('d', [73, 75, 79, 80]),
    ],
    ['abs(a+b-c-d)'],
    '(a+b+c+d)/4',
    'risposta*4-a-b-c-d',
    'Mendeleev stimò la massa atomica di un elemento ancora da scoprire facendo la media dei quattro vicini nella tavola: sopra \\({{a}}\\), sotto \\({{b}}\\), a sinistra \\({{c}}\\) e a destra \\({{d}}\\). Quale massa previde?',
    'La media dei quattro vicini vale \\(({{a}}+{{b}}+{{c}}+{{d}})/4={{risposta}}\\): con stime di questo tipo Mendeleev descrisse il germanio prima della sua scoperta.',
    format='\\({{valore}}\\ \\mathrm{u}\\)',
    distractors=[
        ('(a+b)/2', 'Quella è la media dei soli vicini nella colonna; servono anche quelli della riga.'),
        ('(c+d)/2', 'Quella è la media dei soli vicini nella riga; servono anche quelli della colonna.'),
        ('a+b+c+d', 'Quella è la somma delle quattro masse, ancora da dividere.'),
        ('(a+b+c+d)/2', 'I vicini sono quattro, e la somma si divide per quattro.'),
    ],
)

m(
    'pc05-moseley',
    'legge di Moseley',
    [k('legge di Moseley')],
    'alta',
    120,
    [v('Z1', 11, 31), vs('s', [2, 3])],
    ['max(0,92-1-(Z1-1)*s)', 'abs(Z1)'],
    '1+(Z1-1)*s',
    'risposta-1-(Z1-1)*s',
    'La riga \\(K_\\alpha\\) dell’elemento di numero atomico \\({{Z1}}\\) ha una certa frequenza; quella di un secondo elemento è \\({{s*s}}\\) volte più alta. Che numero atomico ha il secondo, sapendo che \\(\\sqrt{\\nu}\\) cresce come \\(Z-1\\)?',
    'Moseley trovò \\(\\sqrt{\\nu}\\propto Z-1\\): la radice della frequenza cresce di \\(\\sqrt{{{s*s}}}={{s}}\\) volte, quindi \\(Z-1={{Z1-1}}\\cdot{{s}}\\) e \\(Z={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('Z1*s', 'La legge lega la frequenza a \\(Z-1\\), che tiene conto dello schermo dell’altro elettrone 1s.'),
        ('(Z1-1)*s', 'Quello è \\(Z-1\\); manca ancora l’unità tolta per lo schermo.'),
        ('(Z1-1)*s*s+1', 'La frequenza cresce come il quadrato di \\(Z-1\\): serve la radice del rapporto.'),
        ('Z1*s*s', 'La frequenza cresce come il quadrato di \\(Z-1\\): serve la radice del rapporto.'),
    ],
)

m(
    'pc05-periodo',
    'periodi, gruppi e blocchi',
    [k('periodi, gruppi e blocchi')],
    'base',
    70,
    [v('Z', 3, 92)],
    [f'abs({PERIODO}-round(Z/8))', f'abs({PERIODO}-1)'],
    PERIODO,
    f'risposta-{PERIODO}',
    'In quale periodo della tavola sta l’elemento di numero atomico \\({{Z}}\\)?',
    'I periodi si chiudono con i gas nobili di numero atomico 2, 10, 18, 36, 54 e 86: \\({{Z}}\\) cade nel periodo \\({{risposta}}\\), quello del guscio più esterno occupato.',
    format='\\({{valore}}\\)',
    distractors=[
        (
            f'{PERIODO}+1',
            'Il periodo è il numero del guscio più esterno occupato, e quello successivo comincia più avanti.',
        ),
        (f'{PERIODO}-1', 'Il periodo precedente si chiude con un gas nobile di numero atomico minore.'),
        ('round(Z/8)', 'I periodi hanno lunghezze diverse, 2, 8, 8, 18, 18 e 32: dividere per otto sbaglia.'),
        (f'{PERIODO}+2', 'Il periodo è il numero del guscio più esterno occupato.'),
    ],
)

ZEFF = '(Z-(1-min(1,max(0,Z-10)))*(0.35*(Z-3)+1.7)-min(1,max(0,Z-10))*(0.35*(Z-11)+8.8))'

m(
    'pc05-slater',
    'carica nucleare efficace',
    [k('regole di Slater'), k('approssimazione orbitale'), k('schermo e penetrazione')],
    'alta',
    140,
    [v('Z', 3, 18), v('ctx', 1, 3)],
    ['abs(Z-10)', 'abs(ctx)'],
    ZEFF,
    f'risposta-{ZEFF}',
    'Nell’esercizio \\({{ctx}}\\) si stima la carica nucleare efficace su un elettrone di valenza dell’elemento di numero atomico \\({{Z}}\\), con le regole di Slater: 0,35 per ogni altro elettrone dello stesso guscio, 0,85 per ciascuno del guscio sottostante, 1,00 per quelli più interni. Quanto vale?',
    'Si toglie da \\(Z={{Z}}\\) lo schermo degli altri elettroni secondo le regole di Slater: resta \\(Z_{eff}={{risposta}}\\). Gli elettroni interni schermano quasi del tutto, quelli dello stesso guscio poco.',
    format='\\({{valore}}\\)',
    distractors=[
        (f'{ZEFF}-0.35', 'L’elettrone di cui si calcola lo schermo esclude sé stesso dal conto.'),
        (
            'Z-2-8*min(1,max(0,Z-10))',
            'Quello presume che gli elettroni interni schermino per intero e quelli dello stesso guscio per niente.',
        ),
        ('Z', 'Quella è la carica del nucleo senza schermo.'),
        (
            f'{ZEFF}-0.15*(2+6*min(1,max(0,Z-10)))',
            'Gli elettroni del guscio sottostante schermano 0,85 ciascuno, mentre qui contano 1,00.',
        ),
    ],
)

m(
    'pc05-penetrazione',
    'schermo e penetrazione',
    [k('schermo e penetrazione'), k('approssimazione orbitale')],
    'media',
    90,
    [v('Z', 5, 54), v('n', 2, 5)],
    ['abs(Z)', 'abs(n)'],
    '1',
    '0',
    'Nell’atomo di numero atomico \\({{Z}}\\) il sottolivello \\({{n}}s\\) ha energia più bassa del \\({{n}}p\\), che pure appartiene allo stesso guscio. Perché?',
    'L’elettrone \\(s\\) ha una probabilità apprezzabile vicino al nucleo: penetra attraverso gli elettroni interni e risente di una carica efficace maggiore, quindi la sua energia scende.',
    choices=[
        ('l’orbitale \\(s\\) penetra di più verso il nucleo e risente di una carica efficace maggiore', None),
        ('l’orbitale \\(s\\) ha più nodi angolari', 'Gli orbitali \\(s\\) non hanno nodi angolari.'),
        (
            'l’orbitale \\(p\\) contiene più elettroni',
            'L’energia di un sottolivello dipende dalla carica che l’elettrone sente, a prescindere dal riempimento.',
        ),
        (
            'gli elettroni \\(s\\) hanno spin opposto a quelli \\(p\\)',
            'Lo spin vale \\(\\pm\\tfrac12\\) in ogni sottolivello e non cambia l’energia dell’orbitale.',
        ),
        (
            'l’orbitale \\(p\\) sta in un guscio più esterno',
            'I due sottolivelli appartengono allo stesso guscio \\(n\\).',
        ),
    ],
)

m(
    'pc05-madelung',
    'regola di Madelung',
    [k('Aufbau')],
    'media',
    90,
    [vs('Z', [19, 20, 37, 38, 55, 56, 87, 88]), v('ctx', 1, 5)],
    ['abs(Z)', 'abs(ctx)'],
    '1',
    '0',
    'Nell’elemento di numero atomico \\({{Z}}\\) (scheda \\({{ctx}}\\)) gli ultimi elettroni entrano nel sottolivello \\(s\\) di un nuovo guscio prima che si riempia il sottolivello \\(d\\) del guscio precedente. Quale regola lo prevede?',
    'Per la regola di Madelung i sottolivelli si riempiono in ordine di \\(n+l\\) crescente, e a parità di \\(n+l\\) quello con \\(n\\) minore: per esempio 4s ha \\(n+l=4\\) e 3d ha \\(n+l=5\\).',
    choices=[
        ('il sottolivello \\(s\\) nuovo ha \\(n+l\\) più piccolo del \\(d\\) precedente', None),
        (
            'il sottolivello \\(d\\) è già pieno',
            'Il sottolivello \\(d\\) del guscio precedente a quel punto è ancora vuoto.',
        ),
        (
            'gli orbitali \\(d\\) esistono soltanto dal quinto periodo',
            'I primi orbitali \\(d\\), i 3d, si riempiono nel quarto periodo.',
        ),
        (
            'lo impone la regola di Hund',
            'La regola di Hund dice come gli elettroni occupano gli orbitali di uno stesso sottolivello.',
        ),
        (
            'il sottolivello \\(s\\) ha \\(n\\) più grande, quindi energia più bassa',
            'A \\(n\\) maggiore l’energia tende a salire; conta la somma \\(n+l\\).',
        ),
    ],
)

m(
    'pc05-hund',
    'regola di Hund',
    [k('regola di Hund')],
    'media',
    90,
    [vs('l', [1, 2, 3]), v('x', 2, 12), v('ctx', 1, 3)],
    ['max(0,2*(2*l+1)-x-1)', 'abs(x-2*l-1)', 'abs(x-1)'],
    'min(x,2*(2*l+1)-x)',
    'risposta-min(x,2*(2*l+1)-x)',
    'Un sottolivello con \\(l={{l}}\\) contiene \\({{x}}\\) elettroni, nell’atomo \\({{ctx}}\\) dell’esercizio. Quanti sono spaiati nello stato fondamentale?',
    'Il sottolivello ha \\({{2*l+1}}\\) orbitali: per la regola di Hund gli elettroni ne occupano uno ciascuno con spin parallelo, e soltanto dopo si accoppiano. Restano spaiati \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('max(x,2*(2*l+1)-x)', 'Gli spaiati sono il minore fra gli elettroni presenti e i posti liberi.'),
        ('x-2*floor(x/2)', 'La regola di Hund riempie prima ogni orbitale con un elettrone, poi accoppia.'),
        ('2*l+1', 'Quello è il numero degli orbitali del sottolivello.'),
        ('2*(2*l+1)', 'Quella è la capienza del sottolivello.'),
    ],
)

m(
    'pc05-magnetismo',
    'paramagnetismo e diamagnetismo',
    [k('paramagnetismo'), k('regola di Hund')],
    'media',
    90,
    [v('x', 6, 8), v('q', 1, 3), v('ctx', 1, 6)],
    ['abs(x+q-5)', 'abs(x+q-x+2*floor(x/2))'],
    'min(x,10-x)',
    'risposta-min(x,10-x)',
    'Uno ione di metallo di transizione con carica \\({{q}}+\\) ha configurazione \\(d^{{{x}}}\\) (campione \\({{ctx}}\\)). Quanti elettroni spaiati ha? Lo ione è paramagnetico se ne ha almeno uno.',
    'I cinque orbitali \\(d\\) si riempiono prima con un elettrone ciascuno e poi si accoppiano: con \\({{x}}\\) elettroni ne restano spaiati \\({{risposta}}\\), e lo ione è attratto da un magnete soltanto se il numero è diverso da zero.',
    format='\\({{valore}}\\)',
    distractors=[
        ('x', 'Oltre cinque elettroni i successivi si accoppiano.'),
        ('x-2*floor(x/2)', 'La regola di Hund riempie prima ogni orbitale con un elettrone, poi accoppia.'),
        ('5', 'Cinque sono gli orbitali \\(d\\), mentre si chiedono gli elettroni spaiati.'),
        ('x+q', 'La carica è già contata nella configurazione \\(d^{{{x}}}\\).'),
    ],
)

PEST = f'(Z-4-8*{sopra("Z-10")}-18*{sopra("Z-18")}-18*{sopra("Z-36")}-32*{sopra("Z-54")})'

m(
    'pc05-configurazione',
    'configurazioni elettroniche',
    [k('configurazioni elettroniche degli atomi')],
    'base',
    90,
    [
        vs(
            'Z',
            [
                5,
                6,
                7,
                8,
                9,
                10,
                13,
                14,
                15,
                16,
                17,
                18,
                31,
                32,
                33,
                34,
                35,
                36,
                49,
                50,
                51,
                52,
                53,
                54,
                81,
                82,
                83,
                84,
                85,
                86,
            ],
        ),
        v('ctx', 1, 3),
    ],
    [f'abs({PEST}-2)'],
    PEST,
    f'risposta-{PEST}',
    'Nell’esercizio \\({{ctx}}\\) si scrive la configurazione dell’atomo di numero atomico \\({{Z}}\\). Quanti elettroni stanno nel suo sottolivello \\(p\\) più esterno, nello stato fondamentale?',
    'Il gas nobile precedente chiude i gusci interni; poi si riempiono il sottolivello \\(s\\) esterno con due elettroni e, dal quarto periodo, i sottolivelli \\(d\\) e \\(f\\) interni. Al \\(p\\) esterno restano \\({{risposta}}\\) elettroni.',
    format='\\({{valore}}\\)',
    distractors=[
        (f'{PEST}+2', 'Quelli sono tutti gli elettroni di valenza, compresi i due del sottolivello \\(s\\).'),
        (f'6-{PEST}', 'Quelli sono gli elettroni che mancano per completare il sottolivello \\(p\\).'),
        (f'2*{PEST}', 'Ogni elettrone del sottolivello conta una volta.'),
        ('Z', 'Quelli sono tutti gli elettroni dell’atomo.'),
    ],
)

m(
    'pc05-ioni-d',
    'configurazioni degli ioni',
    [k('configurazioni degli ioni')],
    'alta',
    110,
    [v('Z', 21, 30), v('q', 1, 3)],
    ['max(0,Z-18-q+0.5)', 'max(0,Z-20-q+0.5)'],
    'Z-18-q',
    'risposta-Z+18+q',
    'Un atomo del quarto periodo ha numero atomico \\({{Z}}\\) e perde \\({{q}}\\) elettroni formando lo ione \\({{q}}+\\). Quanti elettroni \\(d\\) ha lo ione?',
    'Gli elettroni oltre il nucleo di argon sono \\({{Z-18}}\\); lo ione perde per primi gli elettroni 4s, più esterni, e gli altri restano nel 3d: \\({{Z-18}}-{{q}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('Z-18+q', 'Una carica positiva vuol dire elettroni persi.'),
        ('Z-20-q', 'Gli elettroni 4s escono per primi; il 3d li perde soltanto dopo.'),
        ('Z-18', 'La carica dello ione toglie elettroni dal conto.'),
        ('Z-q', 'Quelli sono tutti gli elettroni dello ione.'),
    ],
)

m(
    'pc05-raggio',
    'raggio atomico',
    [k('raggio atomico')],
    'base',
    80,
    [v('Z1', 3, 18), v('Z2', 3, 18)],
    [
        'max(0,Z2-Z1)',
        '1-abs(min(1,max(0,Z1-10))-min(1,max(0,Z2-10)))',
        'abs(Z1-10)',
        'abs(Z2-10)',
        'abs(Z1-18)',
        'abs(Z2-18)',
    ],
    '1',
    '0',
    'Due elementi dello stesso periodo hanno numero atomico \\({{Z1}}\\) e \\({{Z2}}\\). Quale dei due ha raggio atomico maggiore?',
    'Lungo un periodo gli elettroni entrano nello stesso guscio mentre la carica nucleare cresce, e lo schermo reciproco compensa poco: la carica efficace sale e l’atomo si contrae. È più grande quello con \\(Z={{Z1}}\\).',
    choices=[
        ('quello con \\(Z={{Z1}}\\), perché la sua carica efficace è minore', None),
        (
            'quello con \\(Z={{Z2}}\\), perché ha più elettroni',
            'Gli elettroni in più vanno nello stesso guscio, e la carica efficace cresce.',
        ),
        (
            'hanno lo stesso raggio, perché occupano lo stesso guscio',
            'Nello stesso guscio la carica efficace cambia, e con essa il raggio.',
        ),
        (
            'quello con \\(Z={{Z2}}\\), perché ha più protoni che spingono gli elettroni verso l’esterno',
            'I protoni attirano gli elettroni verso il nucleo.',
        ),
        (
            'quello con \\(Z={{Z1}}\\), perché ha più neutroni',
            'I neutroni non portano carica e non cambiano il raggio dell’atomo.',
        ),
    ],
)

m(
    'pc05-isoelettronici',
    'serie isoelettroniche',
    [k('isoelettroniche')],
    'media',
    90,
    [vs('N', [10, 18]), v('d', -3, 3), v('ctx', 1, 3)],
    ['abs(d)', 'abs(ctx)'],
    'd',
    'risposta-d',
    'Uno ione di numero atomico \\({{N+d}}\\) ha \\({{N}}\\) elettroni, come il gas nobile di numero atomico \\({{N}}\\) (serie \\({{ctx}}\\)). Che carica porta?',
    'La carica vale protoni meno elettroni: \\({{N+d}}-{{N}}={{sign(risposta)}}\\).',
    format='\\({{sign(valore)}}\\)',
    distractors=[
        ('-d', 'Un eccesso di protoni dà carica positiva.'),
        ('2*d', 'Ogni protone in più dà una sola carica.'),
        ('N+d', 'Quello è il numero atomico.'),
        ('N', 'Quelli sono gli elettroni dello ione.'),
    ],
)

m(
    'pc05-raggio-ionico',
    'raggio ionico',
    [k('raggio ionico')],
    'media',
    90,
    [vs('N', [10, 18, 36]), v('d1', -3, 3), v('d2', -3, 3)],
    ['max(0,d2-d1)'],
    '1',
    '0',
    'Due specie hanno entrambe \\({{N}}\\) elettroni: una ha numero atomico \\({{N+d1}}\\), l’altra \\({{N+d2}}\\). Quale ha raggio maggiore?',
    'Le specie isoelettroniche hanno la stessa nuvola elettronica, attratta da nuclei di carica diversa: è più grande quella con meno protoni, \\(Z={{N+d1}}\\).',
    choices=[
        ('quella con \\(Z={{N+d1}}\\), perché il nucleo attira meno lo stesso numero di elettroni', None),
        (
            'quella con \\(Z={{N+d2}}\\), perché ha più protoni',
            'Più protoni attirano di più la stessa nuvola elettronica.',
        ),
        (
            'hanno lo stesso raggio, perché hanno gli stessi elettroni',
            'Gli elettroni sono gli stessi, ma il nucleo che li attira cambia.',
        ),
        ('quella con carica più positiva', 'Una carica più positiva vuol dire più protoni per gli stessi elettroni.'),
        ('dipende soltanto dal numero di neutroni', 'I neutroni non portano carica.'),
    ],
)

m(
    'pc05-lantanoidi',
    'contrazione dei lantanoidi',
    [k('contrazione dei lantanoidi')],
    'alta',
    90,
    [v('r', 150, 170), v('d', 0, 3)],
    ['abs(r)', 'abs(d+1)'],
    '1',
    '0',
    'Lo zirconio, nel quinto periodo, ha raggio di \\({{r}}\\) picometri; l’afnio, sotto di lui nel sesto, ne ha \\({{r-d}}\\), quasi lo stesso pur avendo un guscio in più. Perché?',
    'Fra lantanio e afnio si riempiono i quattordici orbitali 4f, che schermano male: la carica efficace cresce più del previsto e compensa il guscio in più.',
    choices=[
        ('gli elettroni 4f schermano poco e la carica efficace cresce lungo i lantanoidi', None),
        ('l’afnio ha meno elettroni dello zirconio', 'L’afnio ha 72 elettroni, lo zirconio 40.'),
        ('i due elementi hanno lo stesso numero di gusci', 'L’afnio sta nel periodo successivo, con un guscio in più.'),
        (
            'gli orbitali 4f sono più esterni del guscio 6s',
            'I 4f sono interni: per questo schermano poco gli elettroni esterni.',
        ),
        ('il nucleo dell’afnio ha meno protoni', 'L’afnio ha 72 protoni, lo zirconio 40.'),
    ],
)

ZSU = '(' + gas_nobile('p1') + '+g)'
ZGIU = '(' + gas_nobile('p2') + '+g)'

m(
    'pc05-ionizzazione-gruppo',
    'energia di ionizzazione',
    [k('energia di ionizzazione')],
    'base',
    80,
    [vs('g', [1, 2]), v('p1', 1, 5), v('p2', 2, 6)],
    ['max(0,p2-p1)'],
    '1',
    '0',
    'Due elementi dello stesso gruppo hanno numero atomico \\({{'
    + ZSU[1:-1]
    + '}}\\) e \\({{'
    + ZGIU[1:-1]
    + '}}\\). Quale ha energia di prima ionizzazione maggiore?',
    'Scendendo lungo un gruppo l’elettrone di valenza sta in un guscio più esterno, più lontano e più schermato: si strappa più facilmente. La prima ionizzazione maggiore è dell’elemento più in alto, \\(Z={{'
    + ZSU[1:-1]
    + '}}\\).',
    choices=[
        ('quello con \\(Z={{' + ZSU[1:-1] + '}}\\), più in alto nel gruppo', None),
        (
            'quello con \\(Z={{' + ZGIU[1:-1] + '}}\\), perché ha più protoni',
            'I protoni in più sono schermati dai gusci interni, e l’elettrone esterno sta più lontano.',
        ),
        (
            'hanno la stessa energia, perché stanno nello stesso gruppo',
            'Il gruppo dice quanti elettroni di valenza ci sono, e l’energia cambia con il guscio.',
        ),
        (
            'quello con \\(Z={{' + ZGIU[1:-1] + '}}\\), perché ha più gusci che proteggono l’elettrone',
            'I gusci interni schermano il nucleo e rendono più facile strappare l’elettrone.',
        ),
        (
            'nessuno dei due, perché i metalli non si ionizzano',
            'I metalli di questi gruppi perdono elettroni con facilità.',
        ),
    ],
)

m(
    'pc05-ionizzazioni-successive',
    'energie di ionizzazione successive',
    [k('energie di ionizzazione successive')],
    'media',
    110,
    [v('kk', 1, 4), v('b', 500, 900, 50), vs('J', [6000, 7000, 8000, 9000, 10000])],
    ['abs(kk)', 'abs(b)'],
    'kk',
    'risposta-kk',
    'Le prime cinque energie di ionizzazione di un elemento valgono, in kilojoule alla mole, \\({{b}}\\), \\({{2*b+J*min(1,max(0,2-kk))}}\\), \\({{3*b+J*min(1,max(0,3-kk))}}\\), \\({{4*b+J*min(1,max(0,4-kk))}}\\) e \\({{5*b+J*min(1,max(0,5-kk))}}\\). Quanti elettroni di valenza ha?',
    'Il salto improvviso arriva quando si comincia a strappare un elettrone dal guscio interno, completo e più vicino al nucleo: prima del salto ci sono \\({{risposta}}\\) energie, una per ciascun elettrone di valenza.',
    format='\\({{valore}}\\)',
    distractors=[
        ('kk+1', 'Il salto viene dopo l’ultimo elettrone di valenza: si contano le energie prima del salto.'),
        ('8-kk', 'Quelli mancherebbero all’ottetto; si chiedono gli elettroni presenti.'),
        ('kk-1', 'Anche la prima energia toglie un elettrone di valenza, e va contata.'),
        ('kk+5', 'Gli elettroni di valenza sono quelli strappati prima del salto.'),
    ],
)

m(
    'pc05-affinita',
    'affinità elettronica',
    [k('affinità elettronica')],
    'base',
    80,
    [vs('EA', [122, 141, 200, 295, 325, 328, 349]), vs('n', [0.5, 1.5, 2, 2.5, 3, 4, 5])],
    ['abs(n-1)'],
    'n*EA',
    'risposta-n*EA',
    'Un atomo isolato libera \\({{EA}}\\) kilojoule alla mole quando acquista un elettrone. Quanta energia liberano \\({{n}}\\) moli di quegli atomi formando gli anioni?',
    'L’affinità elettronica è riferita a una mole: \\({{n}}\\cdot{{EA}}={{risposta}}\\) kilojoule.',
    format='\\({{valore}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('EA', 'Quella è l’energia di una sola mole.'),
        ('n*EA*1000', 'Quello è il valore in joule; si chiede in kilojoule.'),
        ('n+EA', 'Le moli moltiplicano l’energia di una mole.'),
        ('2*n*EA', 'Ogni atomo acquista un solo elettrone.'),
    ],
)

m(
    'pc05-elettronegativita',
    'elettronegatività',
    [k('elettronegatività')],
    'base',
    80,
    [
        vs('xa', [0.8, 0.9, 1.0, 1.2, 1.3, 1.5, 1.6, 1.8, 1.9, 2.1, 2.2]),
        vs('xb', [2.5, 2.6, 2.9, 3.0, 3.2, 3.4, 3.5, 4.0]),
    ],
    ['abs(xb-3*xa)', 'abs(xb-2*xa)'],
    'xb-xa',
    'risposta-xb+xa',
    'Un legame unisce un atomo di elettronegatività \\({{xa}}\\) a uno di elettronegatività \\({{xb}}\\) nella scala di Pauling. Quanto vale la differenza di elettronegatività, che misura la polarità del legame?',
    'La differenza vale \\({{xb}}-{{xa}}={{risposta}}\\): oltre 1,7 circa il legame si considera ionico, sotto 0,4 covalente puro.',
    format='\\({{valore}}\\)',
    distractors=[
        ('xb+xa', 'La polarità dipende dalla differenza.'),
        ('(xb+xa)/2', 'Quella è la media; la polarità dipende dalla differenza.'),
        ('xb', 'Quella è l’elettronegatività dell’atomo più elettronegativo.'),
        ('xa', 'Quella è l’elettronegatività dell’atomo meno elettronegativo.'),
    ],
)

m(
    'pc05-ossidi-basici',
    'carattere metallico e ossidi',
    [k('carattere metallico')],
    'base',
    80,
    [vs('g', [1, 2]), v('c', 1, 20)],
    ['abs(c)'],
    '1',
    '0',
    'L’ossido di un metallo del gruppo \\({{g}}\\) si scioglie in acqua alla concentrazione di \\({{c}}\\) millimoli al litro. Che soluzione si ottiene?',
    'Gli ossidi dei metalli, più marcato il carattere metallico, reagiscono con l’acqua dando idrossidi: la soluzione è basica.',
    choices=[
        ('basica, perché l’ossido forma un idrossido', None),
        ('acida, perché l’ossido forma un ossiacido', 'Sono gli ossidi dei non metalli a dare ossiacidi.'),
        ('neutra, perché l’ossido non reagisce con l’acqua', 'Gli ossidi dei gruppi 1 e 2 reagiscono con l’acqua.'),
        (
            'acida, perché il metallo libera ioni idrogeno',
            'Il metallo forma cationi metallici e libera ioni idrossido.',
        ),
        (
            'neutra, perché metallo e ossigeno si bilanciano',
            'Il prodotto della reazione con l’acqua è un idrossido, che è una base.',
        ),
    ],
)

m(
    'pc05-diagonale',
    'relazione diagonale',
    [k('relazione diagonale')],
    'media',
    80,
    [v('r', 60, 90), v('ctx', 1, 3)],
    ['abs(r)', 'abs(ctx)'],
    '1',
    '0',
    'Il litio e il magnesio hanno raggi ionici simili, circa \\({{r}}\\) picometri, e composti con proprietà simili (scheda \\({{ctx}}\\)). Come si chiama il loro rapporto nella tavola?',
    'Scendere di un periodo fa crescere il raggio, spostarsi a destra di un gruppo lo riduce: lungo la diagonale i due effetti si compensano, e così la densità di carica degli ioni. È la relazione diagonale.',
    choices=[
        ('relazione diagonale', None),
        ('relazione di gruppo', 'Litio e magnesio stanno in gruppi diversi, il primo e il secondo.'),
        ('relazione di periodo', 'Litio e magnesio stanno in periodi diversi, il secondo e il terzo.'),
        ('contrazione dei lantanoidi', 'La contrazione dei lantanoidi riguarda gli elementi del sesto periodo.'),
        (
            'serie isoelettronica',
            'Gli ioni \\(\\mathrm{Li^+}\\) e \\(\\mathrm{Mg^{2+}}\\) hanno numeri di elettroni diversi.',
        ),
    ],
)

m(
    'pc05-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('raggio atomico')],
    'media',
    90,
    [v('r', 30, 250, 10), vs('L', [1, 10, 100])],
    ['abs(r)', 'abs(L)'],
    'floor(log10(L*0.001/(2*r*1e-12)))',
    'risposta-floor(log10(L*0.001/(2*r*1e-12)))',
    'Un atomo ha raggio di \\({{r}}\\) picometri. Qual è l’ordine di grandezza del numero di atomi che, messi in fila a contatto, coprono \\({{L}}\\) millimetri?',
    'Ogni atomo occupa un diametro, \\(2\\cdot{{r}}\\) picometri; \\({{L}}\\) millimetri divisi per quel diametro danno un numero dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(L*0.001/(2*r*1e-12)))+1', 'Il diametro vale due raggi, e la fila conta i diametri.'),
        ('floor(log10(L*0.001/(2*r*1e-12)))-1', 'Il conto va rifatto con la lunghezza e il diametro.'),
        ('floor(log10(L*0.001/(2*r*1e-12)))+3', 'Un millimetro vale \\(10^{-3}\\) metri.'),
        ('floor(log10(L*0.001/(2*r*1e-12)))-3', 'Un picometro vale \\(10^{-12}\\) metri.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-05')
