# Banca di physics-31 «Flusso, legge di Gauss e struttura dei pianeti» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-31')
k = lambda *p: cerca(C, *p)

B = Banca('physics-31', 55, 'Fisica', 'base', 'Flusso, legge di Gauss e struttura dei pianeti · modelli parametrici')
m = B.modello

m(
    'pf31-flusso',
    'flusso di un campo',
    [k('flusso di un campo')],
    'base',
    90,
    [vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(campo)',
        'abs(area)',
        'abs(campo-area)',
        'abs(campo*area-campo-area)',
        'abs(area-2)',
        'abs(campo*area-2*campo)',
    ],
    'campo*area',
    'risposta-campo*area',
    'Un campo uniforme di \\({{campo}}\\) unità attraversa perpendicolarmente una superficie di \\({{area}}\\) metri quadrati. Quanto vale il flusso?',
    'Con campo perpendicolare il flusso vale \\({{campo}}\\cdot{{area}}={{risposta}}\\) nelle unità scelte, e cala con il coseno quando la superficie si inclina.',
    format='\\({{valore}}\\)',
    distractors=[
        ('campo+area', 'Campo e area si moltiplicano.'),
        ('campo', 'Quello è il campo, nelle unità scelte.'),
        ('area', 'Quella è l’area, in metri quadrati.'),
        ('campo*area/2', 'Con campo perpendicolare il flusso vale il prodotto intero.'),
    ],
)

m(
    'pf31-gauss',
    'legge di Gauss',
    [k('legge di Gauss')],
    'media',
    110,
    [vs('dentro', [2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80, 100]), vs('fuori', [2, 3, 4, 5, 6, 8, 10, 20, 50])],
    ['abs(dentro)', 'abs(fuori)', 'abs(dentro-fuori)', 'abs(dentro+fuori-dentro)', 'abs(dentro-2*fuori)'],
    'dentro',
    'risposta-dentro',
    'Una superficie chiusa racchiude \\({{dentro}}\\) unità di carica, mentre \\({{fuori}}\\) unità stanno fuori. Quale carica decide il flusso attraverso la superficie?',
    'La legge di Gauss conta la sola carica interna: \\({{risposta}}\\) unità, perché quelle esterne danno flusso entrante e uscente che si annulla.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('dentro+fuori', 'Le cariche esterne danno flusso complessivo nullo.'),
        ('fuori', 'Conta la carica racchiusa dalla superficie.'),
        ('dentro-fuori', 'Le cariche esterne restano fuori dal conto.'),
        ('dentro*2', 'La carica interna entra una volta sola.'),
    ],
)

m(
    'pf31-gabbia',
    'conduttori e gabbia di Faraday',
    [k('gabbia di Faraday')],
    'media',
    110,
    [vs('esterno', [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100, 120]), vs('spessore', [1, 2, 3, 4, 5, 6, 8, 10])],
    ['abs(esterno)', 'abs(spessore)', 'abs(esterno-spessore)', 'abs(esterno-2*spessore)'],
    '0*esterno',
    'risposta',
    'Un campo esterno di \\({{esterno}}\\) kilovolt al metro investe una gabbia conduttrice chiusa, di spessore \\({{spessore}}\\) millimetri, in equilibrio elettrostatico. Quanto vale il campo dentro la cavità?',
    'Le cariche si dispongono sulla superficie e annullano il campo interno: \\({{risposta}}\\) kilovolt al metro, e questo protegge l’elettronica dentro la gabbia.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('esterno', 'La gabbia conduttrice annulla il campo nella cavità.'),
        ('esterno/spessore', 'La schermatura non dipende dallo spessore della parete.'),
        ('esterno/2', 'La schermatura è completa in equilibrio elettrostatico.'),
        ('spessore', 'Quello è lo spessore della parete, in millimetri.'),
    ],
)

m(
    'pf31-punte',
    'potere delle punte',
    [k('potere delle punte')],
    'alta',
    130,
    [
        vs('e0', [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100, 120]),
        vs('r1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('r2', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(e0)',
        'abs(r1)',
        'abs(r2)',
        'max(0,r1-r2)',
        'max(0,1-abs(e0*r1-round(e0*r1/r2)*r2))',
        'abs(e0*r1/r2-e0)',
        'abs(e0*r1/r2-r1)',
        'abs(e0*r1/r2-e0*r1)',
    ],
    'e0*r1/r2',
    'risposta*r2-e0*r1',
    'Due sfere conduttrici collegate hanno raggio \\({{r1}}\\) e \\({{r2}}\\) centimetri; sulla prima il campo superficiale vale \\({{e0}}\\) kilovolt al metro. Quanto vale sulla seconda?',
    'A potenziale uguale il campo superficiale va come l’inverso del raggio: \\({{e0}}\\cdot{{r1}}/{{r2}}={{risposta}}\\) kilovolt al metro, ed è per questo che le punte scaricano.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('e0', 'I due raggi diversi danno campi diversi.'),
        ('r1', 'Quello è il raggio della prima sfera, in centimetri.'),
        ('e0*r1', 'Il raggio della seconda sfera sta al denominatore.'),
        ('e0*2', 'Il rapporto fra i raggi decide il fattore.'),
    ],
)

m(
    'pf31-filo-piano-sfera',
    'campo di filo, piano e sfera',
    [k('filo, piano e sfera'), k('legge di Gauss')],
    'alta',
    130,
    [vs('e0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 96, 120, 144, 180, 240, 360]), vs('fat', [2, 3, 4, 5, 6, 8, 12])],
    [
        'abs(e0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(e0-round(e0/fat)*fat))',
        'abs(e0/fat-e0/(fat*fat))',
        'abs(e0/fat-e0)',
        'abs(e0/fat-fat)',
    ],
    'e0/fat',
    'risposta*fat-e0',
    'Attorno a un filo carico il campo vale \\({{e0}}\\) unità a una certa distanza. Quanto vale a una distanza \\({{fat}}\\) volte maggiore?',
    'Per simmetria cilindrica il campo va come l’inverso della distanza: \\({{e0}}/{{fat}}={{risposta}}\\) unità, mentre resta costante davanti a un piano infinito.',
    format='\\({{valore}}\\)',
    distractors=[
        ('e0/(fat*fat)', 'L’inverso del quadrato vale per la carica puntiforme e per la sfera, vista da fuori.'),
        ('e0', 'Quel valore resterebbe costante davanti a un piano infinito.'),
        ('e0*fat', 'Il campo cala allontanandosi dal filo.'),
        ('e0*fat*fat', 'Il campo cala allontanandosi dal filo.'),
    ],
)

m(
    'pf31-gauss-gravita',
    'legge di Gauss per la gravità',
    [k('Gauss per la gravità')],
    'alta',
    130,
    [vs('g0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 96, 120, 144, 180, 240]), vs('fat', [2, 3, 4, 5, 6])],
    [
        'abs(g0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(g0-round(g0/(fat*fat))*fat*fat))',
        'abs(g0/(fat*fat)-g0/fat)',
        'abs(g0/(fat*fat)-g0)',
        'abs(g0/(fat*fat)-fat)',
    ],
    'g0/(fat*fat)',
    'risposta*fat*fat-g0',
    'Alla superficie di un pianeta il campo gravitazionale vale \\({{g0}}\\) decimi di newton al chilogrammo. Quanto vale a una distanza dal centro pari a \\({{fat}}\\) raggi?',
    'La legge di Gauss per la gravità dà fuori dal pianeta un campo che va come l’inverso del quadrato: \\({{g0}}/{{fat}}^2={{risposta}}\\) decimi di newton al chilogrammo.',
    format='\\({{valore}}\\) decimi di N/kg',
    distractors=[
        ('g0/fat', 'La distanza entra al quadrato.'),
        ('g0', 'Il campo cala con la distanza.'),
        ('g0*fat', 'Il campo cala con la distanza.'),
        ('g0*fat*fat', 'Il campo cala con la distanza.'),
    ],
)

m(
    'pf31-gravita-interna',
    'gravità all’interno dei pianeti',
    [k('interno dei pianeti')],
    'alta',
    130,
    [vs('g0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 96, 120, 144, 180, 240, 360]), vs('parte', [2, 3, 4, 5, 6, 8, 12])],
    [
        'abs(g0)',
        'abs(parte)',
        'abs(parte-1)',
        'max(0,1-abs(g0-round(g0/parte)*parte))',
        'abs(g0/parte-g0/(parte*parte))',
        'abs(g0/parte-g0)',
        'abs(g0/parte-parte)',
    ],
    'g0/parte',
    'risposta*parte-g0',
    'Dentro un pianeta omogeneo il campo superficiale vale \\({{g0}}\\) decimi di newton al chilogrammo. Quanto vale a una distanza dal centro pari a un \\({{parte}}\\)esimo del raggio?',
    'Dentro una sfera omogenea conta la sola massa interna e il campo cresce in proporzione alla distanza dal centro: \\({{g0}}/{{parte}}={{risposta}}\\) decimi di newton al chilogrammo.',
    format='\\({{valore}}\\) decimi di N/kg',
    distractors=[
        ('g0/(parte*parte)', 'L’inverso del quadrato vale fuori dal pianeta.'),
        ('g0', 'Verso il centro il campo cala fino ad annullarsi.'),
        ('g0*parte', 'Verso il centro il campo cala.'),
        ('g0*parte*parte', 'Verso il centro il campo cala.'),
    ],
)

m(
    'pf31-struttura-pianeti',
    'massa e struttura dei pianeti',
    [k('struttura dei pianeti')],
    'alta',
    140,
    [vs('g', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25]), vs('rag', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(g)', 'abs(rag)', 'abs(g-rag)', 'abs(g*rag*rag-g*rag)', 'abs(g*rag*rag-rag*rag)', 'abs(rag-1)'],
    'g*rag*rag',
    'risposta-g*rag*rag',
    'Un pianeta ha campo superficiale \\({{g}}\\) unità e raggio \\({{rag}}\\) unità. Quanto vale la sua massa, nelle unità dove la costante di gravitazione vale uno?',
    'Dal campo superficiale segue \\(M=gR^2/G={{g}}\\cdot{{rag}}^2={{risposta}}\\) nelle unità scelte, e il confronto con il volume dà la densità media.',
    format='\\({{valore}}\\)',
    distractors=[
        ('g*rag', 'Il raggio entra al quadrato.'),
        ('g', 'Quello è il campo superficiale.'),
        ('rag*rag', 'Anche il campo superficiale entra nel conto.'),
        ('g*rag*rag*rag', 'Il raggio entra con il quadrato nella relazione fra campo e massa.'),
    ],
)

m(
    'pf31-capacita',
    'capacità e condensatori',
    [k('capacità e condensatori')],
    'media',
    110,
    [vs('q', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('volt', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(q)',
        'abs(volt)',
        'abs(q-volt)',
        'max(0,1-abs(q-round(q/volt)*volt))',
        'abs(q/volt-q)',
        'abs(q/volt-volt)',
        'abs(q/volt-q*volt)',
        'abs(q/volt-1)',
    ],
    'q/volt',
    'risposta*volt-q',
    'Un condensatore porta \\({{q}}\\) nanocoulomb con \\({{volt}}\\) volt fra le armature. Quanto vale la sua capacità?',
    'La capacità vale \\(C=Q/V={{q}}/{{volt}}={{risposta}}\\) nanofarad, e dipende dalla geometria invece che dalla carica immagazzinata.',
    format='\\({{valore}}\\ \\mathrm{nF}\\)',
    distractors=[
        ('q*volt', 'Carica e tensione si dividono.'),
        ('q', 'Quella è la carica, in nanocoulomb.'),
        ('volt', 'Quella è la tensione, in volt.'),
        ('q/volt*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf31-energia-campo',
    'energia nel campo elettrico',
    [k('energia nel campo')],
    'media',
    120,
    [vs('cap', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('volt', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(cap)',
        'abs(volt)',
        'abs(volt-1)',
        'max(0,1-abs(cap*volt*volt-round(cap*volt*volt/2)*2))',
        'abs(cap*volt*volt/2-cap*volt)',
        'abs(cap*volt*volt/2-cap*volt*volt)',
        'abs(cap*volt*volt/2-cap)',
    ],
    'cap*volt*volt/2',
    'risposta*2-cap*volt*volt',
    'Un condensatore da \\({{cap}}\\) nanofarad è carico a \\({{volt}}\\) volt. Quanta energia immagazzina il campo fra le armature, in nanojoule?',
    'L’energia vale \\(CV^2/2={{cap}}\\cdot{{volt}}^2/2={{risposta}}\\) nanojoule, e sta nel campo elettrico fra le armature.',
    format='\\({{valore}}\\ \\mathrm{nJ}\\)',
    distractors=[
        ('cap*volt*volt', 'Il fattore un mezzo accompagna l’energia del condensatore.'),
        ('cap*volt', 'Quella è la carica, in nanocoulomb.'),
        ('cap*volt/2', 'La tensione entra al quadrato.'),
        ('volt*volt/2', 'Anche la capacità entra nel conto.'),
    ],
)

m(
    'pf31-dielettrici',
    'dielettrici',
    [k('dielettrici')],
    'media',
    120,
    [vs('c0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('kappa', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(c0)', 'abs(kappa)', 'abs(kappa-1)', 'abs(c0*kappa-c0)', 'abs(c0*kappa-kappa)', 'abs(c0-1)'],
    'c0*kappa',
    'risposta-c0*kappa',
    'Un condensatore da \\({{c0}}\\) nanofarad viene riempito con un dielettrico di costante relativa \\({{kappa}}\\). Quanto vale la nuova capacità?',
    'Il dielettrico moltiplica la capacità: \\({{c0}}\\cdot{{kappa}}={{risposta}}\\) nanofarad, perché la polarizzazione indebolisce il campo interno.',
    format='\\({{valore}}\\ \\mathrm{nF}\\)',
    distractors=[
        ('c0+kappa', 'La costante relativa moltiplica la capacità.'),
        ('c0', 'Il dielettrico cambia la capacità.'),
        ('kappa', 'Quella è la costante dielettrica relativa.'),
        ('c0*kappa*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf31-circuito-globale',
    'circuito elettrico globale',
    [k('circuito elettrico globale')],
    'alta',
    140,
    [vs('corr', [1000, 1200, 1500, 1800, 2000, 2400, 3000]), vs('res', [100, 120, 150, 200, 250, 300, 400, 500])],
    [
        'abs(corr)',
        'abs(res)',
        'max(0,1-abs(corr*res-round(corr*res/1000)*1000))',
        'abs(corr*res/1000-corr*res)',
        'abs(corr*res/1000-corr)',
        'abs(corr*res/1000-res)',
    ],
    'corr*res/1000',
    'risposta*1000-corr*res',
    'Nel circuito elettrico globale una corrente di \\({{corr}}\\) ampere attraversa una resistenza atmosferica di \\({{res}}\\) ohm. Quanta tensione sostiene il circuito, in kilovolt?',
    'La legge di Ohm dà \\({{corr}}\\cdot{{res}}/1000={{risposta}}\\) kilovolt: i temporali ricaricano il condensatore fra suolo e ionosfera.',
    format='\\({{valore}}\\ \\mathrm{kV}\\)',
    distractors=[
        ('corr*res', 'Il risultato va espresso in kilovolt.'),
        ('corr', 'Quella è la corrente, in ampere.'),
        ('res', 'Quella è la resistenza, in ohm.'),
        ('corr*res/100', 'Un kilovolt vale mille volt.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-31')
