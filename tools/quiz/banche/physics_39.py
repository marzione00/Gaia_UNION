# Banca di physics-39 «Fissione, fusione e stelle» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-39')
k = lambda *p: cerca(C, *p)

B = Banca('physics-39', 63, 'Fisica', 'base', 'Fissione, fusione e stelle · modelli parametrici')
m = B.modello

m(
    'pf39-fissione',
    'fissione e reazione a catena',
    [k('fissione')],
    'media',
    120,
    [vs('n0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('gen', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(n0)', 'abs(gen)', 'abs(n0-gen)', 'abs(n0*pow(2,gen)-n0)', 'abs(n0*pow(2,gen)-gen)', 'abs(gen-1)'],
    'n0*pow(2,gen)',
    'risposta-n0*pow(2,gen)',
    'In una catena di fissione ogni neutrone ne libera due nella generazione seguente, partendo da \\({{n0}}\\) neutroni. Quanti neutroni ci sono dopo \\({{gen}}\\) generazioni?',
    'La catena raddoppia a ogni generazione: \\({{n0}}\\cdot2^{{gen}}={{risposta}}\\) neutroni, e un fattore di moltiplicazione sopra uno la rende divergente.',
    format='\\({{valore}}\\) neutroni',
    distractors=[
        ('n0*gen', 'La crescita è esponenziale, perché ogni neutrone ne libera due.'),
        ('n0', 'Quello è il numero di partenza.'),
        ('gen', 'Quello è il numero delle generazioni.'),
        ('n0*pow(2,gen)*2', 'Le generazioni sono già contate tutte.'),
    ],
)

m(
    'pf39-reattore',
    'reattore nucleare e neutroni ritardati',
    [k('reattore nucleare')],
    'alta',
    130,
    [
        vs(
            'fissioni',
            [
                100,
                120,
                125,
                150,
                200,
                240,
                250,
                300,
                375,
                400,
                500,
                600,
                625,
                750,
                800,
                1000,
                1200,
                1250,
                1500,
                2000,
                2500,
                5000,
            ],
        ),
        vs('ritardati', [1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50]),
    ],
    [
        'abs(fissioni)',
        'abs(ritardati)',
        'max(0,1-abs(fissioni*ritardati-round(fissioni*ritardati/1000)*1000))',
        'abs(fissioni*ritardati/1000-fissioni)',
        'abs(fissioni*ritardati/1000-ritardati)',
        'abs(fissioni*ritardati/1000-fissioni*ritardati)',
    ],
    'fissioni*ritardati/1000',
    'risposta*1000-fissioni*ritardati',
    'In un reattore nascono \\({{fissioni}}\\) neutroni di fissione per unità di tempo e il \\({{ritardati/10|1}}\\) per cento arriva in ritardo. Quanti neutroni ritardati compaiono?',
    'I neutroni ritardati sono \\({{fissioni}}\\cdot{{ritardati/10|1}}/100={{risposta}}\\): pochissimi, e proprio loro rendono governabile il reattore.',
    format='\\({{valore}}\\)',
    distractors=[
        ('fissioni', 'Soltanto una piccola frazione dei neutroni arriva in ritardo.'),
        ('ritardati', 'Quella è la percentuale, in decimi di punto.'),
        ('fissioni*ritardati', 'La percentuale va divisa per cento.'),
        ('fissioni*ritardati/100', 'La percentuale si legge in decimi di punto.'),
    ],
)

m(
    'pf39-oklo',
    'reattore naturale di Oklo',
    [k('Oklo')],
    'alta',
    140,
    [
        vs('oggi', [7, 8, 9, 12, 15, 18, 20, 24, 30, 36, 45, 60, 72, 90, 120, 144, 180, 240, 360, 720]),
        vs('dim', [1, 2, 3, 4, 5, 6]),
    ],
    ['abs(oggi)', 'abs(dim)', 'abs(oggi-dim)', 'abs(oggi*pow(2,dim)-oggi)', 'abs(oggi*pow(2,dim)-dim)'],
    'oggi*pow(2,dim)',
    'risposta-oggi*pow(2,dim)',
    'Oggi l’uranio-235 vale \\({{oggi}}\\) parti su mille dell’uranio naturale, e all’epoca di Oklo erano passati \\({{dim}}\\) tempi di dimezzamento in meno. Quanto valeva allora, contando soltanto quel dimezzamento?',
    'Risalendo i dimezzamenti si trova \\({{oggi}}\\cdot2^{{dim}}={{risposta}}\\) parti su mille: con quella ricchezza l’acqua di falda bastava a far partire la catena.',
    format='\\({{valore}}\\) parti su mille',
    distractors=[
        ('oggi', 'Quello è il valore attuale.'),
        ('oggi*dim', 'Il calo è esponenziale, quindi ogni tempo dimezza il valore.'),
        ('dim', 'Quello è il numero dei dimezzamenti.'),
        ('oggi*pow(2,dim)*2', 'I dimezzamenti sono già contati tutti.'),
    ],
)

m(
    'pf39-barriera',
    'barriera coulombiana ed effetto tunnel',
    [k('barriera coulombiana')],
    'alta',
    140,
    [
        vs('z1', [1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 26]),
        vs('z2', [1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 26]),
        vs('barriera', [2, 3, 4, 5, 6, 8, 10]),
    ],
    ['abs(z1)', 'abs(z2)', 'abs(barriera)', 'abs(z1*z2*barriera-z1*z2)', 'abs(z1*z2*barriera-barriera)', 'abs(z1-z2)'],
    'z1*z2*barriera',
    'risposta-z1*z2*barriera',
    'Due nuclei di carica \\({{z1}}\\) e \\({{z2}}\\) devono superare una barriera proporzionale al prodotto delle cariche, con costante \\({{barriera}}\\) unità. Quanto vale la barriera?',
    'La barriera coulombiana vale \\({{z1}}\\cdot{{z2}}\\cdot{{barriera}}={{risposta}}\\) unità: cresce con le cariche, e il tunnel permette la fusione anche sotto quella soglia.',
    format='\\({{valore}}\\)',
    distractors=[
        ('z1*z2', 'Anche la costante della barriera entra nel conto.'),
        ('z1+z2', 'Le cariche si moltiplicano fra loro.'),
        ('barriera', 'Quella è la costante della barriera.'),
        ('z1*z2*barriera/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf39-gamow',
    'picco di Gamow',
    [k('Gamow')],
    'alta',
    140,
    [vs('kt', [1, 2, 3, 4, 5, 6, 8, 10]), vs('fattore', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(kt)', 'abs(fattore)', 'abs(kt-fattore)', 'abs(kt*fattore-kt)', 'abs(kt*fattore-fattore)', 'abs(fattore-1)'],
    'kt*fattore',
    'risposta-kt*fattore',
    'In una stella l’energia termica tipica vale \\({{kt}}\\) unità e il picco di Gamow cade a \\({{fattore}}\\) volte quell’energia. A quale energia avviene la maggior parte delle fusioni?',
    'Il picco di Gamow cade sopra l’energia termica tipica: \\({{kt}}\\cdot{{fattore}}={{risposta}}\\) unità, dove il tunnel e la coda di Maxwell si incontrano meglio.',
    format='\\({{valore}}\\)',
    distractors=[
        ('kt', 'Quella è l’energia termica tipica.'),
        ('fattore', 'Quello è il fattore di posizione del picco.'),
        ('kt+fattore', 'Il fattore moltiplica l’energia termica.'),
        ('kt*fattore/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf39-protone-protone',
    'catena protone-protone',
    [k('protone-protone')],
    'media',
    130,
    [vs('energia', [26, 27]), vs('cicli', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 50, 100])],
    [
        'abs(energia)',
        'abs(cicli)',
        'abs(energia-cicli)',
        'abs(energia*cicli-energia)',
        'abs(energia*cicli-cicli)',
        'abs(cicli-1)',
    ],
    'energia*cicli',
    'risposta-energia*cicli',
    'Ogni catena protone-protone libera circa \\({{energia}}\\) megaelettronvolt. Quanta energia liberano \\({{cicli}}\\) catene?',
    'L’energia totale vale \\({{energia}}\\cdot{{cicli}}={{risposta}}\\) megaelettronvolt, e questa catena alimenta le stelle come il Sole.',
    format='\\({{valore}}\\ \\mathrm{MeV}\\)',
    distractors=[
        ('energia', 'Quella è l’energia di una sola catena.'),
        ('cicli', 'Quello è il numero delle catene.'),
        ('energia+cicli', 'L’energia per catena va moltiplicata per il numero delle catene.'),
        ('energia*cicli/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf39-cno',
    'ciclo CNO',
    [k('CNO')],
    'alta',
    140,
    [vs('p0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('fat', [2, 3, 4])],
    [
        'abs(p0)',
        'abs(fat)',
        'abs(fat-1)',
        'abs(p0*pow(fat,4)-p0*fat)',
        'abs(p0*pow(fat,4)-p0*fat*fat)',
        'abs(p0*pow(fat,4)-p0)',
        'abs(p0-1)',
    ],
    'p0*pow(fat,4)',
    'risposta-p0*pow(fat,4)',
    'La potenza della catena protone-protone va circa come la quarta potenza della temperatura. Partendo da \\({{p0}}\\) unità, quanto vale a temperatura \\({{fat}}\\) volte maggiore?',
    'La potenza cresce con la quarta potenza: \\({{p0}}\\cdot{{fat}}^4={{risposta}}\\) unità. Nel ciclo CNO l’esponente è circa sedici, e per questo nelle stelle massicce, più calde, il CNO supera la catena protone-protone.',
    format='\\({{valore}}\\)',
    distractors=[
        ('p0*fat', 'La dipendenza dalla temperatura è assai più ripida.'),
        ('p0*fat*fat', 'La dipendenza dalla temperatura è assai più ripida.'),
        ('p0', 'Una temperatura diversa cambia la potenza.'),
        ('p0*pow(fat,8)', 'Per la catena protone-protone l’esponente vale circa quattro.'),
    ],
)

m(
    'pf39-struttura-stelle',
    'struttura interna delle stelle',
    [k('struttura interna')],
    'alta',
    140,
    [
        vs('centro', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('frazione', [10, 20, 25, 40, 50, 60, 75, 80]),
    ],
    [
        'abs(centro)',
        'abs(frazione)',
        'abs(frazione-100)',
        'max(0,1-abs(centro*frazione-round(centro*frazione/100)*100))',
        'abs(centro*frazione/100-centro*(100-frazione)/100)',
        'abs(centro*frazione/100-centro)',
        'abs(centro*frazione/100-frazione)',
    ],
    'centro*frazione/100',
    'risposta*100-centro*frazione',
    'Nel nucleo di una stella si producono \\({{centro}}\\) unità di energia e il \\({{frazione}}\\) per cento viene trasportato per radiazione. Quanta energia viaggia per radiazione?',
    'La parte radiativa vale \\({{centro}}\\cdot{{frazione}}/100={{risposta}}\\) unità, e il resto viaggia per convezione.',
    format='\\({{valore}}\\)',
    distractors=[
        ('centro*(100-frazione)/100', 'Quella è la parte trasportata per convezione.'),
        ('centro', 'Soltanto una frazione viaggia per radiazione.'),
        ('frazione', 'Quella è la percentuale.'),
        ('centro*100/frazione', 'La percentuale moltiplica l’energia prodotta.'),
    ],
)

m(
    'pf39-neutrini',
    'neutrini solari e oscillazioni',
    [k('neutrini solari')],
    'alta',
    140,
    [vs('attesi', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]), vs('frazione', [25, 30, 33, 40, 50, 60])],
    [
        'abs(attesi)',
        'abs(frazione)',
        'abs(frazione-100)',
        'max(0,1-abs(attesi*frazione-round(attesi*frazione/100)*100))',
        'abs(attesi*frazione/100-attesi)',
        'abs(attesi*frazione/100-frazione)',
        'abs(attesi*frazione/100-attesi*(100-frazione)/100)',
    ],
    'attesi*frazione/100',
    'risposta*100-attesi*frazione',
    'Un rivelatore attende \\({{attesi}}\\) neutrini elettronici dal Sole e ne misura il \\({{frazione}}\\) per cento. Quanti ne conta?',
    'Ne conta \\({{attesi}}\\cdot{{frazione}}/100={{risposta}}\\): gli altri sono cambiati sapore lungo il percorso, ed è questa l’oscillazione dei neutrini.',
    format='\\({{valore}}\\) neutrini',
    distractors=[
        ('attesi', 'Il conto misurato resta sotto quello atteso.'),
        ('attesi*(100-frazione)/100', 'Quelli sono i neutrini mancanti all’appello.'),
        ('frazione', 'Quella è la percentuale misurata.'),
        ('attesi*100/frazione', 'La percentuale moltiplica il numero atteso.'),
    ],
)

m(
    'pf39-massa-luminosita',
    'massa, luminosità e durata delle stelle',
    [k('durata delle stelle')],
    'alta',
    140,
    [vs('massa', [4, 9, 16, 25]), vs('durata', [9000, 9500, 10000, 10500, 11000, 12000])],
    ['abs(massa)', 'abs(durata)'],
    'durata/(massa*massa*sqrt(massa))',
    '(risposta*risposta*pow(massa,5)-durata*durata)/(durata*durata)',
    'Una stella di massa solare vive circa \\({{durata}}\\) milioni di anni, e la durata va come l’inverso della potenza 2,5 della massa. Quanto vive una stella di \\({{massa}}\\) masse solari?',
    'La luminosità va circa come la potenza 3,5 della massa e il combustibile come la massa, quindi la durata vale \\({{durata}}/{{massa}}^{2{,}5}={{risposta|1}}\\) milioni di anni: le stelle grandi bruciano in fretta.',
    format='\\({{valore|1}}\\) milioni di anni',
    distractors=[
        ('durata/massa', 'La durata cala con la potenza 2,5 della massa.'),
        ('durata', 'Una massa maggiore accorcia la vita della stella.'),
        (
            'durata/(massa*massa*massa*sqrt(massa))',
            'La potenza 3,5 riguarda la luminosità, mentre la stella grande ha anche più combustibile.',
        ),
        ('durata/sqrt(massa)', 'L’esponente è 2,5: la radice quadrata da sola lascia fuori il quadrato della massa.'),
    ],
)

m(
    'pf39-elio',
    'fusione dell’elio e nucleosintesi',
    [k('fusione dell')],
    'media',
    130,
    [
        vs('nuclei', [3]),
        vs('massa', [4]),
        vs('cicli', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 24, 25, 30, 36, 40, 50, 60, 75, 100]),
    ],
    [
        'abs(nuclei)',
        'abs(massa)',
        'abs(cicli)',
        'abs(nuclei*massa*cicli-nuclei*massa)',
        'abs(nuclei*massa*cicli-cicli)',
        'abs(cicli-1)',
    ],
    'nuclei*massa*cicli',
    'risposta-nuclei*massa*cicli',
    'Il processo tre alfa unisce \\({{nuclei}}\\) nuclei di elio, ciascuno con numero di massa \\({{massa}}\\), per formare carbonio. Quanti nucleoni servono per \\({{cicli}}\\) processi?',
    'Ogni processo impegna \\({{nuclei}}\\cdot{{massa}}={{nuclei*massa}}\\) nucleoni, quindi in tutto \\({{risposta}}\\): da qui parte la nucleosintesi degli elementi più pesanti.',
    format='\\({{valore}}\\) nucleoni',
    distractors=[
        ('nuclei*massa', 'Quello è il conto di un solo processo.'),
        ('cicli', 'Quello è il numero dei processi.'),
        ('massa*cicli', 'Anche il numero dei nuclei di elio entra nel conto.'),
        ('nuclei*cicli', 'Anche il numero di massa dell’elio entra nel conto.'),
    ],
)

m(
    'pf39-lawson',
    'fusione controllata e criterio di Lawson',
    [k('Lawson')],
    'alta',
    140,
    [vs('densita', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('tempo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30])],
    [
        'abs(densita)',
        'abs(tempo)',
        'abs(densita-tempo)',
        'abs(densita*tempo-densita-tempo)',
        'abs(tempo-1)',
        'abs(densita*tempo-2*densita)',
    ],
    'densita*tempo',
    'risposta-densita*tempo',
    'Un plasma ha densità \\({{densita}}\\) unità e tempo di confinamento \\({{tempo}}\\) unità. Quanto vale il prodotto che il criterio di Lawson confronta con la soglia?',
    'Il criterio di Lawson guarda il prodotto fra densità e tempo di confinamento: \\({{densita}}\\cdot{{tempo}}={{risposta}}\\) nelle unità scelte, da superare perché la fusione si sostenga.',
    format='\\({{valore}}\\)',
    distractors=[
        ('densita+tempo', 'Il criterio guarda il prodotto fra le due grandezze.'),
        ('densita', 'Quella è la densità del plasma.'),
        ('tempo', 'Quello è il tempo di confinamento.'),
        ('densita*tempo/2', 'Il prodotto vale senza fattori.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-39')
