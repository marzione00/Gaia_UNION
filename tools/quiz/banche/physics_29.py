# Banca di physics-29 «Diffrazione e potere risolutivo» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-29')
k = lambda *p: cerca(C, *p)

B = Banca('physics-29', 53, 'Fisica', 'base', 'Diffrazione e potere risolutivo · modelli parametrici')
m = B.modello

m(
    'pf29-fenditura',
    'diffrazione da una fenditura',
    [k('fenditura')],
    'media',
    120,
    [
        vs('lam', [400, 450, 500, 550, 600, 650, 700]),
        vs('ap', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
        vs('ordine', [1, 2, 3, 4]),
    ],
    [
        'abs(lam)',
        'abs(ap)',
        'abs(ordine)',
        'max(0,1-abs(lam*ordine*100-round(lam*ordine*100/ap)*ap))',
        'max(0,100000-lam*ordine*100/ap)',
        'abs(lam*ordine*100/ap-lam*100/ap)',
        'abs(lam*ordine*100/ap-lam*ordine)',
    ],
    'lam*ordine*100/ap',
    'risposta*ap-lam*ordine*100',
    'Una fenditura larga \\({{ap}}\\) micrometri riceve luce di \\({{lam}}\\) nanometri. Quanto vale il seno dell’angolo del minimo di ordine \\({{ordine}}\\), in centomillesimi?',
    'I minimi stanno dove \\(a\\sin\\theta=m\\lambda\\), quindi il seno vale \\({{ordine}}\\cdot{{lam}}/{{ap}}\\), cioè \\({{risposta}}\\) centomillesimi.',
    format='\\({{valore}}\\) centomillesimi',
    distractors=[
        ('lam*100/ap', 'Quello è il seno del primo minimo.'),
        ('lam*ordine', 'Anche la larghezza della fenditura entra nel conto.'),
        ('ap', 'Quella è la larghezza della fenditura, in micrometri.'),
        ('lam*ordine*200/ap', 'La formula si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf29-babinet',
    'principio di Babinet',
    [k('Babinet'), k('fenditura')],
    'media',
    120,
    [vs('lam', [400, 450, 500, 550, 600, 650, 700]), vs('ap', [2, 4, 5, 8, 10, 20, 25, 40, 50])],
    [
        'abs(lam)',
        'abs(ap)',
        'max(0,1-abs(lam*100-round(lam*100/ap)*ap))',
        'max(0,100000-lam*100/ap)',
        'abs(lam*100/ap-lam*200/ap)',
        'abs(lam*100/ap-lam)',
        'abs(lam*100/ap-ap)',
    ],
    'lam*100/ap',
    'risposta*ap-lam*100',
    'Un filo spesso \\({{ap}}\\) micrometri sta in un fascio di \\({{lam}}\\) nanometri. Quanto vale il seno dell’angolo del primo minimo della sua figura di diffrazione, in centomillesimi?',
    'Il principio di Babinet dà a un ostacolo la stessa figura della fenditura complementare: il primo minimo vale \\({{lam}}/{{ap}}\\), cioè \\({{risposta}}\\) centomillesimi.',
    format='\\({{valore}}\\) centomillesimi',
    distractors=[
        ('lam*200/ap', 'Il primo minimo sta dove la larghezza per il seno vale una lunghezza d’onda.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('ap', 'Quello è lo spessore del filo, in micrometri.'),
        ('lam*50/ap', 'Il primo minimo sta dove la larghezza per il seno vale una lunghezza d’onda.'),
    ],
)

m(
    'pf29-airy',
    'disco di Airy',
    [k('Airy')],
    'alta',
    130,
    [vs('lam', [400, 500, 550, 600, 650, 700, 1000, 1200, 2000]), vs('diam', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100])],
    [
        'abs(lam)',
        'abs(diam)',
        'max(0,1-abs(lam*122-round(lam*122/diam)*diam))',
        'abs(lam*122/diam-lam*100/diam)',
        'abs(lam*122/diam-lam)',
        'abs(lam*122/diam-diam)',
    ],
    'lam*122/diam',
    'risposta*diam-lam*122',
    'Un’apertura circolare di \\({{diam}}\\) centimetri riceve luce di \\({{lam}}\\) nanometri. Quanto vale il raggio angolare del disco di Airy, in nanoradianti?',
    'Il disco di Airy ha raggio angolare \\(1{,}22\\lambda/D\\), cioè \\({{risposta}}\\) nanoradianti.',
    format='\\({{valore}}\\ \\mathrm{nrad}\\)',
    distractors=[
        ('lam*100/diam', 'La figura circolare porta il coefficiente 1,22 invece di uno.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('diam', 'Quello è il diametro, in centimetri.'),
        ('lam*244/diam', 'Il coefficiente vale 1,22, già incluso una volta.'),
    ],
)

m(
    'pf29-rayleigh',
    'criterio di Rayleigh',
    [k('Rayleigh'), k('Airy')],
    'alta',
    130,
    [
        vs('lam', [400, 500, 550, 600, 650, 700, 1000, 2000]),
        vs('diam', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100]),
        vs('sep', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(lam)',
        'abs(diam)',
        'abs(sep)',
        'max(0,1-abs(lam*122-round(lam*122/diam)*diam))',
        'abs(lam*122/diam-sep)',
        'abs(lam*122/diam-lam)',
        'abs(lam*122/diam-diam)',
    ],
    'lam*122/diam',
    'risposta*diam-lam*122',
    'Due stelle distano \\({{sep}}\\) nanoradianti e un telescopio di \\({{diam}}\\) centimetri osserva a \\({{lam}}\\) nanometri. Quanto vale il limite di Rayleigh, in nanoradianti?',
    'Il criterio di Rayleigh pone il limite al raggio del disco di Airy: \\(1{,}22\\lambda/D={{risposta}}\\) nanoradianti, e due stelle più vicine di così restano confuse.',
    format='\\({{valore}}\\ \\mathrm{nrad}\\)',
    distractors=[
        ('sep', 'Quella è la separazione delle due stelle.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('diam', 'Quello è il diametro del telescopio, in centimetri.'),
        ('lam*244/diam', 'Il coefficiente vale 1,22, già incluso una volta.'),
    ],
)

m(
    'pf29-risoluzione-occhio',
    'risoluzione dell’occhio e degli strumenti',
    [k('risoluzione dell')],
    'media',
    130,
    [vs('ang', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('dist', [100, 200, 250, 400, 500, 1000, 2000, 2500, 5000])],
    ['abs(ang)', 'abs(dist)', 'abs(ang-dist)', 'abs(ang*dist-ang-dist)', 'abs(dist-1)', 'abs(ang*dist-2*ang)'],
    'ang*dist',
    'risposta-ang*dist',
    'Un occhio risolve angoli di \\({{ang}}\\) centesimi di milliradiante. Quale dettaglio separa a \\({{dist}}\\) centimetri, in decimi di micrometro?',
    'Il dettaglio vale angolo per distanza: \\({{ang}}\\cdot{{dist}}={{risposta}}\\) decimi di micrometro, e un telescopio migliora quell’angolo.',
    format='\\({{valore}}\\)',
    distractors=[
        ('ang+dist', 'Angolo e distanza si moltiplicano.'),
        ('ang', 'Quello è l’angolo risolto.'),
        ('dist', 'Quella è la distanza, in centimetri.'),
        ('ang*dist/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf29-turbolenza',
    'turbolenza e ottica adattiva',
    [k('turbolenza')],
    'alta',
    130,
    [vs('seeing', [50, 60, 75, 80, 100, 120, 150, 200]), vs('diffrazione', [2, 3, 4, 5, 6, 8, 10])],
    [
        'abs(seeing)',
        'abs(diffrazione)',
        'max(0,seeing-diffrazione)',
        'max(0,1-abs(seeing-round(seeing/diffrazione)*diffrazione))',
        'abs(seeing/diffrazione-seeing)',
        'abs(seeing/diffrazione-diffrazione)',
        'abs(seeing/diffrazione-seeing*diffrazione)',
    ],
    'seeing/diffrazione',
    'risposta*diffrazione-seeing',
    'Senza correzione la turbolenza allarga le immagini a \\({{seeing}}\\) centesimi di secondo d’arco, mentre il limite di diffrazione vale \\({{diffrazione}}\\). Di quante volte l’ottica adattiva può migliorare la risoluzione?',
    'Il guadagno vale il rapporto fra i due valori: \\({{seeing}}/{{diffrazione}}={{risposta}}\\) volte, e l’ottica adattiva avvicina lo strumento al limite di diffrazione.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('seeing*diffrazione', 'I due valori si dividono.'),
        ('seeing', 'Quello è l’allargamento dovuto alla turbolenza.'),
        ('diffrazione', 'Quello è il limite di diffrazione.'),
        ('seeing/diffrazione*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf29-pixel',
    'campionamento e pixel',
    [k('pixel')],
    'media',
    120,
    [vs('dettaglio', [4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50, 60]), vs('pixel', [1, 2, 3, 4, 5, 6])],
    [
        'abs(dettaglio)',
        'abs(pixel)',
        'max(0,dettaglio-pixel)',
        'max(0,1-abs(dettaglio-round(dettaglio/(2*pixel))*2*pixel))',
        'abs(dettaglio/(2*pixel)-dettaglio/pixel)',
        'abs(dettaglio/(2*pixel)-pixel)',
        'abs(dettaglio/(2*pixel)-dettaglio)',
    ],
    'dettaglio/(2*pixel)',
    'risposta*2*pixel-dettaglio',
    'Un dettaglio largo \\({{dettaglio}}\\) micrometri va campionato con pixel da \\({{pixel}}\\) micrometri, prendendone almeno due per dettaglio. Quante volte il campionamento supera il minimo richiesto?',
    'Il minimo chiede due pixel per dettaglio, quindi il margine vale \\({{dettaglio}}/(2\\cdot{{pixel}})={{risposta}}\\) volte.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('dettaglio/pixel', 'Il criterio chiede almeno due pixel per dettaglio.'),
        ('pixel', 'Quella è la dimensione del pixel, in micrometri.'),
        ('dettaglio', 'Quello è il dettaglio, in micrometri.'),
        ('dettaglio*pixel', 'La dimensione del pixel sta al denominatore.'),
    ],
)

m(
    'pf29-coronografo',
    'coronografi e pianeti extrasolari',
    [k('coronografi')],
    'alta',
    140,
    [vs('contrasto', [4, 5, 6, 8, 9, 10, 12]), vs('soppressione', [2, 3, 4, 5, 6])],
    [
        'abs(contrasto)',
        'abs(soppressione)',
        'max(0,contrasto-soppressione)',
        'abs(contrasto-2*soppressione)',
        'abs(contrasto-soppressione-soppressione)',
    ],
    'contrasto-soppressione',
    'risposta-contrasto+soppressione',
    'Un pianeta è dieci elevato a \\({{contrasto}}\\) volte più debole della sua stella e il coronografo abbatte la luce stellare di dieci elevato a \\({{soppressione}}\\). Di quanti ordini di grandezza resta sfavorevole il confronto?',
    'Restano \\({{contrasto}}-{{soppressione}}={{risposta}}\\) ordini di grandezza da coprire con gli altri accorgimenti.',
    format='\\({{valore}}\\) ordini',
    distractors=[
        ('contrasto+soppressione', 'La soppressione va sottratta al contrasto da coprire.'),
        ('contrasto', 'Il coronografo copre già una parte del contrasto.'),
        ('soppressione', 'Quello è il guadagno del coronografo.'),
        ('contrasto*soppressione', 'Gli ordini di grandezza si sottraggono.'),
    ],
)

m(
    'pf29-reticolo',
    'reticoli di diffrazione',
    [k('reticoli')],
    'alta',
    130,
    [
        vs('passo', [10, 12, 15, 16, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100]),
        vs('lam', [400, 450, 500, 550, 600, 650, 700]),
        vs('ordine', [1, 2, 3]),
    ],
    [
        'abs(passo)',
        'abs(lam)',
        'abs(ordine)',
        'max(0,1-abs(ordine*lam*100-round(ordine*lam*100/passo)*passo))',
        'max(0,100000-ordine*lam*100/passo)',
        'abs(ordine*lam*100/passo-lam*100/passo)',
        'abs(ordine*lam*100/passo-ordine*lam)',
    ],
    'ordine*lam*100/passo',
    'risposta*passo-ordine*lam*100',
    'Un reticolo con passo \\({{passo}}\\) micrometri riceve luce di \\({{lam}}\\) nanometri. Quanto vale il seno dell’angolo del massimo di ordine \\({{ordine}}\\), in centomillesimi?',
    'I massimi stanno dove \\(d\\sin\\theta=m\\lambda\\): il seno vale \\({{ordine}}\\cdot{{lam}}/{{passo}}\\), cioè \\({{risposta}}\\) centomillesimi.',
    format='\\({{valore}}\\) centomillesimi',
    distractors=[
        ('lam*100/passo', 'Quello è il massimo di primo ordine.'),
        ('ordine*lam', 'Anche il passo del reticolo entra nel conto.'),
        ('passo', 'Quello è il passo, in micrometri.'),
        ('ordine*lam*200/passo', 'La formula si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf29-potere-risolutivo',
    'potere risolutivo di un reticolo',
    [k('potere risolutivo')],
    'media',
    120,
    [vs('righe', [600, 1200, 1800, 2400, 3000, 3600, 4800, 6000, 9000, 12000]), vs('ordine', [1, 2, 3, 4])],
    [
        'abs(righe)',
        'abs(ordine)',
        'abs(righe-ordine)',
        'abs(righe*ordine-righe)',
        'abs(righe*ordine-ordine)',
        'abs(ordine-1)',
    ],
    'righe*ordine',
    'risposta-righe*ordine',
    'Un reticolo illumina \\({{righe}}\\) righe e si osserva l’ordine \\({{ordine}}\\). Quanto vale il potere risolutivo?',
    'Il potere risolutivo vale numero di righe per ordine: \\({{righe}}\\cdot{{ordine}}={{risposta}}\\), cioè quante volte la lunghezza d’onda sta nella minima differenza risolvibile.',
    format='\\({{valore}}\\)',
    distractors=[
        ('righe', 'Anche l’ordine di osservazione entra nel conto.'),
        ('ordine', 'Anche il numero delle righe entra nel conto.'),
        ('righe+ordine', 'Righe e ordine si moltiplicano.'),
        ('righe*ordine*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf29-velocita-radiali',
    'spettrografi e velocità radiali',
    [k('velocità radiali')],
    'alta',
    140,
    [
        vs('lam', [500, 600, 750, 1000, 1200, 1500, 2000, 2500, 3000]),
        vs('spost', [2, 4, 5, 8, 10, 16, 20, 25, 32, 40, 50, 64, 80, 100, 125, 160, 200, 250]),
        vs('c', [300000]),
    ],
    [
        'abs(lam)',
        'abs(spost)',
        'abs(c)',
        'max(0,1-abs(c*spost-round(c*spost/(lam*1000))*lam*1000))',
        'abs(c*spost/(lam*1000)-spost)',
        'abs(c*spost/(lam*1000)-lam)',
        'abs(c*spost/(lam*1000)-c)',
    ],
    'c*spost/(lam*1000)',
    'risposta*lam*1000-c*spost',
    'Una riga a \\({{lam}}\\) nanometri si sposta di \\({{spost}}\\) milionesimi di nanometro. Quanta velocità radiale corrisponde, in metri al secondo, con la luce a \\({{c}}\\) chilometri al secondo?',
    'L’effetto Doppler dà \\(v=c\\Delta\\lambda/\\lambda={{risposta}}\\) metri al secondo: così si scoprono i pianeti dal moto della stella.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('spost', 'Quello è lo spostamento della riga, in milionesimi di nanometro.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('c', 'Quella è la velocità della luce, in chilometri al secondo.'),
        ('c*spost/(lam*1000)*2', 'La formula si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf29-bragg',
    'legge di Bragg e raggi X',
    [k('Bragg')],
    'alta',
    130,
    [
        vs('passo', [100, 120, 150, 200, 240, 250, 300, 400, 500]),
        vs('lam', [50, 60, 75, 100, 120, 150, 200]),
        vs('ordine', [1, 2, 3]),
    ],
    [
        'abs(passo)',
        'abs(lam)',
        'abs(ordine)',
        'max(0,1-abs(ordine*lam*100-round(ordine*lam*100/(2*passo))*2*passo))',
        'max(0,100-ordine*lam*100/(2*passo))',
        'abs(ordine*lam*100/(2*passo)-ordine*lam*100/passo)',
        'abs(ordine*lam*100/(2*passo)-lam)',
    ],
    'ordine*lam*100/(2*passo)',
    'risposta*2*passo-ordine*lam*100',
    'Un cristallo ha piani distanti \\({{passo}}\\) picometri e riceve raggi X di \\({{lam}}\\) picometri. Quanto vale il seno dell’angolo di Bragg di ordine \\({{ordine}}\\), in centesimi?',
    'La legge di Bragg dà \\(2d\\sin\\theta=m\\lambda\\), quindi il seno vale \\({{risposta}}\\) centesimi.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('ordine*lam*100/passo', 'Il raggio attraversa due piani, quindi il fattore due resta al denominatore.'),
        ('lam', 'Quella è la lunghezza d’onda, in picometri.'),
        ('passo', 'Quella è la distanza fra i piani, in picometri.'),
        ('ordine*lam', 'Anche la distanza fra i piani entra nel conto.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-29')
