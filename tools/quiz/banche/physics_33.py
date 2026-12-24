# Banca di physics-33 «Sorgenti del campo magnetico e magnetismo planetario» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-33')
k = lambda *p: cerca(C, *p)

B = Banca(
    'physics-33', 57, 'Fisica', 'base', 'Sorgenti del campo magnetico e magnetismo planetario · modelli parametrici'
)
m = B.modello

m(
    'pf33-biot-savart',
    'legge di Biot-Savart',
    [k('Biot')],
    'media',
    110,
    [vs('b0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 96, 120, 144, 180, 240, 360]), vs('fat', [2, 3, 4, 5, 6, 8, 12])],
    [
        'abs(b0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(b0-round(b0/fat)*fat))',
        'abs(b0/fat-b0/(fat*fat))',
        'abs(b0/fat-b0)',
        'abs(b0/fat-fat)',
    ],
    'b0/fat',
    'risposta*fat-b0',
    'Un tratto di filo percorso da corrente produce \\({{b0}}\\) unità di campo a una certa distanza, a parità di orientamento. Quanto produce a distanza \\({{fat}}\\) volte maggiore, nel caso del filo rettilineo indefinito?',
    'Per il filo rettilineo il campo va come l’inverso della distanza: \\({{b0}}/{{fat}}={{risposta}}\\) unità.',
    format='\\({{valore}}\\)',
    distractors=[
        ('b0/(fat*fat)', 'L’inverso del quadrato vale per il contributo di un singolo elemento di corrente.'),
        ('b0', 'Il campo cala allontanandosi dal filo.'),
        ('b0*fat', 'Il campo cala allontanandosi dal filo.'),
        ('b0*fat*fat', 'Il campo cala allontanandosi dal filo.'),
    ],
)

m(
    'pf33-filo-spira',
    'campo di un filo e di una spira',
    [k('filo e di una spira')],
    'media',
    120,
    [
        vs('corr', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]),
        vs('rag', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('spire', [1, 2, 4, 5, 8, 10, 20, 25, 50]),
    ],
    [
        'abs(corr)',
        'abs(rag)',
        'abs(spire)',
        'max(0,1-abs(corr*spire*100-round(corr*spire*100/rag)*rag))',
        'abs(corr*spire*100/rag-corr*100/rag)',
        'abs(corr*spire*100/rag-corr*spire)',
        'abs(corr*spire*100/rag-rag)',
    ],
    'corr*spire*100/rag',
    'risposta*rag-corr*spire*100',
    'Una bobina piatta di \\({{spire}}\\) spire e raggio \\({{rag}}\\) centimetri porta \\({{corr}}\\) ampere. Quanto vale il campo al centro, nelle unità dove una spira sola darebbe cento volte il rapporto fra corrente e raggio?',
    'Il campo al centro vale \\({{spire}}\\cdot{{corr}}/{{rag}}\\) nelle unità scelte, cioè \\({{risposta}}\\): cresce con il numero delle spire e cala con il raggio.',
    format='\\({{valore}}\\)',
    distractors=[
        ('corr*100/rag', 'Quello sarebbe il campo di una spira sola.'),
        ('corr*spire', 'Anche il raggio della bobina entra nel conto.'),
        ('rag', 'Quello è il raggio, in centimetri.'),
        ('corr*spire*200/rag', 'La formula si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf33-forze-correnti',
    'forze fra correnti',
    [k('forze fra correnti')],
    'alta',
    130,
    [
        vs('i1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('i2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('dist', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(i1)',
        'abs(i2)',
        'abs(dist)',
        'max(0,1-abs(i1*i2*100-round(i1*i2*100/dist)*dist))',
        'abs(i1*i2*100/dist-i1*i2)',
        'abs(i1*i2*100/dist-i1*100/dist)',
        'abs(i1*i2*100/dist-dist)',
    ],
    'i1*i2*100/dist',
    'risposta*dist-i1*i2*100',
    'Due fili paralleli portano \\({{i1}}\\) e \\({{i2}}\\) ampere a \\({{dist}}\\) centimetri di distanza. Quanto vale la forza per unità di lunghezza, nelle unità scelte?',
    'La forza per unità di lunghezza va come il prodotto delle correnti diviso la distanza: \\({{risposta}}\\) nelle unità scelte, attrattiva per correnti concordi.',
    format='\\({{valore}}\\)',
    distractors=[
        ('i1*i2', 'La distanza fra i fili sta al denominatore.'),
        ('i1*100/dist', 'Anche la seconda corrente entra nel conto.'),
        ('dist', 'Quella è la distanza, in centimetri.'),
        ('i1*i2*200/dist', 'La formula si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf33-ampere',
    'legge di Ampère',
    [k('Ampère')],
    'media',
    120,
    [vs('corr', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('spire', [2, 4, 5, 8, 10, 20, 25, 50, 100])],
    ['abs(corr)', 'abs(spire)', 'abs(corr-spire)', 'abs(corr*spire-corr)', 'abs(corr*spire-spire)', 'abs(corr-1)'],
    'corr*spire',
    'risposta-corr*spire',
    'Un percorso chiuso di Ampère racchiude \\({{spire}}\\) spire percorse da \\({{corr}}\\) ampere ciascuna. Quanta corrente concatenata conta la legge di Ampère?',
    'La legge di Ampère conta la corrente concatenata totale: \\({{spire}}\\cdot{{corr}}={{risposta}}\\) ampere.',
    format='\\({{valore}}\\ \\mathrm{A}\\)',
    distractors=[
        ('corr', 'Quella è la corrente di una sola spira.'),
        ('spire', 'Quello è il numero delle spire.'),
        ('corr+spire', 'Il numero delle spire moltiplica la corrente.'),
        ('corr*spire*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf33-solenoide',
    'solenoidi e toroidi',
    [k('solenoidi')],
    'media',
    120,
    [
        vs('spire', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('lung', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
        vs('corr', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(spire)',
        'abs(lung)',
        'abs(corr)',
        'max(0,1-abs(spire*corr-round(spire*corr/lung)*lung))',
        'abs(spire*corr/lung-spire*corr)',
        'abs(spire*corr/lung-spire/lung)',
        'abs(spire*corr/lung-lung)',
    ],
    'spire*corr/lung',
    'risposta*lung-spire*corr',
    'Un solenoide lungo \\({{lung}}\\) centimetri ha \\({{spire}}\\) spire e porta \\({{corr}}\\) ampere. Quanto vale il prodotto fra densità di spire e corrente, nelle unità scelte?',
    'Dentro il solenoide il campo vale \\(\\mu_0 n I\\), e qui \\({{spire}}\\cdot{{corr}}/{{lung}}={{risposta}}\\) nelle unità scelte: il campo resta quasi uniforme.',
    format='\\({{valore}}\\)',
    distractors=[
        ('spire*corr', 'La lunghezza del solenoide sta al denominatore.'),
        ('spire/lung', 'Anche la corrente entra nel conto.'),
        ('lung', 'Quella è la lunghezza, in centimetri.'),
        ('spire*corr*lung', 'La lunghezza sta al denominatore.'),
    ],
)

m(
    'pf33-momento-magnetico',
    'momento magnetico e momento torcente',
    [k('momento magnetico')],
    'media',
    120,
    [
        vs('corr', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('spire', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(corr)',
        'abs(area)',
        'abs(spire)',
        'abs(corr*area*spire-corr*area)',
        'abs(corr*area*spire-area*spire)',
        'abs(spire-1)',
        'abs(area-1)',
    ],
    'corr*area*spire',
    'risposta-corr*area*spire',
    'Una bobina di \\({{spire}}\\) spire e area \\({{area}}\\) centimetri quadrati porta \\({{corr}}\\) ampere. Quanto vale il suo momento magnetico, nelle unità scelte?',
    'Il momento magnetico vale \\(NIA={{spire}}\\cdot{{corr}}\\cdot{{area}}={{risposta}}\\) nelle unità scelte, e dentro un campo subisce un momento torcente.',
    format='\\({{valore}}\\)',
    distractors=[
        ('corr*area', 'Anche il numero delle spire entra nel conto.'),
        ('area*spire', 'Anche la corrente entra nel conto.'),
        ('corr*spire', 'Anche l’area della bobina entra nel conto.'),
        ('corr*area*spire*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf33-campo-dipolo',
    'campo di dipolo',
    [k('campo di dipolo')],
    'alta',
    130,
    [vs('b0', [8, 16, 24, 27, 32, 40, 48, 54, 64, 80, 96, 108, 125, 128, 160, 216, 250]), vs('fat', [2, 3, 4, 5])],
    [
        'abs(b0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(b0-round(b0/(fat*fat*fat))*fat*fat*fat))',
        'abs(b0/(fat*fat*fat)-b0/(fat*fat))',
        'abs(b0/(fat*fat*fat)-b0/fat)',
        'abs(b0/(fat*fat*fat)-b0)',
    ],
    'b0/(fat*fat*fat)',
    'risposta*fat*fat*fat-b0',
    'Un dipolo magnetico produce \\({{b0}}\\) unità di campo a una certa distanza. Quanto produce a distanza \\({{fat}}\\) volte maggiore?',
    'Il campo di dipolo va come l’inverso del cubo della distanza: \\({{b0}}/{{fat}}^3={{risposta}}\\) unità.',
    format='\\({{valore}}\\)',
    distractors=[
        ('b0/(fat*fat)', 'Il dipolo cala più in fretta dell’inverso del quadrato.'),
        ('b0/fat', 'Il dipolo cala più in fretta dell’inverso della distanza.'),
        ('b0', 'Il campo cala allontanandosi dal dipolo.'),
        ('b0*fat*fat*fat', 'Il campo cala allontanandosi dal dipolo.'),
    ],
)

m(
    'pf33-orientamento-satelliti',
    'orientamento magnetico dei satelliti',
    [k('satelliti'), k('momento magnetico')],
    'alta',
    130,
    [vs('momento', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30])],
    [
        'abs(momento)',
        'abs(campo)',
        'abs(momento-campo)',
        'abs(momento*campo-momento-campo)',
        'abs(campo-1)',
        'abs(momento*campo-2*momento)',
    ],
    'momento*campo',
    'risposta-momento*campo',
    'Una bobina di bordo ha momento magnetico \\({{momento}}\\) unità dentro un campo planetario di \\({{campo}}\\) unità, perpendicolare. Quanto vale il momento torcente che orienta il satellite?',
    'Il momento torcente vale \\(mB={{momento}}\\cdot{{campo}}={{risposta}}\\) nelle unità scelte, massimo quando momento e campo sono perpendicolari.',
    format='\\({{valore}}\\)',
    distractors=[
        ('momento+campo', 'Momento magnetico e campo si moltiplicano.'),
        ('momento', 'Quello è il momento magnetico della bobina.'),
        ('campo', 'Quello è il campo planetario.'),
        ('momento*campo/2', 'Con momento e campo perpendicolari il prodotto vale intero.'),
    ],
)

m(
    'pf33-variazione-secolare',
    'campo del pianeta e variazione secolare',
    [k('variazione secolare')],
    'media',
    130,
    [
        vs('b0', [300, 350, 400, 450, 500, 600, 700, 800]),
        vs('calo', [1, 2, 4, 5, 8, 10]),
        vs('anni', [10, 20, 25, 40, 50, 100]),
    ],
    [
        'abs(b0)',
        'abs(calo)',
        'abs(anni)',
        'max(0,1-abs(b0*calo*anni-round(b0*calo*anni/1000)*1000))',
        'max(0,b0-b0*calo*anni/1000)',
        'abs(b0*calo*anni/1000-b0)',
        'abs(b0*calo*anni/1000-calo)',
    ],
    'b0-b0*calo*anni/1000',
    'risposta*1000-b0*1000+b0*calo*anni',
    'Il campo di un pianeta vale \\({{b0}}\\) unità e cala del \\({{calo/10|1}}\\) per cento all’anno. Quanto varrà fra \\({{anni}}\\) anni, contando il calo come proporzionale?',
    'Il calo complessivo vale \\({{calo*anni/10|1}}\\) per cento, quindi restano \\({{risposta}}\\) unità: la variazione secolare si misura da decenni.',
    format='\\({{valore}}\\)',
    distractors=[
        ('b0', 'La variazione secolare cambia il campo nel tempo.'),
        ('b0*calo*anni/1000', 'Quella è la parte perduta.'),
        ('b0+b0*calo*anni/1000', 'Il campo descritto cala.'),
        ('calo', 'Quello è il calo annuo, in decimi di punto percentuale.'),
    ],
)

m(
    'pf33-paleomagnetismo',
    'inversioni e paleomagnetismo',
    [k('paleomagnetismo')],
    'media',
    130,
    [
        vs('durata', [100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000]),
        vs('inversioni', [2, 3, 4, 5, 6, 8, 10, 20, 25]),
    ],
    [
        'abs(durata)',
        'abs(inversioni)',
        'max(0,1-abs(durata-round(durata/inversioni)*inversioni))',
        'abs(durata/inversioni-durata)',
        'abs(durata/inversioni-inversioni)',
        'abs(durata/inversioni-durata*inversioni)',
    ],
    'durata/inversioni',
    'risposta*inversioni-durata',
    'Le rocce registrano \\({{inversioni}}\\) inversioni del campo in \\({{durata}}\\) unità di tempo. Quanto dura in media un intervallo fra due inversioni?',
    'La durata media vale \\({{durata}}/{{inversioni}}={{risposta}}\\) unità di tempo, con intervalli assai irregolari nella realtà geologica.',
    format='\\({{valore}}\\)',
    distractors=[
        ('durata*inversioni', 'Durata totale e numero delle inversioni si dividono.'),
        ('durata', 'Quella è la durata complessiva.'),
        ('inversioni', 'Quello è il numero delle inversioni.'),
        ('durata/inversioni*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf33-dinamo',
    'dinamo planetaria',
    [k('dinamo')],
    'alta',
    140,
    [
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('scala', [100, 200, 250, 400, 500, 1000, 1200, 2000]),
        vs('diffusivita', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(vel)',
        'abs(scala)',
        'abs(diffusivita)',
        'max(0,1-abs(vel*scala-round(vel*scala/diffusivita)*diffusivita))',
        'abs(vel*scala/diffusivita-vel*scala)',
        'abs(vel*scala/diffusivita-vel/diffusivita)',
        'abs(vel*scala/diffusivita-scala)',
    ],
    'vel*scala/diffusivita',
    'risposta*diffusivita-vel*scala',
    'Nel nucleo di un pianeta il fluido scorre a \\({{vel}}\\) unità su una scala di \\({{scala}}\\) unità, con diffusività magnetica \\({{diffusivita}}\\). Quanto vale il numero di Reynolds magnetico?',
    'Il numero di Reynolds magnetico vale \\(vL/\\eta={{vel}}\\cdot{{scala}}/{{diffusivita}}={{risposta}}\\): sopra qualche decina la dinamo riesce a mantenere il campo.',
    format='\\({{valore}}\\)',
    distractors=[
        ('vel*scala', 'La diffusività magnetica sta al denominatore.'),
        ('vel/diffusivita', 'Anche la scala del moto entra nel conto.'),
        ('scala', 'Quella è la scala del moto.'),
        ('vel*scala*diffusivita', 'La diffusività sta al denominatore.'),
    ],
)

m(
    'pf33-magnetosfere-pianeti',
    'campi e magnetosfere dei pianeti',
    [k('magnetosfere dei pianeti'), k('campo di dipolo')],
    'alta',
    140,
    [
        vs(
            'b0',
            [
                8,
                16,
                24,
                27,
                32,
                40,
                54,
                56,
                64,
                72,
                80,
                81,
                108,
                125,
                128,
                135,
                160,
                189,
                192,
                216,
                250,
                256,
                320,
                375,
                432,
                500,
                512,
                625,
                648,
                750,
                1000,
            ],
        ),
        vs('raggi', [2, 3, 4, 5]),
    ],
    [
        'abs(b0)',
        'abs(raggi)',
        'abs(raggi-1)',
        'max(0,1-abs(b0-round(b0/(raggi*raggi*raggi))*raggi*raggi*raggi))',
        'abs(b0/(raggi*raggi*raggi)-b0/(raggi*raggi))',
        'abs(b0/(raggi*raggi*raggi)-b0)',
    ],
    'b0/(raggi*raggi*raggi)',
    'risposta*raggi*raggi*raggi-b0',
    'Alla superficie di un pianeta il campo di dipolo vale \\({{b0}}\\) unità. Quanto vale a \\({{raggi}}\\) raggi planetari dal centro?',
    'Il campo di dipolo cala con il cubo della distanza: \\({{b0}}/{{raggi}}^3={{risposta}}\\) unità, e dove eguaglia la pressione del vento sta la magnetopausa.',
    format='\\({{valore}}\\)',
    distractors=[
        ('b0/(raggi*raggi)', 'Il dipolo cala più in fretta dell’inverso del quadrato.'),
        ('b0/raggi', 'Il dipolo cala più in fretta dell’inverso della distanza.'),
        ('b0', 'Il campo cala allontanandosi dal pianeta.'),
        ('b0*raggi*raggi*raggi', 'Il campo cala allontanandosi dal pianeta.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-33')
