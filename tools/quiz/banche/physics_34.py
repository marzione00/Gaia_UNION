# Banca di physics-34 «Induzione, circuiti oscillanti e radio» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-34')
k = lambda *p: cerca(C, *p)

B = Banca('physics-34', 58, 'Fisica', 'base', 'Induzione, circuiti oscillanti e radio · modelli parametrici')
m = B.modello

m(
    'pf34-faraday',
    'legge di Faraday',
    [k('Faraday')],
    'base',
    100,
    [
        vs('dflusso', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240, 360]),
        vs('t', [2, 3, 4, 5, 6, 8, 10, 12, 15]),
    ],
    [
        'abs(dflusso)',
        'abs(t)',
        'abs(dflusso-t)',
        'max(0,1-abs(dflusso-round(dflusso/t)*t))',
        'abs(dflusso/t-dflusso)',
        'abs(dflusso/t-t)',
        'abs(dflusso/t-dflusso*t)',
        'abs(dflusso/t-1)',
    ],
    'dflusso/t',
    'risposta*t-dflusso',
    'Il flusso attraverso una spira cambia di \\({{dflusso}}\\) milliweber in \\({{t}}\\) millisecondi. Quanto vale la forza elettromotrice indotta, in volt?',
    'La legge di Faraday dà \\(\\varepsilon=\\Delta\\Phi/\\Delta t={{dflusso}}/{{t}}={{risposta}}\\) volt.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('dflusso*t', 'Variazione di flusso e tempo si dividono.'),
        ('dflusso', 'Quella è la variazione di flusso, in milliweber.'),
        ('t', 'Quello è il tempo, in millisecondi.'),
        ('dflusso/t*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf34-lenz',
    'legge di Lenz',
    [k('Lenz'), k('Faraday')],
    'media',
    110,
    [vs('dflusso', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180]), vs('t', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(dflusso)',
        'abs(t)',
        'abs(dflusso-t)',
        'max(0,1-abs(dflusso-round(dflusso/t)*t))',
        'abs(dflusso/t-dflusso)',
        'abs(dflusso/t-t)',
        'abs(dflusso/t-1)',
    ],
    '0-dflusso/t',
    'risposta*t+dflusso',
    'Il flusso attraverso una spira cresce di \\({{dflusso}}\\) milliweber in \\({{t}}\\) millisecondi. Quanto vale la forza elettromotrice indotta, con il segno della legge di Lenz?',
    'La legge di Lenz porta il segno meno: \\(-{{dflusso}}/{{t}}={{risposta}}\\) volt, perché la corrente indotta si oppone alla variazione che la genera.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('dflusso/t', 'La corrente indotta si oppone alla variazione, quindi il segno è negativo.'),
        ('0-dflusso*t', 'Variazione di flusso e tempo si dividono.'),
        ('0-dflusso', 'Quella è la variazione di flusso, in milliweber.'),
        ('0-t', 'Quello è il tempo, in millisecondi.'),
    ],
)

m(
    'pf34-campi-indotti',
    'campi elettrici indotti',
    [k('campi elettrici indotti')],
    'alta',
    130,
    [vs('fem', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('perimetro', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(fem)',
        'abs(perimetro)',
        'max(0,1-abs(fem-round(fem/perimetro)*perimetro))',
        'abs(fem/perimetro-fem)',
        'abs(fem/perimetro-perimetro)',
        'abs(fem/perimetro-fem*perimetro)',
        'abs(fem/perimetro-1)',
    ],
    'fem/perimetro',
    'risposta*perimetro-fem',
    'Un campo magnetico variabile induce \\({{fem}}\\) volt lungo un anello di perimetro \\({{perimetro}}\\) metri. Quanto vale il campo elettrico indotto lungo l’anello?',
    'Il campo indotto vale la forza elettromotrice divisa per il percorso: \\({{fem}}/{{perimetro}}={{risposta}}\\) volt al metro, e le sue linee si chiudono su sé stesse.',
    format='\\({{valore}}\\ \\mathrm{V/m}\\)',
    distractors=[
        ('fem*perimetro', 'Forza elettromotrice e percorso si dividono.'),
        ('fem', 'Quella è la forza elettromotrice, in volt.'),
        ('perimetro', 'Quello è il perimetro, in metri.'),
        ('fem/perimetro*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf34-fem-moto',
    'forza elettromotrice di moto',
    [k('forza elettromotrice di moto')],
    'media',
    120,
    [
        vs('campo', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('lung', [2, 3, 4, 5, 6, 8, 10, 12, 15]),
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(campo)',
        'abs(lung)',
        'abs(vel)',
        'abs(campo*lung*vel-campo*lung)',
        'abs(campo*lung*vel-lung*vel)',
        'abs(vel-1)',
        'abs(lung-1)',
    ],
    'campo*lung*vel',
    'risposta-campo*lung*vel',
    'Una sbarra lunga \\({{lung}}\\) metri scorre a \\({{vel}}\\) metri al secondo dentro un campo di \\({{campo}}\\) millitesla perpendicolare. Quanto vale la forza elettromotrice di moto, in millivolt?',
    'La forza elettromotrice vale \\(Blv={{campo}}\\cdot{{lung}}\\cdot{{vel}}={{risposta}}\\) millivolt.',
    format='\\({{valore}}\\ \\mathrm{mV}\\)',
    distractors=[
        ('campo*lung', 'Anche la velocità entra nel conto.'),
        ('lung*vel', 'Anche il campo magnetico entra nel conto.'),
        ('campo*vel', 'Anche la lunghezza della sbarra entra nel conto.'),
        ('campo*lung*vel/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf34-induttanza',
    'induttanza e circuiti RL',
    [k('circuiti RL')],
    'media',
    120,
    [vs('ind', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('res', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(ind)',
        'abs(res)',
        'abs(ind-res)',
        'max(0,1-abs(ind-round(ind/res)*res))',
        'abs(ind/res-ind*res)',
        'abs(ind/res-ind)',
        'abs(ind/res-res)',
        'abs(ind/res-1)',
    ],
    'ind/res',
    'risposta*res-ind',
    'Un circuito RL ha induttanza \\({{ind}}\\) millihenry e resistenza \\({{res}}\\) ohm. Quanto vale la costante di tempo, in millisecondi?',
    'La costante di tempo vale \\(\\tau=L/R={{ind}}/{{res}}={{risposta}}\\) millisecondi: dopo una costante la corrente ha quasi due terzi del valore finale.',
    format='\\({{valore}}\\ \\mathrm{ms}\\)',
    distractors=[
        ('ind*res', 'Induttanza e resistenza si dividono.'),
        ('ind', 'Quella è l’induttanza, in millihenry.'),
        ('res', 'Quella è la resistenza, in ohm.'),
        ('ind/res*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf34-energia-magnetica',
    'energia del campo magnetico',
    [k('energia del campo magnetico')],
    'media',
    120,
    [vs('ind', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('corr', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(ind)',
        'abs(corr)',
        'abs(corr-1)',
        'max(0,1-abs(ind*corr*corr-round(ind*corr*corr/2)*2))',
        'abs(ind*corr*corr/2-ind*corr)',
        'abs(ind*corr*corr/2-ind*corr*corr)',
        'abs(ind*corr*corr/2-ind)',
    ],
    'ind*corr*corr/2',
    'risposta*2-ind*corr*corr',
    'Un’induttanza da \\({{ind}}\\) millihenry porta \\({{corr}}\\) ampere. Quanta energia immagazzina il campo magnetico, in millijoule?',
    'L’energia vale \\(LI^2/2={{ind}}\\cdot{{corr}}^2/2={{risposta}}\\) millijoule.',
    format='\\({{valore}}\\ \\mathrm{mJ}\\)',
    distractors=[
        ('ind*corr*corr', 'Il fattore un mezzo accompagna l’energia dell’induttanza.'),
        ('ind*corr', 'Quello è il flusso concatenato, in milliweber.'),
        ('ind*corr/2', 'La corrente entra al quadrato.'),
        ('corr*corr/2', 'Anche l’induttanza entra nel conto.'),
    ],
)

m(
    'pf34-mutua',
    'mutua induttanza e trasformatori',
    [k('mutua induttanza')],
    'media',
    120,
    [
        vs('v1', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 220, 240]),
        vs('n1', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('n2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]),
    ],
    [
        'abs(v1)',
        'abs(n1)',
        'abs(n2)',
        'abs(n1-n2)',
        'max(0,1-abs(v1*n2-round(v1*n2/n1)*n1))',
        'abs(v1*n2/n1-v1)',
        'abs(v1*n2/n1-v1*n1/n2)',
        'abs(v1*n2/n1-n2)',
    ],
    'v1*n2/n1',
    'risposta*n1-v1*n2',
    'Un trasformatore ideale ha \\({{n1}}\\) spire al primario e \\({{n2}}\\) al secondario, con \\({{v1}}\\) volt in entrata. Quanta tensione esce?',
    'Le tensioni stanno come le spire: \\({{v1}}\\cdot{{n2}}/{{n1}}={{risposta}}\\) volt, e la mutua induttanza trasferisce la potenza fra i due avvolgimenti.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('v1*n1/n2', 'Il rapporto fra le spire va preso con il secondario al numeratore.'),
        ('v1', 'Il rapporto fra le spire cambia la tensione.'),
        ('v1*n2', 'Le spire del primario stanno al denominatore.'),
        ('n2', 'Quelle sono le spire del secondario.'),
    ],
)

m(
    'pf34-lc',
    'oscillazioni LC',
    [k('oscillazioni LC')],
    'alta',
    130,
    [
        vs('ind', [2, 8, 18, 32, 50, 72, 98, 128, 162, 200, 242, 288, 450, 512]),
        vs('cap', [1, 2, 4, 8, 9, 16, 18, 25, 32, 50]),
    ],
    [
        'abs(ind)',
        'abs(cap)',
        'abs(ind-cap)',
        'max(0,1-abs(ind-round(sqrt(ind/cap))*round(sqrt(ind/cap))*cap))',
        'abs(sqrt(ind/cap)-1)',
        'abs(sqrt(ind/cap)-ind)',
        'abs(sqrt(ind/cap)-cap)',
        'abs(sqrt(ind/cap)-ind/cap)',
    ],
    'sqrt(ind/cap)',
    'risposta*risposta*cap-ind',
    'Un circuito LC ha induttanza \\({{ind}}\\) unità e capacità \\({{cap}}\\) unità. Quanto vale la radice del loro rapporto, che dà l’impedenza caratteristica?',
    'L’impedenza caratteristica vale \\(\\sqrt{L/C}=\\sqrt{{{ind}}/{{cap}}}={{risposta}}\\) nelle unità scelte, mentre la pulsazione di oscillazione vale l’inverso della radice del prodotto.',
    format='\\({{valore}}\\)',
    distractors=[
        ('ind/cap', 'Il rapporto va estratto sotto radice.'),
        ('ind*cap', 'Il prodotto entra nella pulsazione, mentre qui serve il rapporto.'),
        ('ind', 'Quella è l’induttanza.'),
        ('cap', 'Quella è la capacità.'),
    ],
)

m(
    'pf34-qualita',
    'risonanza e fattore di qualità',
    [k('fattore di qualità')],
    'alta',
    130,
    [
        vs('f0', [120, 180, 240, 300, 360, 480, 600, 720, 900, 1200, 1800, 2400]),
        vs('larghezza', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(f0)',
        'abs(larghezza)',
        'max(0,f0-larghezza)',
        'max(0,1-abs(f0-round(f0/larghezza)*larghezza))',
        'abs(f0/larghezza-f0)',
        'abs(f0/larghezza-larghezza)',
        'abs(f0/larghezza-f0*larghezza)',
    ],
    'f0/larghezza',
    'risposta*larghezza-f0',
    'Un circuito risuona a \\({{f0}}\\) kilohertz con larghezza di banda \\({{larghezza}}\\) kilohertz. Quanto vale il fattore di qualità?',
    'Il fattore di qualità vale \\(Q=f_0/\\Delta f={{f0}}/{{larghezza}}={{risposta}}\\): più è alto, più la risonanza è stretta.',
    format='\\({{valore}}\\)',
    distractors=[
        ('f0*larghezza', 'Frequenza e larghezza di banda si dividono.'),
        ('f0', 'Quella è la frequenza di risonanza, in kilohertz.'),
        ('larghezza', 'Quella è la larghezza di banda, in kilohertz.'),
        ('f0/larghezza*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf34-impedenza',
    'corrente alternata e impedenza',
    [k('impedenza')],
    'alta',
    130,
    [
        vs('res', [3, 4, 5, 6, 8, 9, 12, 15, 16, 20, 21, 24, 28, 30, 35, 40]),
        vs('reat', [3, 4, 5, 6, 8, 9, 12, 15, 16, 20, 21, 24, 28, 30, 35, 40]),
    ],
    [
        'abs(res)',
        'abs(reat)',
        'abs(res-reat)',
        'max(0,1-abs(res*res+reat*reat-round(sqrt(res*res+reat*reat))*round(sqrt(res*res+reat*reat))))',
        'abs(sqrt(res*res+reat*reat)-res-reat)',
        'abs(sqrt(res*res+reat*reat)-abs(res-reat))',
    ],
    'sqrt(res*res+reat*reat)',
    'risposta*risposta-res*res-reat*reat',
    'Un circuito in alternata ha resistenza \\({{res}}\\) ohm e reattanza netta \\({{reat}}\\) ohm. Quanto vale l’impedenza?',
    'Resistenza e reattanza si compongono con il teorema di Pitagora: \\(\\sqrt{{{res}}^2+{{reat}}^2}={{risposta}}\\) ohm.',
    format='\\({{valore}}\\ \\mathrm{\\Omega}\\)',
    distractors=[
        ('res+reat', 'Resistenza e reattanza stanno in quadratura, quindi si compongono con Pitagora.'),
        ('abs(res-reat)', 'La differenza riguarda le due reattanze fra loro.'),
        ('res', 'Anche la reattanza contribuisce all’impedenza.'),
        ('reat', 'Anche la resistenza contribuisce all’impedenza.'),
    ],
)

m(
    'pf34-radio',
    'ricevitori radio',
    [k('ricevitori radio')],
    'media',
    130,
    [
        vs('freq', [2, 3, 4, 5, 6, 10, 12, 15, 20, 25, 30, 50, 60, 75, 100, 150]),
        vs('c', [300]),
        vs('canale', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(freq)',
        'abs(c)',
        'abs(canale)',
        'abs(c/freq-canale)',
        'max(0,1-abs(c-round(c/freq)*freq))',
        'abs(c/freq-c)',
        'abs(c/freq-freq)',
        'abs(c/freq-c*freq)',
        'abs(c/freq-1)',
    ],
    'c/freq',
    'risposta*freq-c',
    'Un ricevitore si sintonizza sul canale \\({{canale}}\\), a \\({{freq}}\\) megahertz. Quanto vale la lunghezza d’onda ricevuta, in metri, con la luce a \\({{c}}\\) milioni di metri al secondo?',
    'La lunghezza d’onda vale \\({{c}}/{{freq}}={{risposta}}\\) metri, e l’antenna si dimensiona su una sua frazione.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('c*freq', 'Velocità e frequenza si dividono.'),
        ('freq', 'Quella è la frequenza, in megahertz.'),
        ('canale', 'Quello è il numero del canale.'),
        ('c/freq*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf34-sondaggi',
    'sondaggi a induzione',
    [k('sondaggi a induzione')],
    'alta',
    140,
    [
        vs(
            'segnale',
            [
                96,
                120,
                128,
                160,
                192,
                240,
                256,
                320,
                384,
                480,
                512,
                576,
                640,
                768,
                960,
                1024,
                1152,
                1280,
                1536,
                1920,
                2560,
                3840,
            ],
        ),
        vs('dim', [1, 2, 3, 4, 5, 6]),
    ],
    [
        'abs(segnale)',
        'abs(dim)',
        'max(0,1-abs(segnale-round(segnale/pow(2,dim))*pow(2,dim)))',
        'abs(segnale/pow(2,dim)-segnale)',
        'abs(segnale/pow(2,dim)-segnale/dim)',
        'abs(segnale/pow(2,dim)-dim)',
    ],
    'segnale/pow(2,dim)',
    'risposta*pow(2,dim)-segnale',
    'Un sondaggio a induzione legge \\({{segnale}}\\) unità in superficie, e ogni profondità di dimezzamento riduce il segnale a metà. Quanto resta dopo \\({{dim}}\\) profondità di dimezzamento?',
    'Il segnale cala in modo esponenziale con la profondità: \\({{segnale}}/2^{{dim}}={{risposta}}\\) unità, e la profondità di pelle dipende dalla conducibilità del terreno.',
    format='\\({{valore}}\\)',
    distractors=[
        ('segnale/dim', 'Il calo è esponenziale, quindi ogni profondità dimezza il valore precedente.'),
        ('segnale', 'Il segnale cala scendendo in profondità.'),
        ('segnale*pow(2,dim)', 'Il segnale cala scendendo in profondità.'),
        ('dim', 'Quello è il numero delle profondità di dimezzamento.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-34')
