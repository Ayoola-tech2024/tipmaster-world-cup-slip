(() => {
  'use strict';

  const FIXTURES = [
    {
      id: 'g1',
      stage: 'group',
      groupLabel: { en: 'Group A · Matchday 1', de: 'Gruppe A · Spieltag 1' },
      kickoff: { en: 'Fri · 20:00 CET · Sample fixture', de: 'Fr · 20:00 MEZ · Beispielspiel' },
      home: { code: 'GER', en: 'Germany', de: 'Deutschland' },
      away: { code: 'JPN', en: 'Japan', de: 'Japan' },
      splitTop10: [58, 24, 18],
      splitAll: [71, 17, 12],
      simResult: { h: 2, a: 1, poss: 59 }
    },
    {
      id: 'g2',
      stage: 'group',
      groupLabel: { en: 'Group C · Matchday 1', de: 'Gruppe C · Spieltag 1' },
      kickoff: { en: 'Sat · 18:00 CET · Sample fixture', de: 'Sa · 18:00 MEZ · Beispielspiel' },
      home: { code: 'BRA', en: 'Brazil', de: 'Brasilien' },
      away: { code: 'MAR', en: 'Morocco', de: 'Marokko' },
      splitTop10: [49, 31, 20],
      splitAll: [64, 21, 15],
      simResult: { h: 1, a: 1, poss: 62 }
    },
    {
      id: 'g3',
      stage: 'group',
      groupLabel: { en: 'Group D · Matchday 2', de: 'Gruppe D · Spieltag 2' },
      kickoff: { en: 'Sat · 21:00 CET · Sample fixture', de: 'Sa · 21:00 MEZ · Beispielspiel' },
      home: { code: 'FRA', en: 'France', de: 'Frankreich' },
      away: { code: 'NED', en: 'Netherlands', de: 'Niederlande' },
      splitTop10: [46, 33, 21],
      splitAll: [55, 25, 20],
      simResult: { h: 2, a: 0, poss: 51 }
    },
    {
      id: 'g4',
      stage: 'group',
      groupLabel: { en: 'Group B · Matchday 2', de: 'Gruppe B · Spieltag 2' },
      kickoff: { en: 'Sun · 18:00 CET · Sample fixture', de: 'So · 18:00 MEZ · Beispielspiel' },
      home: { code: 'ENG', en: 'England', de: 'England' },
      away: { code: 'USA', en: 'United States', de: 'USA' },
      splitTop10: [52, 29, 19],
      splitAll: [61, 24, 15],
      simResult: { h: 1, a: 0, poss: 56 }
    },
    {
      id: 'k1',
      stage: 'knockout',
      groupLabel: { en: 'Round of 16 · Knockout', de: 'Achtelfinale · K.-o.-Runde' },
      kickoff: { en: 'Tue · 21:00 CET · Sample knockout', de: 'Di · 21:00 MEZ · Beispiel-K.-o.-Spiel' },
      home: { code: 'ESP', en: 'Spain', de: 'Spanien' },
      away: { code: 'CRO', en: 'Croatia', de: 'Kroatien' },
      splitTop10: [44, 38, 18],
      splitAll: [57, 26, 17],
      simResult: { h: 1, a: 1, poss: 64 }
    },
    {
      id: 'k2',
      stage: 'knockout',
      groupLabel: { en: 'Quarter-final · Knockout', de: 'Viertelfinale · K.-o.-Runde' },
      kickoff: { en: 'Fri · 21:00 CET · Sample knockout', de: 'Fr · 21:00 MEZ · Beispiel-K.-o.-Spiel' },
      home: { code: 'ARG', en: 'Argentina', de: 'Argentinien' },
      away: { code: 'POR', en: 'Portugal', de: 'Portugal' },
      splitTop10: [39, 34, 27],
      splitAll: [48, 25, 27],
      simResult: { h: 2, a: 2, poss: 53 }
    }
  ];

  const I18N = {
    en: {
      edition: 'World Cup Hub Prototype',
      liveSite: 'Live site',
      heroKicker: 'Free football manager prediction game since 1997',
      heroTitle: 'Your World Cup starts with one scoreline.',
      heroLead: 'Predict exact scores, set knockout tiebreakers, and share instant duel links.',
      heroPrimaryCta: 'Build your slip',
      heroDemoCta: 'Preview duel',
      summaryMatches: 'Fixtures filled',
      summaryTiebreakers: 'Knockout tiebreakers',
      summaryMode: 'Current mode',
      summaryNote: 'Zero betting odds, zero trackers. Fixtures and community splits below are sample prototype data modeled on TipMaster\'s real scoring rules.',
      modeSolo: 'Solo slip',
      modeDuel: 'Head-to-head duel',
      exitDuel: 'Exit duel',
      tabAll: 'All fixtures (6)',
      tabGroup: 'Group stage (4)',
      tabKnockout: 'Knockout (2)',
      toggleConsensus: 'Top 10% vs All split',
      quickFill: 'Fill sample scores',
      clubPanelTitle: 'Claim your bench',
      clubPanelDesc: 'Add a coach alias and club name before sharing your slip. Club names require at least 10 characters on TipMaster.',
      coachLabel: 'Coach alias',
      clubLabel: 'Club name',
      clubHintIdle: 'Enter at least 10 characters so your club passes signup without error.',
      clubHintValid: 'Ready for TipMaster signup (10+ characters met).',
      clubHintShort: (n) => `${10 - n} more character${10 - n === 1 ? '' : 's'} needed for TipMaster's 10-character club rule.`,
      copyDuelLink: 'Copy duel link',
      shareWhatsApp: 'Share on WhatsApp',
      copiedMsg: 'Duel link copied. Open it in a new tab or send it to a friend to compare slips.',
      needPickMsg: 'Predict at least one match first before generating a duel link.',
      simPanelTitle: 'Matchday scoring simulator',
      simPanelDesc: 'Test how your slip scores under TipMaster\'s exact-score rules: 3 pts exact, 2 pts goal difference, 1 pt 1X2 tendency.',
      simulateBtn: 'Simulate final whistles',
      resetSimBtn: 'Hide simulated results',
      yourPoints: 'Your points',
      rivalPoints: (name) => `${name} pts`,
      footerNote: 'Built to bridge the live redirect gap on tipmaster.de/world-cup/ with a dedicated tournament slip, upfront club validation, and shareable H2H duel URLs.',
      sourceRepo: 'Source on GitHub',
      stageGroup: 'Group',
      stageKnockout: 'Knockout',
      unpicked: 'Tap + to predict',
      pickHome: (t) => `1 · ${t} win`,
      pickDraw: 'X · Draw',
      pickAway: (t) => `2 · ${t} win`,
      tiebreakerLabel: (team) => `Knockout draw tiebreaker (${team} possession %)`,
      top10Label: 'Top 10% coaches',
      allPlayersLabel: 'All players',
      rivalPick: (name, score, poss) => `${name}: ${score}${poss ? ` (${poss}% poss)` : ''}`,
      finalScore: (score, pts) => `FT ${score} · +${pts} pts`,
      activeCount: (n) => `${n} active`,
      duelTitle: (coach, club) => `Head-to-head challenge from ${coach}${club ? ` (${club})` : ''}`,
      duelSub: 'Enter your own scorelines below, then run the scoring simulator to see who takes the 3 league points.',
      verdictSolo: (pts, exact) => `You scored ${pts} pts across this matchday (${exact} exact score${exact === 1 ? '' : 's'}).`,
      verdictWin: (you, them, name) => `Full time: You beat ${name} ${you}–${them} (+3 league points).`,
      verdictLoss: (you, them, name) => `Full time: ${name} takes the duel ${them}–${you}.`,
      verdictDraw: (you, them, name, tbNote) => `Full time: Level at ${you}–${them} vs ${name}.${tbNote}`,
      tbWin: ' Your knockout possession tiebreaker was closer — you advance!',
      tbLoss: ' Rival was closer on the knockout possession tiebreaker.',
      whatsappText: (coach, count, url) => `${coach || 'I'} just locked in ${count} World Cup predictions on TipMaster. Beat my slip head-to-head: ${url}`
    },
    de: {
      edition: 'WM-Hub Prototyp',
      liveSite: 'Live-Seite',
      heroKicker: 'Kostenloses Fußball-Managerspiel seit 1997',
      heroTitle: 'Dein WM-Run startet mit einem Tipp.',
      heroLead: 'Tippe Ergebnisse, setze K.-o.-Tiebreaker und teile sofort deinen Duell-Link.',
      heroPrimaryCta: 'Tippschein bauen',
      heroDemoCta: 'Duell testen',
      summaryMatches: 'Getippte Spiele',
      summaryTiebreakers: 'K.-o.-Tiebreaker',
      summaryMode: 'Aktiver Modus',
      summaryNote: 'Keine Wettquoten, keine Tracker. Spiele und Community-Splits unten sind Beispieldaten nach echten TipMaster-Regeln.',
      modeSolo: 'Einzel-Tippschein',
      modeDuel: 'Kopf-an-Kopf-Duell',
      exitDuel: 'Duell beenden',
      tabAll: 'Alle Spiele (6)',
      tabGroup: 'Gruppenphase (4)',
      tabKnockout: 'K.-o.-Runde (2)',
      toggleConsensus: 'Top 10% vs Alle',
      quickFill: 'Beispiel-Tipps laden',
      clubPanelTitle: 'Trainerbank sichern',
      clubPanelDesc: 'Wähle Trainername und Vereinsnamen zum Teilen. Auf TipMaster braucht ein Vereinsname mindestens 10 Zeichen.',
      coachLabel: 'Trainername',
      clubLabel: 'Vereinsname',
      clubHintIdle: 'Mindestens 10 Zeichen eingeben, damit der Name im Signup sofort passt.',
      clubHintValid: 'Bereit für das TipMaster-Signup (mind. 10 Zeichen erfüllt).',
      clubHintShort: (n) => `Noch ${n} Zeichen bis zur 10-Zeichen-Regel von TipMaster.`,
      copyDuelLink: 'Duell-Link kopieren',
      shareWhatsApp: 'Auf WhatsApp teilen',
      copiedMsg: 'Duell-Link kopiert. In neuem Tab öffnen oder an Freunde schicken.',
      needPickMsg: 'Bitte erst mindestens ein Spiel tippen, bevor du einen Duell-Link teilst.',
      simPanelTitle: 'Spieltag-Punktesimulator',
      simPanelDesc: 'Teste deine Punkte nach TipMaster-Wertung: 3 Pkt. exakt, 2 Pkt. Tordifferenz, 1 Pkt. Tendenz.',
      simulateBtn: 'Abpfiff simulieren',
      resetSimBtn: 'Simulation ausblenden',
      yourPoints: 'Deine Punkte',
      rivalPoints: (name) => `${name} Pkt.`,
      footerNote: 'Entwickelt, um die Weiterleitungslücke auf tipmaster.de/world-cup/ mit einem echten WM-Tippschein, klarer Vereins-Validierung und Duell-Links zu schließen.',
      sourceRepo: 'Quellcode auf GitHub',
      stageGroup: 'Gruppe',
      stageKnockout: 'K.-o.',
      unpicked: 'Tippe + für Prognose',
      pickHome: (t) => `1 · Sieg ${t}`,
      pickDraw: 'X · Remis',
      pickAway: (t) => `2 · Sieg ${t}`,
      tiebreakerLabel: (team) => `K.-o.-Tiebreaker (${team} Ballbesitz %)`,
      top10Label: 'Top 10% Trainer',
      allPlayersLabel: 'Alle Spieler',
      rivalPick: (name, score, poss) => `${name}: ${score}${poss ? ` (${poss}% Ballbesitz)` : ''}`,
      finalScore: (score, pts) => `Endstand ${score} · +${pts} Pkt.`,
      activeCount: (n) => `${n} aktiv`,
      duelTitle: (coach, club) => `Duell-Einladung von ${coach}${club ? ` (${club})` : ''}`,
      duelSub: 'Gib deine eigenen Tipps unten ein und starte den Simulator, um das direkte Duell auszuspielen.',
      verdictSolo: (pts, exact) => `Du holst ${pts} Punkte an diesem Spieltag (${exact} exakte${exact === 1 ? 'r Tipp' : ' Tipps'}).`,
      verdictWin: (you, them, name) => `Abpfiff: Du besiegst ${name} mit ${you}:${them} (+3 Ligapunkte).`,
      verdictLoss: (you, them, name) => `Abpfiff: ${name} gewinnt das Duell mit ${them}:${you}.`,
      verdictDraw: (you, them, name, tbNote) => `Abpfiff: Unentschieden ${you}:${them} gegen ${name}.${tbNote}`,
      tbWin: ' Dein Ballbesitz-Tiebreaker lag näher dran — du kommst weiter!',
      tbLoss: ' Dein Gegner lag beim Ballbesitz-Tiebreaker näher dran.',
      whatsappText: (coach, count, url) => `${coach || 'Ich'} habe gerade ${count} WM-Tipps auf TipMaster gesetzt. Schlag meinen Tippschein im Duell: ${url}`
    }
  };

  const state = {
    lang: 'en',
    stage: 'all',
    showConsensus: true,
    simulated: false,
    coach: '',
    club: '',
    picks: {},
    rival: null
  };

  const els = {
    fixtureList: document.getElementById('fixtureList'),
    filledCount: document.getElementById('filledCount'),
    tiebreakerCount: document.getElementById('tiebreakerCount'),
    modeLabel: document.getElementById('modeLabel'),
    duelBanner: document.getElementById('duelBanner'),
    duelBannerTitle: document.getElementById('duelBannerTitle'),
    duelBannerSub: document.getElementById('duelBannerSub'),
    clearDuelBtn: document.getElementById('clearDuelBtn'),
    demoDuelBtn: document.getElementById('demoDuelBtn'),
    toggleConsensus: document.getElementById('toggleConsensus'),
    quickFillBtn: document.getElementById('quickFillBtn'),
    coachAlias: document.getElementById('coachAlias'),
    clubName: document.getElementById('clubName'),
    clubCharHint: document.getElementById('clubCharHint'),
    clubFeedback: document.getElementById('clubFeedback'),
    copyLinkBtn: document.getElementById('copyLinkBtn'),
    whatsappShareBtn: document.getElementById('whatsappShareBtn'),
    copyStatus: document.getElementById('copyStatus'),
    simulateBtn: document.getElementById('simulateBtn'),
    simResults: document.getElementById('simResults'),
    yourPointsValue: document.getElementById('yourPointsValue'),
    opponentMetric: document.getElementById('opponentMetric'),
    opponentPointsLabel: document.getElementById('opponentPointsLabel'),
    opponentPointsValue: document.getElementById('opponentPointsValue'),
    simVerdict: document.getElementById('simVerdict')
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  function encodePayload(payload) {
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodePayload(encoded) {
    try {
      const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
      const binary = atob(padded);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return null;
    }
  }

  function scoreMatch(pick, actual) {
    if (!pick || pick.h === null || pick.a === null) return { pts: 0, exact: false };
    if (pick.h === actual.h && pick.a === actual.a) return { pts: 3, exact: true };
    const pickDiff = pick.h - pick.a;
    const actDiff = actual.h - actual.a;
    if (pickDiff === actDiff) return { pts: 2, exact: false };
    if (Math.sign(pickDiff) === Math.sign(actDiff)) return { pts: 1, exact: false };
    return { pts: 0, exact: false };
  }

  function ensurePick(id) {
    if (!state.picks[id]) {
      state.picks[id] = { h: null, a: null, poss: 55 };
    }
    return state.picks[id];
  }

  function adjustScore(id, side, delta) {
    const pick = ensurePick(id);
    if (pick.h === null && pick.a === null) {
      pick.h = 0;
      pick.a = 0;
    }
    const next = Math.max(0, Math.min(9, (pick[side] ?? 0) + delta));
    pick[side] = next;
    renderAll();
  }

  function setPossession(id, val) {
    const pick = ensurePick(id);
    pick.poss = Math.max(25, Math.min(75, Number(val)));
    renderSummary();
    updateShareLinks();
  }

  function getFilledPicks() {
    const out = {};
    for (const f of FIXTURES) {
      const p = state.picks[f.id];
      if (p && p.h !== null && p.a !== null) {
        out[f.id] = { h: p.h, a: p.a, ...(f.stage === 'knockout' && p.h === p.a ? { poss: p.poss } : {}) };
      }
    }
    return out;
  }

  function buildShareUrl() {
    const filled = getFilledPicks();
    const payload = {
      v: 1,
      l: state.lang,
      c: state.coach.trim() || (state.lang === 'de' ? 'Gast-Trainer' : 'Guest Coach'),
      k: state.club.trim(),
      p: filled
    };
    const url = new URL(window.location.href.split('?')[0]);
    url.searchParams.set('slip', encodePayload(payload));
    return url.toString();
  }

  function updateShareLinks() {
    const filledCount = Object.keys(getFilledPicks()).length;
    const shareUrl = filledCount > 0 ? buildShareUrl() : window.location.href.split('?')[0];
    const msg = t('whatsappText')(state.coach.trim(), filledCount || FIXTURES.length, shareUrl);
    els.whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }

  function updateClubValidation() {
    const len = state.club.trim().length;
    els.clubCharHint.textContent = `${len} / 10 min`;
    els.clubCharHint.classList.remove('is-valid', 'is-warn');
    els.clubFeedback.classList.remove('is-valid', 'is-warn');

    if (len === 0) {
      els.clubFeedback.textContent = t('clubHintIdle');
    } else if (len < 10) {
      els.clubCharHint.classList.add('is-warn');
      els.clubFeedback.classList.add('is-warn');
      els.clubFeedback.textContent = t('clubHintShort')(len);
    } else {
      els.clubCharHint.classList.add('is-valid');
      els.clubFeedback.classList.add('is-valid');
      els.clubFeedback.textContent = t('clubHintValid');
    }
  }

  function renderSummary() {
    const filled = getFilledPicks();
    const count = Object.keys(filled).length;
    const tbCount = FIXTURES.filter((f) => f.stage === 'knockout' && filled[f.id] && filled[f.id].h === filled[f.id].a).length;

    els.filledCount.textContent = `${count} / ${FIXTURES.length}`;
    els.tiebreakerCount.textContent = t('activeCount')(tbCount);
    els.modeLabel.textContent = state.rival ? t('modeDuel') : t('modeSolo');

    if (state.rival) {
      els.duelBanner.hidden = false;
      els.duelBannerTitle.textContent = t('duelTitle')(state.rival.c, state.rival.k);
      els.duelBannerSub.textContent = t('duelSub');
    } else {
      els.duelBanner.hidden = true;
    }
  }

  function renderSimulation() {
    els.simulateBtn.textContent = state.simulated ? t('resetSimBtn') : t('simulateBtn');
    if (!state.simulated) {
      els.simResults.hidden = true;
      return;
    }

    let myPts = 0;
    let myExact = 0;
    let myTbError = 0;
    let rivalPts = 0;
    let rivalTbError = 0;

    FIXTURES.forEach((f) => {
      const myRes = scoreMatch(state.picks[f.id], f.simResult);
      myPts += myRes.pts;
      if (myRes.exact) myExact += 1;

      if (f.stage === 'knockout' && state.picks[f.id] && state.picks[f.id].h === state.picks[f.id].a) {
        myTbError += Math.abs((state.picks[f.id].poss ?? 55) - f.simResult.poss);
      }

      if (state.rival && state.rival.p && state.rival.p[f.id]) {
        const rvPick = state.rival.p[f.id];
        rivalPts += scoreMatch(rvPick, f.simResult).pts;
        if (f.stage === 'knockout' && rvPick.h === rvPick.a) {
          rivalTbError += Math.abs((rvPick.poss ?? 55) - f.simResult.poss);
        }
      }
    });

    els.simResults.hidden = false;
    els.yourPointsValue.textContent = String(myPts);

    if (state.rival) {
      els.opponentMetric.hidden = false;
      els.opponentPointsLabel.textContent = t('rivalPoints')(state.rival.c);
      els.opponentPointsValue.textContent = String(rivalPts);

      if (myPts > rivalPts) {
        els.simVerdict.textContent = t('verdictWin')(myPts, rivalPts, state.rival.c);
      } else if (myPts < rivalPts) {
        els.simVerdict.textContent = t('verdictLoss')(myPts, rivalPts, state.rival.c);
      } else {
        const tbNote = myTbError <= rivalTbError ? t('tbWin') : t('tbLoss');
        els.simVerdict.textContent = t('verdictDraw')(myPts, rivalPts, state.rival.c, tbNote);
      }
    } else {
      els.opponentMetric.hidden = true;
      els.simVerdict.textContent = t('verdictSolo')(myPts, myExact);
    }
  }

  function renderFixtures() {
    const visible = FIXTURES.filter((f) => state.stage === 'all' || f.stage === state.stage);
    els.fixtureList.innerHTML = '';

    visible.forEach((f) => {
      const pick = state.picks[f.id] || { h: null, a: null, poss: 55 };
      const hasPick = pick.h !== null && pick.a !== null;
      const isKnockoutDraw = f.stage === 'knockout' && hasPick && pick.h === pick.a;
      const homeName = f.home[state.lang];
      const awayName = f.away[state.lang];

      let outcomeClass = '';
      let outcomeText = t('unpicked');
      if (hasPick) {
        if (pick.h > pick.a) {
          outcomeClass = 'is-1';
          outcomeText = t('pickHome')(homeName);
        } else if (pick.h === pick.a) {
          outcomeClass = 'is-x';
          outcomeText = t('pickDraw');
        } else {
          outcomeClass = 'is-2';
          outcomeText = t('pickAway')(awayName);
        }
      }

      const rivalPick = state.rival && state.rival.p ? state.rival.p[f.id] : null;
      const simRes = state.simulated ? scoreMatch(pick, f.simResult) : null;

      const article = document.createElement('article');
      article.className = 'fixture-card';
      article.innerHTML = `
        <div class="fixture-top">
          <span>${f.groupLabel[state.lang]} · ${f.kickoff[state.lang]}</span>
          <span class="fixture-stage-badge ${f.stage === 'knockout' ? 'is-knockout' : ''}">
            ${f.stage === 'knockout' ? t('stageKnockout') : t('stageGroup')}
          </span>
        </div>

        <div class="fixture-matchup">
          <div class="team-side">
            <span class="team-code">${f.home.code}</span>
            <span class="team-name">${homeName}</span>
          </div>

          <div class="score-controls" aria-label="${homeName} vs ${awayName}">
            <div class="stepper">
              <button type="button" class="step-btn" data-action="step" data-id="${f.id}" data-side="h" data-delta="-1" aria-label="Decrease ${homeName} goals">−</button>
              <span class="score-readout">${hasPick ? pick.h : '–'}</span>
              <button type="button" class="step-btn" data-action="step" data-id="${f.id}" data-side="h" data-delta="1" aria-label="Increase ${homeName} goals">+</button>
            </div>
            <span class="score-sep">:</span>
            <div class="stepper">
              <button type="button" class="step-btn" data-action="step" data-id="${f.id}" data-side="a" data-delta="-1" aria-label="Decrease ${awayName} goals">−</button>
              <span class="score-readout">${hasPick ? pick.a : '–'}</span>
              <button type="button" class="step-btn" data-action="step" data-id="${f.id}" data-side="a" data-delta="1" aria-label="Increase ${awayName} goals">+</button>
            </div>
          </div>

          <div class="team-side is-away">
            <span class="team-name">${awayName}</span>
            <span class="team-code">${f.away.code}</span>
          </div>
        </div>

        ${isKnockoutDraw ? `
          <div class="tiebreaker-row">
            <label for="poss-${f.id}">${t('tiebreakerLabel')(homeName)}</label>
            <div class="tiebreaker-controls">
              <input id="poss-${f.id}" type="range" min="25" max="75" value="${pick.poss}" data-action="poss" data-id="${f.id}">
              <span class="tiebreaker-val" id="poss-val-${f.id}">${pick.poss}%</span>
            </div>
          </div>
        ` : ''}

        <div class="fixture-meta-row">
          <span class="outcome-pill ${outcomeClass}">${outcomeText}</span>
          ${rivalPick ? `<span class="duel-compare-chip">${t('rivalPick')(state.rival.c, `${rivalPick.h}:${rivalPick.a}`, rivalPick.poss)}</span>` : ''}
          ${simRes ? `<span class="sim-result-chip">${t('finalScore')(`${f.simResult.h}:${f.simResult.a}`, simRes.pts)}</span>` : ''}
        </div>

        ${state.showConsensus ? `
          <div class="consensus-block">
            <div class="consensus-row">
              <span>${t('top10Label')}</span>
              <div class="consensus-bar" aria-hidden="true">
                <span class="seg-1" style="width:${f.splitTop10[0]}%"></span>
                <span class="seg-x" style="width:${f.splitTop10[1]}%"></span>
                <span class="seg-2" style="width:${f.splitTop10[2]}%"></span>
              </div>
              <span class="consensus-nums">${f.splitTop10[0]} / ${f.splitTop10[1]} / ${f.splitTop10[2]}%</span>
            </div>
            <div class="consensus-row">
              <span>${t('allPlayersLabel')}</span>
              <div class="consensus-bar" aria-hidden="true">
                <span class="seg-1" style="width:${f.splitAll[0]}%"></span>
                <span class="seg-x" style="width:${f.splitAll[1]}%"></span>
                <span class="seg-2" style="width:${f.splitAll[2]}%"></span>
              </div>
              <span class="consensus-nums">${f.splitAll[0]} / ${f.splitAll[1]} / ${f.splitAll[2]}%</span>
            </div>
          </div>
        ` : ''}
      `;
      els.fixtureList.appendChild(article);
    });
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const val = I18N[state.lang][key];
      if (typeof val === 'string') node.textContent = val;
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderAll() {
    applyStaticTranslations();
    renderSummary();
    renderFixtures();
    updateClubValidation();
    renderSimulation();
    updateShareLinks();
  }

  // Event listeners
  els.fixtureList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="step"]');
    if (!btn) return;
    adjustScore(btn.dataset.id, btn.dataset.side, Number(btn.dataset.delta));
  });

  els.fixtureList.addEventListener('input', (e) => {
    const range = e.target.closest('input[data-action="poss"]');
    if (!range) return;
    const valEl = document.getElementById(`poss-val-${range.dataset.id}`);
    if (valEl) valEl.textContent = `${range.value}%`;
    setPossession(range.dataset.id, range.value);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      renderAll();
    });
  });

  document.querySelectorAll('.stage-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.stage = tab.dataset.stage;
      document.querySelectorAll('.stage-tab').forEach((item) => {
        const active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      renderFixtures();
    });
  });

  els.toggleConsensus.addEventListener('change', () => {
    state.showConsensus = els.toggleConsensus.checked;
    renderFixtures();
  });

  els.quickFillBtn.addEventListener('click', () => {
    state.picks = {
      g1: { h: 2, a: 1, poss: 58 },
      g2: { h: 2, a: 0, poss: 60 },
      g3: { h: 2, a: 1, poss: 52 },
      g4: { h: 1, a: 1, poss: 55 },
      k1: { h: 1, a: 1, poss: 63 },
      k2: { h: 2, a: 2, poss: 54 }
    };
    renderAll();
  });

  els.coachAlias.addEventListener('input', (e) => {
    state.coach = e.target.value;
    updateShareLinks();
  });

  els.clubName.addEventListener('input', (e) => {
    state.club = e.target.value;
    updateClubValidation();
    updateShareLinks();
  });

  els.copyLinkBtn.addEventListener('click', async () => {
    if (Object.keys(getFilledPicks()).length === 0) {
      els.copyStatus.textContent = t('needPickMsg');
      return;
    }
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      els.copyStatus.textContent = t('copiedMsg');
    } catch {
      els.copyStatus.textContent = url;
    }
  });

  els.demoDuelBtn.addEventListener('click', () => {
    state.rival = {
      v: 1,
      c: 'Lukas_97',
      k: 'SV Tippschein Nord',
      p: {
        g1: { h: 2, a: 0 },
        g2: { h: 1, a: 1 },
        g3: { h: 1, a: 1 },
        g4: { h: 2, a: 0 },
        k1: { h: 1, a: 1, poss: 58 },
        k2: { h: 2, a: 1 }
      }
    };
    if (Object.keys(getFilledPicks()).length === 0) {
      state.picks = {
        g1: { h: 2, a: 1, poss: 58 },
        g2: { h: 1, a: 0, poss: 60 },
        g3: { h: 2, a: 0, poss: 52 },
        g4: { h: 1, a: 0, poss: 55 },
        k1: { h: 1, a: 1, poss: 64 },
        k2: { h: 2, a: 2, poss: 53 }
      };
    }
    renderAll();
    document.getElementById('slip').scrollIntoView({ behavior: 'smooth' });
  });

  els.clearDuelBtn.addEventListener('click', () => {
    state.rival = null;
    const cleanUrl = window.location.href.split('?')[0];
    window.history.replaceState({}, '', cleanUrl);
    renderAll();
  });

  els.simulateBtn.addEventListener('click', () => {
    state.simulated = !state.simulated;
    renderFixtures();
    renderSimulation();
  });

  // Hydrate shared duel link if present in ?slip=
  const params = new URLSearchParams(window.location.search);
  const incoming = params.get('slip');
  if (incoming) {
    const decoded = decodePayload(incoming);
    if (decoded && decoded.p && typeof decoded.p === 'object') {
      state.rival = decoded;
      if (decoded.l === 'de' || decoded.l === 'en') {
        state.lang = decoded.l;
      }
    }
  }

  renderAll();
})();
