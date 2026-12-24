# Banca di physics-17 «Onde e suono» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-17')
k = lambda *p: cerca(C, *p)

B = Banca('physics-17', 41, 'Fisica', 'base', 'Onde e suono · modelli parametrici')
m = B.modello

m(
    'pf17-onda-meccanica',
    'onda meccanica',
    [k('onda meccanica'), k('trasversali e longitudinali')],
    'base',
    70,
    [vs('lam', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('freq', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25])],
    ['abs(lam)', 'abs(freq)', 'abs(lam-freq)', 'abs(lam*freq-lam-freq)', 'abs(freq-2)', 'abs(lam*freq-2*lam)'],
    'lam*freq',
    'risposta-lam*freq',
    'Un’onda meccanica di lunghezza d’onda \\({{lam}}\\) metri oscilla a \\({{freq}}\\) hertz. A quale velocità avanza la perturbazione?',
    'La velocità vale \\(v=\\lambda f={{lam}}\\cdot{{freq}}={{risposta}}\\) metri al secondo; a muoversi è la perturbazione, mentre il mezzo oscilla sul posto.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('lam/freq', 'Lunghezza d’onda e frequenza si moltiplicano.'),
        ('lam', 'Quella è la lunghezza d’onda, in metri.'),
        ('freq', 'Quella è la frequenza, in hertz.'),
        ('lam*freq/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf17-lunghezza-onda',
    'lunghezza d’onda, frequenza e velocità',
    [k('lunghezza d')],
    'base',
    80,
    [
        vs('vel', [120, 180, 240, 300, 330, 340, 360, 480, 600, 720, 900, 1200, 1500]),
        vs('freq', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 40, 60]),
    ],
    [
        'abs(vel)',
        'abs(freq)',
        'abs(vel-freq)',
        'max(0,1-abs(vel-round(vel/freq)*freq))',
        'abs(vel/freq-vel)',
        'abs(vel/freq-freq)',
        'abs(vel/freq-vel*freq)',
        'abs(vel/freq-1)',
    ],
    'vel/freq',
    'risposta*freq-vel',
    'Un’onda viaggia a \\({{vel}}\\) metri al secondo con frequenza \\({{freq}}\\) hertz. Quanto vale la sua lunghezza d’onda?',
    'Dalla relazione \\(v=\\lambda f\\) segue \\(\\lambda={{vel}}/{{freq}}={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vel*freq', 'Velocità e frequenza si dividono per ottenere una lunghezza.'),
        ('vel', 'Quella è la velocità, in metri al secondo.'),
        ('freq', 'Quella è la frequenza, in hertz.'),
        ('vel/freq*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf17-velocita-corda',
    'velocità su una corda',
    [k('velocità su una corda')],
    'alta',
    120,
    [
        vs('tens', [2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 36, 40, 45, 50, 72, 80, 98, 100, 128, 160, 180, 200]),
        vs('mu', [2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 40, 45, 50]),
    ],
    [
        'abs(tens)',
        'abs(mu)',
        'abs(tens-mu)',
        'max(0,1-abs(tens-round(sqrt(tens/mu))*round(sqrt(tens/mu))*mu))',
        'abs(sqrt(tens/mu)-1)',
        'abs(sqrt(tens/mu)-tens)',
        'abs(sqrt(tens/mu)-mu)',
        'abs(sqrt(tens/mu)-tens/mu)',
        'abs(sqrt(tens/mu)-tens*mu)',
        'abs(tens/mu-tens*mu)',
    ],
    'sqrt(tens/mu)',
    'risposta*risposta*mu-tens',
    'Una corda tesa con \\({{tens}}\\) newton ha densità lineare \\({{mu}}\\) chilogrammi al metro. A quale velocità corre un’onda trasversale lungo la corda?',
    'La velocità vale \\(v=\\sqrt{T/\\mu}=\\sqrt{{{tens}}/{{mu}}}={{risposta}}\\) metri al secondo: tendere la corda la rende più rapida.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('tens/mu', 'Il rapporto va estratto sotto radice.'),
        ('tens*mu', 'La densità lineare sta al denominatore.'),
        ('tens', 'Quella è la tensione, in newton.'),
        ('mu', 'Quella è la densità lineare, in chilogrammi al metro.'),
    ],
)

m(
    'pf17-potenza-onda',
    'energia e potenza di un’onda',
    [k('energia e potenza')],
    'media',
    110,
    [
        vs('ener', [120, 150, 180, 200, 240, 300, 360, 400, 480, 600, 720, 900, 1200]),
        vs('t', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]),
    ],
    [
        'abs(ener)',
        'abs(t)',
        'abs(ener-t)',
        'max(0,1-abs(ener-round(ener/t)*t))',
        'abs(ener/t-ener)',
        'abs(ener/t-t)',
        'abs(ener/t-ener*t)',
        'abs(ener/t-1)',
    ],
    'ener/t',
    'risposta*t-ener',
    'Un’onda trasporta \\({{ener}}\\) joule attraverso una sezione in \\({{t}}\\) secondi. Quanta potenza porta?',
    'La potenza vale \\({{ener}}/{{t}}={{risposta}}\\) watt, proporzionale al quadrato dell’ampiezza dell’onda.',
    format='\\({{valore}}\\ \\mathrm{W}\\)',
    distractors=[
        ('ener*t', 'Energia e tempo si dividono.'),
        ('ener', 'Quella è l’energia, in joule.'),
        ('t', 'Quello è il tempo, in secondi.'),
        ('ener/t*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf17-interferenza',
    'sovrapposizione e interferenza',
    [k('interferenza')],
    'media',
    100,
    [vs('a1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('a2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(a1)', 'abs(a2)', 'abs(a1-a2)', 'abs(a1+a2-a1)', 'abs(a1+a2-a2)', 'abs(a1+a2-2*a1)'],
    'a1+a2',
    'risposta-a1-a2',
    'Due onde della stessa frequenza, di ampiezza \\({{a1}}\\) e \\({{a2}}\\) millimetri, arrivano in fase nello stesso punto. Quanto vale l’ampiezza risultante?',
    'In fase le ampiezze si sommano: \\({{a1}}+{{a2}}={{risposta}}\\) millimetri, interferenza costruttiva.',
    format='\\({{valore}}\\ \\mathrm{mm}\\)',
    distractors=[
        ('abs(a1-a2)', 'La differenza vale per onde in opposizione di fase.'),
        ('a1', 'Anche la seconda onda contribuisce.'),
        ('a2', 'Anche la prima onda contribuisce.'),
        ('a1*a2', 'Le ampiezze si sommano, perché la sovrapposizione è lineare.'),
    ],
)

m(
    'pf17-riflessione',
    'riflessione',
    [k('riflessione'), k('onda meccanica')],
    'media',
    100,
    [
        vs('dist', [120, 150, 180, 200, 240, 300, 340, 400, 480, 600, 680, 800, 1000]),
        vs('vel', [300, 320, 330, 340, 350, 400, 500]),
    ],
    [
        'abs(dist)',
        'abs(vel)',
        'max(0,1-abs(2*dist*1000-round(2*dist*1000/vel)*vel))',
        'abs(2*dist*1000/vel-dist*1000/vel)',
        'abs(2*dist*1000/vel-vel)',
        'abs(2*dist*1000/vel-dist)',
    ],
    '2*dist*1000/vel',
    'risposta*vel-2000*dist',
    'Un suono parte verso una parete a \\({{dist}}\\) metri e torna indietro, viaggiando a \\({{vel}}\\) metri al secondo. Dopo quanti millisecondi si sente l’eco?',
    'Il suono percorre il doppio della distanza: \\(2\\cdot{{dist}}/{{vel}}={{risposta}}\\) millisecondi.',
    format='\\({{valore}}\\ \\mathrm{ms}\\)',
    distractors=[
        ('dist*1000/vel', 'Il suono percorre il tragitto di andata e quello di ritorno.'),
        ('dist', 'Quella è la distanza, in metri.'),
        ('vel', 'Quella è la velocità del suono, in metri al secondo.'),
        ('2*dist*1000/vel*2', 'Il doppio percorso è già contato.'),
    ],
)

m(
    'pf17-onde-stazionarie',
    'onde stazionarie e modi normali',
    [k('stazionarie')],
    'alta',
    120,
    [
        vs('lung', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('vel', [12, 20, 24, 30, 40, 48, 60, 80, 100, 120, 150, 200, 240]),
        vs('modo', [1, 2, 3, 4, 5]),
    ],
    [
        'abs(lung)',
        'abs(vel)',
        'abs(modo)',
        'max(0,1-abs(vel*modo-round(vel*modo/(2*lung))*2*lung))',
        'abs(vel*modo/(2*lung)-vel/(2*lung))',
        'abs(vel*modo/(2*lung)-vel*modo/lung)',
        'abs(vel*modo/(2*lung)-modo)',
    ],
    'vel*modo/(2*lung)',
    'risposta*2*lung-vel*modo',
    'Una corda lunga \\({{lung}}\\) metri, fissata agli estremi, porta onde a \\({{vel}}\\) metri al secondo. Quanto vale la frequenza del modo normale numero \\({{modo}}\\)?',
    'I modi normali hanno frequenza \\(nv/(2L)={{modo}}\\cdot{{vel}}/(2\\cdot{{lung}})={{risposta}}\\) hertz.',
    format='\\({{valore}}\\ \\mathrm{Hz}\\)',
    distractors=[
        ('vel/(2*lung)', 'Quella è la frequenza del modo fondamentale.'),
        ('vel*modo/lung', 'La corda fissata agli estremi porta mezza lunghezza d’onda nel fondamentale.'),
        ('vel*modo', 'Anche la lunghezza della corda entra nel conto.'),
        ('modo', 'Quello è il numero del modo.'),
    ],
)

m(
    'pf17-velocita-suono',
    'velocità del suono',
    [k('velocità del suono')],
    'media',
    100,
    [vs('vel', [300, 320, 330, 340, 350, 400, 500, 1500]), vs('t', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30])],
    ['abs(vel)', 'abs(t)', 'abs(vel-t)', 'abs(vel*t-vel-t)', 'abs(t-2)', 'abs(vel*t-2*vel)'],
    'vel*t',
    'risposta-vel*t',
    'Il suono viaggia a \\({{vel}}\\) metri al secondo in un mezzo. Quanta strada percorre in \\({{t}}\\) secondi?',
    'Lo spazio vale \\({{vel}}\\cdot{{t}}={{risposta}}\\) metri: la velocità del suono dipende dal mezzo e dalla sua temperatura.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vel/t', 'Velocità e tempo si moltiplicano.'),
        ('vel', 'Quella è la velocità, in metri al secondo.'),
        ('t', 'Quello è il tempo, in secondi.'),
        ('vel*t/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf17-livello-sonoro',
    'intensità e livello sonoro',
    [k('livello sonoro')],
    'alta',
    130,
    [vs('decadi', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), vs('rif', [10, 20, 30])],
    ['abs(decadi)', 'abs(rif)', 'abs(decadi-1)', 'abs(decadi*10-rif)', 'abs(decadi*10-2*rif)'],
    'decadi*10',
    'risposta-decadi*10',
    'Un suono ha intensità pari a dieci elevato a \\({{decadi}}\\) volte quella di riferimento. Quanto vale il suo livello sonoro?',
    'Il livello vale dieci volte il logaritmo decimale del rapporto: \\(10\\cdot{{decadi}}={{risposta}}\\) decibel.',
    format='\\({{valore}}\\ \\mathrm{dB}\\)',
    distractors=[
        ('decadi', 'Il livello in decibel vale dieci volte il logaritmo del rapporto.'),
        ('decadi*20', 'Il fattore venti vale per i rapporti fra ampiezze di pressione.'),
        ('rif', 'Quello è un altro dato del problema.'),
        ('decadi*100', 'Il fattore che moltiplica il logaritmo vale dieci.'),
    ],
)

m(
    'pf17-colonne-aria',
    'colonne d’aria e armoniche',
    [k('colonne d'), k('stazionarie')],
    'alta',
    130,
    [
        vs('lung', [2, 4, 5, 8, 10, 17, 20, 25, 34, 40, 50, 68, 85, 100]),
        vs('vel', [320, 330, 340, 400, 500]),
        vs('arm', [1, 3, 5, 7]),
    ],
    [
        'abs(lung)',
        'abs(vel)',
        'abs(arm)',
        'max(0,1-abs(vel*arm*100-round(vel*arm*100/(4*lung))*4*lung))',
        'abs(vel*arm*100/(4*lung)-vel*100/(4*lung))',
        'abs(vel*arm*100/(4*lung)-vel*arm*100/(2*lung))',
    ],
    'vel*arm*100/(4*lung)',
    'risposta*4*lung-vel*arm*100',
    'Una canna chiusa a un estremo è lunga \\({{lung}}\\) centimetri e porta un suono che viaggia a \\({{vel}}\\) metri al secondo. Quanto vale la frequenza dell’armonica numero \\({{arm}}\\), fra quelle che la canna lascia passare?',
    'Una canna chiusa ospita le sole armoniche dispari, con frequenza \\(nv/(4L)={{arm}}\\cdot{{vel}}/(4\\cdot{{lung/100|2}})={{risposta}}\\) hertz.',
    format='\\({{valore}}\\ \\mathrm{Hz}\\)',
    distractors=[
        ('vel*100/(4*lung)', 'Quella è la frequenza fondamentale della canna.'),
        ('vel*arm*100/(2*lung)', 'La canna chiusa ospita un quarto di lunghezza d’onda nel fondamentale.'),
        ('vel*arm', 'Anche la lunghezza della canna entra nel conto.'),
        ('arm', 'Quello è il numero dell’armonica.'),
    ],
)

m(
    'pf17-doppler',
    'effetto Doppler',
    [k('Doppler')],
    'alta',
    140,
    [
        vs('f0', [600, 720, 900, 1200, 1440, 1800, 2400, 3600, 4800, 7200]),
        vs('vs', [20, 40, 50, 60, 80, 100]),
        vs('vsuono', [300, 320, 340, 400, 500]),
    ],
    [
        'abs(f0)',
        'abs(vs)',
        'abs(vsuono)',
        'max(0,vsuono-vs)',
        'max(0,1-abs(f0*vsuono-round(f0*vsuono/(vsuono-vs))*(vsuono-vs)))',
        'abs(f0*vsuono/(vsuono-vs)-f0)',
        'abs(f0*vsuono/(vsuono-vs)-f0*vsuono/(vsuono+vs))',
        'abs(f0*vsuono/(vsuono-vs)-f0*vs/vsuono)',
    ],
    'f0*vsuono/(vsuono-vs)',
    'risposta*(vsuono-vs)-f0*vsuono',
    'Una sorgente che emette a \\({{f0}}\\) hertz si avvicina a \\({{vs}}\\) metri al secondo, con il suono che viaggia a \\({{vsuono}}\\). Quale frequenza misura chi sta fermo davanti?',
    'Con sorgente in avvicinamento \\(f=f_0v/(v-v_s)={{f0}}\\cdot{{vsuono}}/({{vsuono}}-{{vs}})={{risposta}}\\) hertz: il suono sale.',
    format='\\({{valore}}\\ \\mathrm{Hz}\\)',
    distractors=[
        ('f0*vsuono/(vsuono+vs)', 'Quella è la frequenza di una sorgente che si allontana.'),
        ('f0', 'Il moto della sorgente cambia la frequenza ricevuta.'),
        (
            'f0*vs/vsuono',
            'La formula di Doppler rapporta la velocità del suono alla sua differenza con quella della sorgente.',
        ),
        ('f0*2', 'Lo scostamento dipende dal rapporto fra le velocità.'),
    ],
)

m(
    'pf17-mach',
    'onde d’urto e numero di Mach',
    [k('Mach')],
    'media',
    110,
    [
        vs('vel', [340, 400, 500, 600, 680, 800, 1000, 1020, 1200, 1360, 1700, 2040]),
        vs('vsuono', [320, 330, 340, 400, 500]),
    ],
    [
        'abs(vel)',
        'abs(vsuono)',
        'max(0,vel-vsuono)',
        'max(0,1-abs(vel*100-round(vel*100/vsuono)*vsuono))',
        'abs(vel*100/vsuono-100)',
        'abs(vel*100/vsuono-vel)',
        'abs(vel*100/vsuono-vsuono)',
        'abs(vel-vsuono-vel*100/vsuono)',
    ],
    'vel*100/vsuono',
    'risposta*vsuono-vel*100',
    'Un velivolo viaggia a \\({{vel}}\\) metri al secondo dove il suono corre a \\({{vsuono}}\\). Quanto vale il suo numero di Mach, in centesimi?',
    'Il numero di Mach è il rapporto fra le due velocità: \\({{vel}}/{{vsuono}}\\), cioè \\({{risposta}}\\) centesimi; sopra cento nasce l’onda d’urto.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('vsuono', 'Il rapporto chiesto ha la velocità del velivolo al numeratore.'),
        ('vel', 'Quella è la velocità, in metri al secondo.'),
        ('vel-vsuono', 'Il numero di Mach nasce da un rapporto.'),
        ('vel*100/vsuono*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf17-dispersione',
    'dispersione, velocità di fase e di gruppo',
    [k('dispersione')],
    'alta',
    130,
    [vs('fase', [20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 100, 120]), vs('scarto', [2, 4, 5, 6, 8, 10, 12, 15, 20, 25])],
    ['abs(fase)', 'abs(scarto)', 'max(0,fase-scarto)', 'abs(fase-2*scarto)', 'abs(fase-scarto-scarto)'],
    'fase-scarto',
    'risposta-fase+scarto',
    'In un mezzo dispersivo la velocità di fase vale \\({{fase}}\\) metri al secondo e quella di gruppo le sta sotto di \\({{scarto}}\\). Quanto vale la velocità di gruppo?',
    'La velocità di gruppo vale \\({{fase}}-{{scarto}}={{risposta}}\\) metri al secondo, ed è quella con cui viaggia l’energia del pacchetto.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('fase+scarto', 'La velocità di gruppo sta sotto quella di fase, nel caso descritto.'),
        ('fase', 'Quella è la velocità di fase.'),
        ('scarto', 'Quello è lo scarto fra le due velocità.'),
        ('fase*2-scarto', 'La velocità di fase entra nel conto una volta sola.'),
    ],
)

m(
    'pf17-impedenza',
    'impedenza',
    [k('impedenza')],
    'media',
    110,
    [
        vs('dens', [800, 1000, 1200, 1500, 2000, 2500, 3000]),
        vs('vel', [300, 340, 400, 500, 1000, 1500, 2000, 3000, 5000]),
    ],
    [
        'abs(dens)',
        'abs(vel)',
        'abs(dens-vel)',
        'abs(dens*vel-dens-vel)',
        'abs(dens*vel-2*dens)',
        'abs(dens+vel-dens*vel/2)',
    ],
    'dens*vel',
    'risposta-dens*vel',
    'Un mezzo ha densità \\({{dens}}\\) chilogrammi al metro cubo e vi si propaga il suono a \\({{vel}}\\) metri al secondo. Quanto vale la sua impedenza acustica?',
    'L’impedenza acustica vale \\(\\rho v={{dens}}\\cdot{{vel}}={{risposta}}\\) unità del sistema internazionale: il salto fra due impedenze decide quanta onda si riflette.',
    format='\\({{valore}}\\ \\mathrm{kg/(m^2 s)}\\)',
    distractors=[
        ('dens+vel', 'Densità e velocità si moltiplicano.'),
        ('dens', 'Quella è la densità, in chilogrammi al metro cubo.'),
        ('vel', 'Quella è la velocità, in metri al secondo.'),
        ('dens*vel/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf17-campionamento',
    'analisi di Fourier e campionamento',
    [k('Fourier')],
    'media',
    120,
    [
        vs('fmax', [100, 200, 250, 400, 500, 1000, 2000, 2500, 4000, 5000, 8000, 10000, 20000]),
        vs('durata', [2, 4, 5, 8, 10, 20]),
    ],
    ['abs(fmax)', 'abs(durata)', 'abs(fmax-durata)', 'abs(fmax*2-fmax)', 'abs(fmax*2-durata)', 'abs(durata-1)'],
    'fmax*2',
    'risposta-fmax*2',
    'Un segnale contiene componenti di Fourier fino a \\({{fmax}}\\) hertz e va campionato per \\({{durata}}\\) secondi. Quale frequenza di campionamento serve come minimo?',
    'Il teorema del campionamento chiede almeno il doppio della frequenza massima: \\(2\\cdot{{fmax}}={{risposta}}\\) campioni al secondo.',
    format='\\({{valore}}\\ \\mathrm{Hz}\\)',
    distractors=[
        ('fmax', 'Campionare alla frequenza massima lascia confondere le componenti.'),
        (
            'fmax*durata',
            'La durata decide quanti campioni servono in tutto, mentre la soglia dipende dalla frequenza massima.',
        ),
        ('fmax/2', 'La soglia di campionamento sta sopra la frequenza massima del segnale.'),
        ('durata', 'Quella è la durata, in secondi.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-17')
