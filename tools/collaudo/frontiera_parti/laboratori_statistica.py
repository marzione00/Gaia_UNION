"""I sette laboratori di statistica (3.13.0). Gli attrezzi comuni stanno in banco.py; `punto` cambia in punti anche le virgole
degli elenchi, e gli attesi qui sotto ne tengono conto."""

from .banco import banco, corsa, dopo, fine
from .visita import TESTO, punto

SCELTA = '.lab-comandi .lab-campo:not(.lab-strumento) select'
SPUNTA = '.lab .lab-spunta input'


async def _legge(v, nome, atteso, dove='conti'):
    """Un testo che deve comparire fra i conti o nella frase, dopo i gesti fatti fin qui."""
    trovato = punto(await (v.conti() if dove == 'conti' else v.esito())).replace('−', '-')
    v.check(f'{nome}, si legge {atteso}', atteso in trovato, trovato)
    v.testi.append(await v.pg.evaluate(TESTO))


async def _spunta(v, quale=0):
    await v.pg.locator(SPUNTA).nth(quale).check()
    await v.pg.wait_for_timeout(60)


def scelto(voce, atteso, dove='conti', quale=0):
    """Una prova: una voce della tendina `quale`, poi un testo che deve comparire."""

    async def prova(v, nome):
        await v.pg.locator(SCELTA).nth(quale).select_option(index=voce)
        await v.pg.wait_for_timeout(60)
        await _legge(v, nome, atteso, dove)

    return prova


async def dati(v):
    """Un valore lontano sposta la media, le classi larghe nascondono un picco, quattro nuvole con gli stessi numeri."""

    async def confronto(v, nome):
        await _spunta(v, 1)
        await _legge(v, nome, '330 kg', 'esito')
        etichette = await v.pg.locator('.lab-piano text').all_text_contents()
        v.check(f'{nome}, l’asse va per potenze di dieci', any('100' in e for e in etichette), etichette)

    async def misure(v, nome):
        await v.pg.locator(SCELTA).first.select_option(index=3)
        await _legge(v, nome, '|9|7.5|')
        await _spunta(v)
        punti = await v.pg.locator('.lab-piano circle').count()
        v.check(f'{nome}, compaiono gli undici punti', punti >= 11, punti)

    await banco(v, 'dati', [dopo([(0, 60)], '14.8 min|10 min'), confronto, dopo([(0, 99)], '3|19|1'), misure])


async def stime(v):
    """Con venti numeri di serie vince il massimo allargato; quattro copie dei dati dimezzano la fascia; cento prove."""

    async def gara(v, nome):
        await corsa(v, 0, 20)
        await _legge(v, nome, v.T('il più grande. allargato', 'the largest. stretched'), 'esito')

    async def verosimiglianza(v, nome):
        await _legge(v, nome, v.T('da 0.393 a 0.915', 'from 0.393 to 0.915'))
        await v.pg.locator(SCELTA).first.select_option(index=1)
        await _legge(v, nome, v.T('7.667|da 3.783 a 19.289', '7.667|from 3.783 to 19.289'))

    await banco(v, 'stime', [gara, verosimiglianza, fine('0.846', esempio=1)])


async def intervalli(v):
    """Quattrocento reti, una promessa mantenuta con Wilson, una mediana ripescata, cinque studi che si contraddicono."""

    async def reti(v, nome):
        for _ in range(3):
            await v.tasto('Lancia altre cento reti', 'Throw another hundred nets').click()
        await _legge(v, nome, v.T('di 400', 'of 400'))

    async def studi(v, nome):
        await v.pg.locator(SCELTA).first.select_option(index=1)
        await _legge(v, nome, v.T('da -3.407 a -1.404', 'from -3.407 to -1.404'))
        await _spunta(v)
        await _legge(v, nome, v.T('da -5.497 a 0.023', 'from -5.497 to 0.023'))

    ripesca = scelto(1, v.T('da 7 a', 'from 7 to'))
    await banco(v, 'intervalli', [reti, scelto(1, '95.7%'), ripesca, studi])


async def verifica(v):
    """Tutte le divisioni delle dieci piante, l’effetto piccolo visto con 197 dati, dieci volte i pazienti, Bonferroni."""

    async def conteggi(v, nome):
        await _legge(v, nome, '2201|190.401|3')
        await v.pg.locator(SCELTA).first.select_option(index=1)
        await corsa(v, 0, 5)
        await _legge(v, nome, '1000|57.692|1')
        await v.pg.locator(SCELTA).nth(1).select_option(index=1)
        await _legge(v, nome, '1000|57.692|1')

    await banco(
        v,
        'verifica',
        [
            dopo([(0, 1)], v.T('252|16 su 252|0.0635', '252|16 out of 252|0.0635')),
            dopo([(0, 0.2), (1, 197)], '80.2%'),
            conteggi,
            scelto(1, v.T('falsi allarmi 0', 'false alarms 0'), 'esito'),
        ],
    )


async def regressione(v):
    """La fascia in un punto lontano, le x ravvicinate, l’effetto a parità di campo, un punto innocente."""
    await banco(
        v,
        'regressione',
        [
            dopo([(0, 0.5)], '11.033'),
            dopo([(2, 0.5)], '0.297'),
            scelto(1, '0.63'),
            dopo([(0, 3)], '0.196'),
        ],
    )


async def varianza(v):
    """Gruppi allargati del doppio, dieci gruppi, i fattori scambiati, un valore impazzito che i ranghi ignorano."""

    async def fattori(v, nome):
        await _legge(v, nome, 'F 15.57')
        await _spunta(v)
        await _legge(v, nome, 'F 15.57')

    await banco(
        v,
        'varianza',
        [
            dopo([(1, 2)], '|1.21|'),
            dopo([(0, 10), (1, 10)], '9; 90'),
            fattori,
            dopo([(0, 60)], '0.0556|0.294'),
        ],
    )


async def serie(v):
    """Un ciclo sbagliato, una serie che vaga, il metodo che segue le stagioni, le variazioni senza legame."""

    async def vaganti(v, nome):
        await _legge(v, nome, '36%')
        await _spunta(v)
        await _legge(v, nome, '0%')

    await banco(
        v,
        'serie',
        [
            dopo([(0, 4)], '4.44'),
            dopo([(0, 1)], v.T('nessun valore stabile', 'no stable value')),
            scelto(4, '9.134'),
            vaganti,
        ],
    )


TUTTI = [dati, stime, intervalli, verifica, regressione, varianza, serie]
