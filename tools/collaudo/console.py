"""La console delle prove in Chromium: si scrive una prova, si risponde, si consegna e si legge il risultato, su computer e
telefono."""

import asyncio

from comune import SCATTI, URL, attendi, avvia, check, fine, raccogli_errori, sito_pronto
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as p:
        b = await avvia(p)
        for label, size in [('desktop', {'width': 1600, 'height': 1000}), ('telefono', {'width': 390, 'height': 844})]:
            page = await b.new_page(viewport=size, device_scale_factor=1, accept_downloads=True)
            errors = raccogli_errori(page)
            await page.goto(URL, wait_until='domcontentloaded')
            await sito_pronto(page)

            async def wait(ms=400):
                await page.wait_for_timeout(ms)

            async def type_line(line):
                await page.evaluate(
                    """(t) => { const e = document.querySelector('#editor'); e.focus(); e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); }""",
                    line,
                )
                await page.evaluate(
                    """() => document.querySelector('#editor').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))"""
                )
                await wait()

            await page.evaluate("GAIA.route('terminale')")
            await wait(900)
            check(f'{label}: la console si apre', await page.evaluate('GAIA.state.scene') == 'terminale')
            check(
                f'{label}: la console è pronta a ricevere il comando',
                await page.evaluate("GAIA.state.editing === 'terminale'"),
            )

            # 2.3.0: la pagina si apre sulla scelta; una disciplina, poi le unità prese con tocchi veri.
            async def tocca(ident):
                c = await page.evaluate(
                    'id => { const b = GAIA.buttons.find(b => b.id === id); return b ? [b.x + b.w / 2, b.y + b.h / 2] : null; }',
                    ident,
                )
                if c:
                    await page.mouse.click(c[0], c[1])
                    await wait(250)
                return c

            check(
                f'{label}: la pagina si apre sulla scelta della prova',
                await page.evaluate(
                    "!!GAIA.state.termScelta?.aperta && GAIA.buttons.some(b => b.id === 'scelta-avvia')"
                ),
            )
            schede = await page.evaluate(
                "GAIA.buttons.filter(b => b.id.startsWith('scelta-disc-')).map(b => [b.id, !!b.disabled])"
            )
            check(
                f'{label}: le quattro discipline, tutte con le loro banche',
                len(schede) == 4 and not any(x[1] for x in schede),
                str(schede),
            )
            await tocca('scelta-disc-1')
            if not await tocca('scelta-nessuna'):
                await tocca('scelta-tutte')
            for u in ['physics-02', 'physics-07']:
                # Sul telefono le unità stanno a pagine: si sfoglia finché la casella compare.
                for _ in range(12):
                    if await tocca('scelta-u-' + u):
                        break
                    await tocca('scelta-succ')
            ambito = await page.evaluate("[...GAIA.state.termScelta.scelte.Fisica].sort().join(',')")
            check(f'{label}: i tocchi prendono le unità di fisica', ambito == 'physics-02,physics-07', ambito)
            await tocca('scelta-avvia')
            await attendi(page, 'Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            scelta = await page.evaluate(
                '({ scope: GAIA.state.terminal.run.scope, n: GAIA.state.terminal.run.questions.length, unita: [...new Set(GAIA.state.terminal.run.questions.map(q => q.unita))].sort(), aperta: GAIA.state.termScelta.aperta })'
            )
            check(
                f'{label}: la prova scelta pesca soltanto dalle unità prese',
                scelta['scope'] == 'physics-02,physics-07'
                and scelta['unita'] == ['physics-02', 'physics-07']
                and scelta['n'] == 40
                and not scelta['aperta'],
                str(scelta),
            )
            await type_line('CONSEGNA')
            await type_line('SCEGLI')
            check(
                f'{label}: SCEGLI riapre la scelta e la ricorda',
                await page.evaluate(
                    "GAIA.state.termScelta.aperta && GAIA.state.termScelta.disciplina === 'Fisica' && GAIA.state.termScelta.scelte.Fisica.size === 2"
                ),
            )
            await tocca('scelta-terminale')
            check(f'{label}: TERMINALE torna ai comandi', await page.evaluate('!GAIA.state.termScelta.aperta'))
            await type_line('AIUTO')
            righe = await page.evaluate('GAIA.state.terminal.lines.map(l => l.text).join("\\n")')
            check(f'{label}: AIUTO elenca i comandi', 'COMANDI' in righe and 'CONSEGNA' in righe)
            await type_line('SIM math-c04 5')
            await attendi(page, 'Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            run = await page.evaluate(
                '({ n: GAIA.state.terminal.run.questions.length, scope: GAIA.state.terminal.run.scope, scadenza: GAIA.state.terminal.run.deadline ?? null, indicativo: GAIA.state.terminal.run.indicativo })'
            )
            check(f'{label}: la prova parte con i suoi quesiti', run['n'] == 5 and run['scope'] == 'math-c04', str(run))
            # 2.2.0: nessuna scadenza; resta il tempo indicativo, che il referto confronta con quello impiegato.
            check(f'{label}: la prova non ha scadenza', run['scadenza'] is None, str(run))
            check(f'{label}: il tempo indicativo è dichiarato', 60 < run['indicativo'] < 3600, str(run['indicativo']))
            for letter in ['A', 'B', 'C', 'D', 'E']:
                await type_line(letter)
            date = await page.evaluate('Object.keys(GAIA.state.terminal.run.answers).length')
            check(f'{label}: le cinque risposte sono registrate', date == 5, str(date))
            await type_line('CONSEGNA')
            report = await page.evaluate('GAIA.state.terminal.report')
            check(
                f'{label}: la consegna dà la valutazione',
                report and report['total'] == 5 and 0 <= report['centesimi'] <= 100,
                str(report and report.get('centesimi')),
            )
            diario = await page.evaluate(
                '({ aperta: GAIA.store.data.simulazione, storia: GAIA.store.data.simulazioni.length })'
            )
            check(
                f'{label}: il diario chiude la prova e conserva l’esito',
                diario['aperta'] is None and diario['storia'] >= 1,
                str(diario),
            )
            indirizzo = await page.evaluate('location.hash')
            check(f'{label}: l’indirizzo porta la prova', 'ambito=math-c04' in indirizzo, indirizzo)
            pulsanti = await page.evaluate("GAIA.buttons.map(b => b.id).filter(i => i.startsWith('term-'))")
            check(f'{label}: i comandi stanno anche come pulsanti', len(pulsanti) >= 4, str(pulsanti))
            await type_line('RIPASSA')
            ripasso = await page.evaluate('GAIA.state.terminal.lines.slice(-6).map(l => l.text).join("\\n")')
            check(
                f'{label}: il ripasso mostra la risposta esatta',
                'Esatta' in ripasso and 'Hai risposto' in ripasso,
                ripasso[:120],
            )
            check(
                f'{label}: il ripasso resta senza comandi TeX',
                '\\\\' not in ripasso and '$' not in ripasso,
                ripasso[:120],
            )
            await page.screenshot(path=SCATTI / f'terminale-{label}.png')
            # Una prova aperta deve riprendere dopo un ricaricamento, ricostruita dal seme.
            await type_line('SIM math-c09 6')
            await attendi(page, 'Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            await type_line('C')
            prima = await page.evaluate(
                '({ seed: GAIA.state.terminal.run.seed, id: GAIA.state.terminal.run.questions[1].id, index: GAIA.state.terminal.run.index })'
            )
            await page.goto(URL + '#/terminale', wait_until='domcontentloaded')
            await sito_pronto(page)
            await attendi(page, 'Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            dopo = await page.evaluate(
                '({ seed: GAIA.state.terminal.run.seed, id: GAIA.state.terminal.run.questions[1].id, index: GAIA.state.terminal.run.index, date: Object.keys(GAIA.state.terminal.run.answers).length })'
            )
            check(
                f'{label}: la prova riprende dopo il ricaricamento',
                prima == {k: dopo[k] for k in prima} and dopo['date'] == 1,
                f'{prima} → {dopo}',
            )

            # 2.7.0: con l'indirizzo della prova, e con la rete lenta, le risposte date restano.
            async def lenta(r):
                await asyncio.sleep(1.5)
                await r.continue_()

            await page.route('**/quiz-modelli/math-c09.json', lenta)
            await page.goto('about:blank')
            await page.goto(
                URL + f'#/terminale?ambito=math-c09&seme={prima["seed"]}&quesiti=6', wait_until='domcontentloaded'
            )
            await sito_pronto(page)
            await attendi(page, 'Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            await wait(2500)
            check(
                f'{label}: l’indirizzo della prova aperta la riprende con le risposte',
                await page.evaluate('Object.keys(GAIA.state.terminal.run.answers).length') == 1,
            )
            await page.unroute('**/quiz-modelli/math-c09.json')
            await type_line('CONSEGNA')
            # The register alone answers about the scopes, with no bank of another discipline downloaded.
            await type_line('AMBITI')
            ambiti = await page.evaluate('GAIA.state.terminal.lines.map(l => l.text).join("\\n")')
            check(
                f'{label}: AMBITI elenca le unità di base',
                'math-c11' in ambiti and 'matematica' in ambiti and 'math-p12' not in ambiti,
                ambiti[-200:],
            )
            # 2.2.0: le due strade sono scritte per esteso, una unità oppure una disciplina intera.
            await type_line('UNITA')
            await type_line('DISCIPLINE')
            strade = await page.evaluate('GAIA.state.terminal.lines.map(l => l.text).join("\\n")')
            check(
                f'{label}: UNITA spiega la prova di una sola unità',
                'PROVA DI UNA SOLA UNITÀ' in strade and 'SIM <codice unità>' in strade,
                strade[-200:],
            )
            check(
                f'{label}: DISCIPLINE spiega la prova complessiva',
                'PROVA COMPLESSIVA DI UNA DISCIPLINA' in strade and 'SIM matematica' in strade,
                strade[-200:],
            )
            # Gli argomenti avanzati entrano soltanto quando lo studente li include.
            await type_line('AVANZATI')
            await type_line('AMBITI')
            tutti = await page.evaluate('GAIA.state.terminal.lines.map(l => l.text).join("\\n")')
            check(f'{label}: AVANZATI aggiunge la parte seconda della dispensa', 'math-p12' in tutti)
            await type_line('SIM Matematica 8')
            # c'è già la prova di prima: si aspetta quella nuova
            await attendi(
                page, "String(window.GAIA?.state.terminal?.run?.scope).toLowerCase() === 'matematica'", timeout=30000
            )
            avanzata = await page.evaluate(
                '({ avanzati: GAIA.state.terminal.run.avanzati, unita: [...new Set(GAIA.state.terminal.run.questions.map(q => q.unita))] })'
            )
            check(
                f'{label}: la prova con avanzati li contiene davvero',
                avanzata['avanzati'] and any(u.startswith('math-p') for u in avanzata['unita']),
                str(avanzata['unita']),
            )
            check(f'{label}: l’indirizzo segna gli avanzati', 'avanzati=1' in await page.evaluate('location.hash'))
            # La risposta si dà anche toccando l'alternativa nella console.
            # 3.1.0: il quesito sta in un foglio con le formule composte; le alternative sono pulsanti veri della pagina.
            await attendi(
                page,
                "['pronte', 'riserva'].includes(GAIA.fogli.fogli.get('quesito')?.el.dataset.formule)",
                timeout=30000,
            )
            foglio = await page.evaluate(
                "(() => { const e = GAIA.fogli.fogli.get('quesito').el; return { stato: e.dataset.formule, scelte: [...e.querySelectorAll('button[data-scelta]')].map(b => b.dataset.scelta).join(''), dollari: e.textContent.includes('$') }; })()"
            )
            check(f'{label}: le cinque alternative sono pulsanti', foglio['scelte'] == 'ABCDE', str(foglio))
            check(
                f'{label}: le formule del quesito sono composte',
                foglio['stato'] == 'pronte' and not foglio['dollari'],
                str(foglio),
            )
            # Dopo INDIETRO il registro porta due copie dello stesso quesito: viva resta l'ultima scritta.
            await type_line('INDIETRO')
            vive = await page.evaluate("GAIA.buttons.filter(b => b.id.startsWith('term-scelta-')).map(b => b.id)")
            check(
                f'{label}: una sola copia del quesito resta viva',
                len(vive) == len(set(vive)) and len(vive) >= 3,
                str(vive),
            )
            prima = await page.evaluate('GAIA.state.terminal.run.index')
            # Un tocco vero nel centro dell'alternativa, come lo dà un dito: chiamare l'azione a mano non si accorgeva
            # che il rettangolo della console stava sopra le alternative e ne prendeva il tocco (2.2.0).
            centro = await page.evaluate(
                "() => { const b = GAIA.buttons.find(b => b.id === 'term-scelta-C'); return [b.x + b.w / 2, b.y + b.h / 2]; }"
            )
            sotto = await page.evaluate(
                '([x, y]) => { const l = GAIA.buttons.filter(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && !b.disabled); return l.at(-1)?.id; }',
                centro,
            )
            check(f'{label}: il tocco sull’alternativa arriva all’alternativa', sotto == 'term-scelta-C', str(sotto))
            await page.mouse.click(centro[0], centro[1])
            await wait()
            dopo = await page.evaluate(
                '({ index: GAIA.state.terminal.run.index, risposte: Object.values(GAIA.state.terminal.run.answers) })'
            )
            check(
                f'{label}: toccare l’alternativa registra la risposta',
                dopo['index'] == prima + 1 and dopo['risposte'] == ['C'],
                str(dopo),
            )
            # 2.5.0: la mappa della prova, a destra sullo schermo largo e sopra il registro sul telefono.
            if label == 'desktop':
                celle = await page.evaluate('GAIA.buttons.filter(b => /^mappa-\\d+$/.test(b.id)).length')
                check(f'{label}: la mappa sta accanto al registro con una casella per quesito', celle == 8, str(celle))
            else:
                check(
                    f'{label}: sul telefono la mappa si apre con il suo pulsante',
                    await tocca('term-MAPPA')
                    and await page.evaluate(
                        'GAIA.state.termMappa && GAIA.buttons.filter(b => /^mappa-\\d+$/.test(b.id)).length === 8'
                    ),
                )
            await tocca('mappa-6')
            check(
                f'{label}: una casella della mappa porta al suo quesito',
                await page.evaluate('GAIA.state.terminal.run.index') == 5,
            )
            check(
                f'{label}: la mappa segna i saltati',
                await page.evaluate('(() => { const s = GAIA.state.terminal.run; return s.massimo === 5; })()'),
            )
            await type_line('CONSEGNA')
            await wait(1500)
            scena = await page.evaluate("""({
                pioggia: 'termPioggia' in GAIA.state,
                finito: GAIA.state.termGrid ? GAIA.state.termGrid.finito : null,
                svela: !!GAIA.state.termSvela,
                esito: GAIA.state.terminal.lines.filter(l => l.esito).length,
            })""")
            check(f'{label}: niente più pioggia di glifi', not scena['pioggia'], str(scena))
            check(
                f'{label}: la telescrivente finisce il referto',
                scena['finito'] is True and not scena['svela'],
                str(scena),
            )
            check(f'{label}: il referto resta dentro la sua cornice', scena['esito'] >= 4, str(scena))
            # La correzione completa e lo scorrimento all'indietro su tutto quello che è stato fatto.
            await tocca('term-CORREZIONE')
            await wait(800)
            teste = await page.evaluate('GAIA.state.terminal.lines.filter(l => l.correzione && l.head).length')
            check(f'{label}: CORREZIONE riporta ogni quesito della prova', teste == 8, str(teste))
            quesiti = await page.evaluate("GAIA.fogli.fogli.get('quesito').el.querySelectorAll('article').length")
            check(
                f'{label}: la correzione composta porta ogni quesito',
                quesiti == 8 and await page.evaluate("GAIA.fogli.aperto('quesito')"),
                str(quesiti),
            )
            # Il pulsante «Registro» toglie il foglio e riporta le righe della console.
            await page.evaluate("GAIA.fogli.fogli.get('quesito').el.querySelector('[data-azione=registro]').click()")
            await wait(400)
            check(
                f'{label}: il registro torna al posto del foglio',
                not await page.evaluate("GAIA.fogli.aperto('quesito')")
                and await page.evaluate("GAIA.buttons.some(b => b.id === 'term-scheda')"),
            )
            fuoco = await page.evaluate(
                "(() => { const b = GAIA.buttons.find(b => b.id === 'term-focus'); return [b.x + b.w / 2, b.y + b.h / 2]; })()"
            )
            await page.mouse.move(fuoco[0], fuoco[1])
            for _ in range(5):
                await page.mouse.wheel(0, -240)
                await wait(60)
            await wait(200)
            su = await page.evaluate('GAIA.state.termScroll')
            check(f'{label}: la rotella scorre il registro all’indietro', su > 10, str(su))
            check(
                f'{label}: lontano dal fondo compaiono la barra e la pastiglia',
                await page.evaluate(
                    "GAIA.buttons.some(b => b.id === 'term-barra') && GAIA.buttons.some(b => b.id === 'term-fondo')"
                ),
            )
            await page.mouse.move(fuoco[0], fuoco[1] - 120)
            await page.mouse.down()
            await page.mouse.move(fuoco[0], fuoco[1] + 80, steps=6)
            await page.mouse.up()
            await wait(200)
            check(
                f'{label}: il trascinamento verso il basso risale nel registro',
                await page.evaluate('GAIA.state.termScroll') > su,
                str(await page.evaluate('GAIA.state.termScroll')),
            )
            await page.evaluate(
                "document.querySelector('#editor').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))"
            )
            check(
                f'{label}: Inizio porta alla prima riga',
                await page.evaluate(
                    'GAIA.state.termScroll === GAIA.state.termGrid.maxScroll && GAIA.state.termScroll > 0'
                ),
            )
            await tocca('term-fondo')
            check(f'{label}: la pastiglia riporta in fondo', await page.evaluate('GAIA.state.termScroll') == 0)
            # Il risultato in PDF: un file vero, con una pagina per la sintesi e quelle dei quesiti.
            async with page.expect_download(timeout=60000) as scarico:
                await tocca('term-PDF')
            file = await scarico.value
            percorso = SCATTI / f'risultato-{label}.pdf'
            await file.save_as(str(percorso))
            dati = percorso.read_bytes()
            percorso.unlink()
            referto = await page.evaluate('GAIA.state.termReferto')
            check(
                f'{label}: PDF scarica il risultato della prova',
                dati[:5] == b'%PDF-'
                and file.suggested_filename.startswith('GAIA-risultato-')
                and file.suggested_filename.endswith('.pdf'),
                file.suggested_filename,
            )
            check(
                f'{label}: il risultato in PDF è vettoriale, con le sue pagine e un peso piccolo',
                referto
                and referto['pagine'] >= 2
                and dati.count(b'/Type /Page ') == referto['pagine']
                and len(dati) < 200_000
                and b'/Image' not in dati
                and b'/BaseFont /Helvetica' in dati,
                str(referto),
            )
            check(
                f'{label}: la console annuncia il risultato scaricato',
                'Risultato scaricato' in await page.evaluate('GAIA.state.terminal.lines.at(-1).text'),
            )

            # 2.7.0: la figura del quesito, i concetti che aprono i moduli, la padronanza, il recupero e la pagina del docente.
            async def scatto(nome):
                await page.screenshot(path=SCATTI / f'console-{label}-{nome}.png')

            await type_line('AVANZATI NO')
            await type_line('SEED 1 physics-05 8')
            await wait(1200)
            fig = await page.evaluate(
                "(() => { const s = GAIA.state, q = s.terminal.run.questions[0]; return { figura: !!q.figura, rect: s.termFigura, w: innerWidth, riga: s.terminal.lines.some(l => l.text.startsWith('[figura] ')), scelte: GAIA.fogli.fogli.get('quesito').el.querySelectorAll('button[data-scelta]').length }; })()"
            )
            r = fig['rect'] or dict(x=0, y=0, w=0, h=0)
            check(
                f'{label}: il quesito porta la sua figura e la descrizione',
                fig['figura']
                and fig['riga']
                and r['w'] >= 230
                and r['h'] >= 120
                and r['x'] >= 0
                and r['x'] + r['w'] <= fig['w'],
                str(fig),
            )
            vista = await page.evaluate(
                "(() => { const g = GAIA.state.termGrid; return { scelte: GAIA.buttons.filter(b => b.id.startsWith('term-scelta-')).length, alte: g.height, blocco: g.rows }; })()"
            )
            check(
                f'{label}: accanto alla figura restano toccabili le cinque alternative', fig['scelte'] == 5, str(vista)
            )
            await scatto('figura')
            for _ in range(3):
                await type_line('A')
            storia = await page.evaluate(
                '[GAIA.store.data.simulazioni.length, Object.keys(GAIA.store.data.padronanza.concetti["physics-05"] || {}).length]'
            )
            await type_line('CONSEGNA')
            await wait(2500)
            await scatto('esito')
            dopo = await page.evaluate(
                '[GAIA.store.data.simulazioni.length, Object.keys(GAIA.store.data.padronanza.concetti["physics-05"] || {}).length]'
            )
            check(
                f'{label}: la consegna entra una volta nella storia e nella padronanza',
                dopo[0] == min(60, storia[0] + 1) and dopo[1] > storia[1],
                f'{storia} {dopo}',
            )
            await type_line('ESITO')
            await wait(1500)
            check(
                f'{label}: rileggere l’esito non lo conta di nuovo',
                await page.evaluate('GAIA.store.data.simulazioni.length') == dopo[0],
            )
            legame = await page.evaluate('GAIA.buttons.find(b => /^term-studia-\\d+-/.test(b.id))?.id || null')
            atteso = await page.evaluate('GAIA.state.terminal.daStudiare?.[1]?.concetto || null')
            check(
                f'{label}: un tocco su un concetto debole apre il suo modulo',
                bool(legame)
                and bool(await tocca(legame))
                and await page.evaluate(
                    "(async () => { for (let k = 0; k < 40 && !document.querySelector('.libro:not([hidden]) .libro-capitolo'); k++) await new Promise(r => setTimeout(r, 250)); return !!document.querySelector('.libro:not([hidden]) .libro-capitolo') && location.hash.includes('modulo=physics-05'); })()"
                ),
                f'{legame} {atteso}',
            )
            await scatto('modulo')
            await page.keyboard.press('Escape')
            await wait(600)
            check(
                f'{label}: chiuso il modulo la console è ancora lì',
                await page.evaluate(
                    "GAIA.state.scene === 'terminale' && !document.querySelector('.libro:not([hidden])')"
                ),
            )
            await type_line('PADRONANZA')
            await wait(1500)
            righe = await page.evaluate("GAIA.state.terminal.lines.slice(-20).map(l => l.text).join('\\n')")
            check(
                f'{label}: PADRONANZA elenca i concetti da riprendere',
                'PADRONANZA DEI CONCETTI' in righe and 'STUDIA <n>' in righe,
                righe[-200:],
            )
            await scatto('padronanza')
            await type_line('RECUPERO')
            await wait(1500)
            await type_line('B')
            rec = await page.evaluate(
                '(() => { const r = GAIA.state.terminal.run; return { scope: r.scope, n: r.questions.length, ids: r.questions.map(q => q.id).join(), date: Object.keys(r.answers).length }; })()'
            )
            check(
                f'{label}: RECUPERO compone la prova dagli errori',
                rec['scope'] == 'ripasso' and rec['n'] >= 5 and rec['date'] == 1,
                str(rec)[:200],
            )
            check(
                f'{label}: la prova di recupero resta fuori dall’indirizzo',
                'ambito' not in await page.evaluate('location.hash'),
            )
            await scatto('recupero')
            await page.reload(wait_until='domcontentloaded')
            await sito_pronto(page)
            await attendi(page, 'Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            await wait(1500)
            ripresa = await page.evaluate(
                '(() => { const r = GAIA.state.terminal?.run; return r && { scope: r.scope, n: r.questions.length, ids: r.questions.map(q => q.id).join(), date: Object.keys(r.answers).length }; })()'
            )
            check(f'{label}: il recupero riprende uguale dopo il ricaricamento', ripresa == rec, str(ripresa)[:200])
            await type_line('CONSEGNA')
            await type_line('AVANZATI NO')
            await type_line('SCEGLI')
            await scatto('scelta')
            check(
                f'{label}: il pulsante DOCENTE apre la prova per la classe',
                bool(await tocca('scelta-docente'))
                and 'leggera.html#/docente'
                in (await page.wait_for_url('**/leggera.html#/docente', timeout=20000) or page.url),
            )
            await page.wait_for_selector('main form')
            await page.go_back(wait_until='domcontentloaded')
            await sito_pronto(page)
            check(f'{label}: nessun errore in console', not errors, '; '.join(errors[:3]))
            await page.close()
        await b.close()
    fine()


asyncio.run(main())
