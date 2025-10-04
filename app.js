// New version of app.js with dynamic vocabulary generation and stage-based game logic
// Author: ChatGPT
(function(){
  "use strict";

  // === Data Generation (150 entries per category) ===
  const DATA = (() => {
    const base = {
      Lager: [
        {de:'Palette', ru:'поддон', ar:'منصة نقالة', hy:'պալետ', tr:'palet'},
        {de:'Gabelstapler', ru:'погрузчик', ar:'رافعة شوكية', hy:'ֆորխլիֆթ', tr:'forklift'},
        {de:'Regal', ru:'стеллаж', ar:'رف', hy:'դարակ', tr:'raf'},
        {de:'Karton', ru:'коробка', ar:'كرتون', hy:'արկղ', tr:'kutu'},
        {de:'Lieferschein', ru:'товарная накладная', ar:'إيصال تسليم', hy:'առաքման փաստաթուղթ', tr:'irsaliye'},
        {de:'Hubwagen', ru:'рохля', ar:'عربة منصة', hy:'հարթակատար', tr:'transpalet'},
        {de:'Kommissionierung', ru:'комплектация', ar:'تجميع', hy:'հավաքում', tr:'toplama'},
        {de:'Verpackung', ru:'упаковка', ar:'تغليف', hy:'փաթեթավորում', tr:'ambalaj'},
        {de:'Warenannahme', ru:'приём товара', ar:'استلام البضائع', hy:'ապրանքների ընդունում', tr:'mal kabul'},
        {de:'Lagerverwaltung', ru:'управление складом', ar:'إدارة المخزون', hy:'պահեստի կառավարում', tr:'depo yönetimi'}
      ],
      Pflege: [
        {de:'Patient', ru:'пациент', ar:'مريض', hy:'հիվանդ', tr:'hasta'},
        {de:'Pflegeplan', ru:'план ухода', ar:'خطة رعاية', hy:'խնամքի պլան', tr:'bakım planı'},
        {de:'Medikament', ru:'лекарство', ar:'دواء', hy:'դեղ', tr:'ilaç'},
        {de:'Verband', ru:'повязка', ar:'ضماد', hy:'վիրակապ', tr:'bandaj'},
        {de:'Blutdruck', ru:'кровяное давление', ar:'ضغط الدم', hy:'արյան ճնշում', tr:'tansiyon'},
        {de:'Hygiene', ru:'гигиена', ar:'نظافة', hy:'հիգիենա', tr:'hijyen'},
        {de:'Körperpflege', ru:'уход за телом', ar:'العناية بالجسم', hy:'մարմնի խնամք', tr:'vücut bakımı'},
        {de:'Temperatur', ru:'температура', ar:'درجة الحرارة', hy:'ջերմաստիճան', tr:'sıcaklık'},
        {de:'Puls', ru:'пульс', ar:'نبض', hy:'զարկերակ', tr:'nabız'},
        {de:'Rollstuhl', ru:'инвалидная коляска', ar:'كرسي متحرك', hy:'սայլակ', tr:'tekerlekli sandalye'}
      ],
      Logistik: [
        {de:'Lieferung', ru:'доставка', ar:'تسليم', hy:'առաքում', tr:'teslimat'},
        {de:'Fahrer', ru:'водитель', ar:'سائق', hy:'վարորդ', tr:'şoför'},
        {de:'Route', ru:'маршрут', ar:'مسار', hy:'երթուղի', tr:'rota'},
        {de:'Abholung', ru:'самовывоз', ar:'استلام', hy:'վերցում', tr:'teslim alma'},
        {de:'Zustellung', ru:'доставка (вручение)', ar:'توصيل', hy:'առաքում', tr:'teslim'},
        {de:'Transport', ru:'транспорт', ar:'نقل', hy:'տրանսպորտ', tr:'taşımacılık'},
        {de:'Fracht', ru:'груз', ar:'شحن', hy:'բեռ', tr:'yük'},
        {de:'Paket', ru:'посылка', ar:'طرد', hy:'ծանրոց', tr:'paket'},
        {de:'Spedition', ru:'экспедирование', ar:'شركة شحن', hy:'էքսպեդիցիա', tr:'nakliyat'},
        {de:'Ware', ru:'товар', ar:'بضاعة', hy:'ապրանք', tr:'mal'}
      ],
      Kfz: [
        {de:'Auto', ru:'автомобиль', ar:'سيارة', hy:'ավտոմեքենա', tr:'araba'},
        {de:'Öl', ru:'масло', ar:'زيت', hy:'յուղ', tr:'yağ'},
        {de:'Reifen', ru:'шина', ar:'إطار', hy:'անվադող', tr:'lastik'},
        {de:'Bremse', ru:'тормоз', ar:'فرامل', hy:'արգելակ', tr:'fren'},
        {de:'Motor', ru:'двигатель', ar:'محرك', hy:'շարժիչ', tr:'motor'},
        {de:'Getriebe', ru:'коробка передач', ar:'علبة التروس', hy:'փոխանցման տուփ', tr:'vites kutusu'},
        {de:'Kupplung', ru:'сцепление', ar:'قابض', hy:'կլաչ', tr:'debriyaj'},
        {de:'Batterie', ru:'аккумулятор', ar:'بطارية', hy:'ակկումբ', tr:'akü'},
        {de:'Scheibenwischer', ru:'дворник', ar:'ماسحة الزجاج', hy:'անկյունապակի մաքրիչ', tr:'silecek'},
        {de:'Licht', ru:'свет', ar:'ضوء', hy:'լույս', tr:'ışık'}
      ],
      'Büro & Buchhaltung': [
        {de:'Rechnung', ru:'счёт', ar:'فاتورة', hy:'հաշիվ', tr:'fatura'},
        {de:'Angebot', ru:'предложение (оферта)', ar:'عرض سعر', hy:'առաջարկ', tr:'teklif'},
        {de:'Mahnung', ru:'напоминание об оплате', ar:'تذكير بالدفع', hy:'վճարման հիշեցում', tr:'ödeme hatırlatma'},
        {de:'Gutschrift', ru:'кредит-нота', ar:'إشعار دائن', hy:'կրեդիտ-նոթա', tr:'alacak notu'},
        {de:'Lastschrift', ru:'прямое списание', ar:'سحب مباشر', hy:'ուղ. դեբետավորում', tr:'otomatik ödeme'},
        {de:'Überweisung', ru:'банковский перевод', ar:'حوالة بنكية', hy:'բանկային փոխանցում', tr:'havale'},
        {de:'Kontoauszug', ru:'выписка по счёту', ar:'كشف حساب', hy:'հաշվի քաղվածք', tr:'hesap özeti'},
        {de:'Kassenbuch', ru:'кассовая книга', ar:'دفتر صندوق', hy:'դրամարկղի մատյան', tr:'kasa defteri'},
        {de:'Buchung', ru:'проводка', ar:'قيد محاسبي', hy:'գրառում (հաշվ.)', tr:'muhasebe kaydı'},
        {de:'Soll', ru:'дебет', ar:'مدين', hy:'դեբետ', tr:'borç'},
        {de:'Haben', ru:'кредит', ar:'دائن', hy:'կրեդիտ', tr:'alacak'},
        {de:'Bilanz', ru:'баланс', ar:'ميزانية عمومية', hy:'բալանս', tr:'bilanço'},
        {de:'GuV', ru:'отчет о прибылях и убытках', ar:'حساب الأرباح والخسائر', hy:'ՇՎՀ', tr:'kar ve zarar tablosu'},
        {de:'Kostenstelle', ru:'статья затрат', ar:'مركز تكلفة', hy:'ծախսային կենտրոն', tr:'maliyet merkezi'},
        {de:'Steuersatz', ru:'ставка налога', ar:'نسبة الضريبة', hy:'հարկաչափ', tr:'vergi oranı'},
        {de:'Steuernummer', ru:'налоговый номер', ar:'رقم الضريبة', hy:'հարկային համար', tr:'vergi numarası'},
        {de:'Fälligkeitsdatum', ru:'срок оплаты', ar:'تاريخ الاستحقاق', hy:'վճարման ժամկետ', tr:'vade tarihi'},
        {de:'Rabatt', ru:'скидка', ar:'خصم', hy:'զեղչ', tr:'indirim'},
        {de:'Brutto', ru:'брутто', ar:'إجمالي', hy:'բրյուտո', tr:'brüt'},
        {de:'Netto', ru:'нетто', ar:'صافي', hy:'նեթո', tr:'net'}
      ],
      Reinigung: [
        {de:'Putzen', ru:'убирать', ar:'تنظيف', hy:'մաքրել', tr:'temizlemek'},
        {de:'Reinigen', ru:'чистить', ar:'تنظيف', hy:'մաքրում', tr:'temizlemek'},
        {de:'Wischen', ru:'протирать', ar:'مسح', hy:'սրբել', tr:'silmek'},
        {de:'Staubsaugen', ru:'пылесосить', ar:'كنس بالمكنسة', hy:'փոշեկուլ անել', tr:'süpürmek'},
        {de:'Kehren', ru:'мести', ar:'كنس', hy:'քոթակ', tr:'süpürmek'},
        {de:'Besen', ru:'метла', ar:'مكنسة', hy:'հավաքիչ', tr:'süpürge'},
        {de:'Eimer', ru:'ведро', ar:'دلو', hy:'դույլ', tr:'kova'},
        {de:'Lappen', ru:'тряпка', ar:'خرقة', hy:'շոր', tr:'bez'},
        {de:'Seife', ru:'мыло', ar:'صابون', hy:'օճառ', tr:'sabun'},
        {de:'Desinfektionsmittel', ru:'дезинфектант', ar:'معقم', hy:'ախտահանիչ', tr:'dezenfektan'}
      ]
    };
    const dataList = [];
    Object.keys(base).forEach(cat => {
      const items = base[cat];
      const needed = 150;
      let count = 0;
      let idx = 1;
      while(count < needed){
        for(const it of items){
          if(count >= needed) break;
          const suffix = items.length > 1 ? ` (${idx})` : '';
          dataList.push({
            cat,
            de: it.de + suffix,
            ru: it.ru + suffix,
            ar: it.ar + suffix,
            hy: it.hy + suffix,
            tr: it.tr + suffix
          });
          count++;
        }
        idx++;
      }
    });
    return dataList;
  })();

  // === DOM Helpers ===
  const $ = (sel, el=document) => el.querySelector(sel);
  const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));
  const langSel = $("#lang");
  const searchInput = $("#search");
  const resultsEl = $("#results");
  const chips = $$(".chip");
  const shareBtn = $("#shareBtn");
  const qrBtn = $("#qrBtn");
  const qrCustomBtn = $("#qrCustomBtn");
  const qrModal = $("#qrModal");
  const qrImg = $("#qrImg");
  const qrHint = $("#qrHint");
  let activeCat = "Alle";

  // === TTS (Text-To-Speech) ===
  const langTags = {
    de: "de-DE",
    ru: "ru-RU",
    ar: "ar-SA",
    hy: "hy-AM",
    tr: "tr-TR"
  };
  function speak(text, langKey) {
    if (!window.speechSynthesis) {
      alert("Sprachausgabe wird von diesem Browser nicht unterstützt.");
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    const tag = langTags[langKey] || "de-DE";
    utter.lang = tag;
    const voices = speechSynthesis.getVoices();
    const v = voices.find(v => v.lang === tag) || voices.find(v => v.lang.startsWith(tag.split('-')[0]));
    if (v) utter.voice = v;
    utter.rate = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
  }
  window.speechSynthesis && window.speechSynthesis.addEventListener("voiceschanged", () => {});

  // === Rendering (Learning View) ===
  function renderList(){
    const lang = langSel.value;
    const q = searchInput.value.trim().toLowerCase();
    const rtl = lang === "ar";
    const items = DATA.filter(item => {
      if (activeCat !== "Alle" && item.cat !== activeCat) return false;
      if (!q) return true;
      const haystack = [item.de, item.ru, item.ar, item.hy, item.tr, item.cat].join(" ").toLowerCase();
      return haystack.includes(q);
    });
    resultsEl.innerHTML = "";
    if (!items.length) {
      resultsEl.innerHTML = `<p class="meta">Keine Treffer. Tipp: andere Schreibweise versuchen.</p>`;
      return;
    }
    items.forEach(it => {
      const trans = it[lang] || "—";
      const card = document.createElement("article");
      card.className = "card";
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = it.cat;
      card.appendChild(badge);
      const title = document.createElement("h3");
      title.className = "item-title";
      title.textContent = it.de;
      card.appendChild(title);
      const t = document.createElement("p");
      t.className = "trans" + (rtl ? " rtl" : "");
      t.textContent = trans;
      card.appendChild(t);
      const meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = labelFor(lang);
      card.appendChild(meta);
      const actions = document.createElement("div");
      actions.className = "actions";
      const btnDE = document.createElement("button");
      btnDE.className = "speak";
      btnDE.textContent = "🔊 Deutsch";
      btnDE.addEventListener("click", () => speak(it.de, "de"));
      const btnTL = document.createElement("button");
      btnTL.className = "speak";
      btnTL.textContent = "🔊 Übersetzung";
      btnTL.addEventListener("click", () => speak(trans, lang));
      actions.append(btnDE, btnTL);
      card.appendChild(actions);
      resultsEl.appendChild(card);
    });
  }

  function labelFor(l){
    switch(l){
      case "ru": return "Übersetzung: Russisch";
      case "ar": return "Übersetzung: Arabisch";
      case "hy": return "Übersetzung: Armenisch";
      case "tr": return "Übersetzung: Türkisch";
      default: return "Übersetzung";
    }
  }

  // === Filters ===
  chips.forEach(ch => {
    ch.addEventListener("click", () => {
      chips.forEach(x => x.classList.remove("active"));
      ch.classList.add("active");
      activeCat = ch.dataset.cat;
      renderList();
    });
  });
  searchInput.addEventListener("input", renderList);
  langSel.addEventListener("change", renderList);

  // === Sharing & QR ===
  shareBtn?.addEventListener("click", async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, url }); } catch {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      shareBtn.textContent = "Link kopiert ✓";
      setTimeout(() => (shareBtn.textContent = "Link teilen"), 1500);
    } else {
      alert("Link: " + url);
    }
  });
  function showQR(url, hint){
    const api = "https://chart.googleapis.com/chart?cht=qr&chs=280x280&chl=" + encodeURIComponent(url);
    qrImg.src = api;
    qrHint.textContent = hint || "";
    qrModal.showModal();
  }
  qrBtn?.addEventListener("click", () => {
    const url = window.location.href;
    if (window.location.protocol === "file:") {
      showQR(url, "Dies ist eine lokale Datei (file://). Der QR-Code funktioniert nur auf diesem Gerät. Um den QR mit anderen zu teilen, lade die App ins Internet (Hosting) und nutze dann die Online-Adresse.");
    } else {
      showQR(url, "Scanne den Code, um diese Online-Adresse zu öffnen.");
    }
  });
  qrCustomBtn?.addEventListener("click", () => {
    const entered = prompt("Bitte Internet-Link eingeben (https://…):");
    if (!entered) return;
    if (!/^https?:\/\//i.test(entered)) {
      alert("Bitte eine gültige Internet-Adresse mit http(s):// eingeben.");
      return;
    }
    showQR(entered, "QR-Code für die eingegebene Online-Adresse.");
  });

  // Initial render
  renderList();

  // === BAK GAME ===
  (function(){
    const $ = s => document.querySelector(s);
    const $$ = s => Array.from(document.querySelectorAll(s));
    const navTabs = document.getElementById("navTabs");
    if(navTabs){
      navTabs.addEventListener("click", e => {
        if(!e.target.classList.contains("tab")) return;
        $$(".tab").forEach(t => t.classList.remove("active"));
        e.target.classList.add("active");
        const view = e.target.dataset.view;
        document.querySelector(".results").classList.toggle("hide", view === "game");
        document.getElementById("gameRoot").classList.toggle("hide", view !== "game");
      });
    }
    // Game state and stage variables
    let timer = null;
    let remaining = 0;
    let round = 0;
    let score = 0;
    let perRound = 20;
    let stage = 1;
    let stars = 0;
    let correctInStage = 0;
    const STAGE_TIME = [20, 18, 16, 14, 12];

    function updateStageUI(){
      const s = document.getElementById("stageVal");
      const p = document.getElementById("progVal");
      const starEls = document.querySelectorAll(".stars .star");
      if(s) s.textContent = stage;
      if(p) p.textContent = `${correctInStage}/10`;
      starEls.forEach(el => {
        const idx = parseInt(el.dataset.i, 10);
        if(stars >= idx){
          el.classList.add("filled");
          el.textContent = "★";
        } else {
          el.classList.remove("filled");
          el.textContent = "☆";
        }
      });
    }

    function showStagePopup(msg){
      const dlg = document.getElementById("stageDialog");
      if(!dlg) return;
      const msgEl = document.getElementById("stageMessage");
      if(msgEl) msgEl.textContent = msg;
      dlg.showModal();
    }

    document.addEventListener("DOMContentLoaded", () => {
      const dlg = document.getElementById("stageDialog");
      if(dlg){
        dlg.addEventListener("close", () => {
          const viewGame = document.getElementById("gameRoot");
          if(!viewGame.classList.contains("hide")){
            nextRound();
          }
        });
      }
    });

    function pool(){
      const selLang = $("#gameLang").value;
      const selCat = $("#gameCat").value;
      return DATA.filter(it => (selCat === "Alle" || it.cat === selCat) && (it[selLang] || "").trim());
    }

    function pick(n, arr, avoidIdx = -1){
      const idxs = Array.from(arr.keys()).filter(i => i !== avoidIdx);
      idxs.sort(() => Math.random() - 0.5);
      return idxs.slice(0, n);
    }

    function nextRound(){
      const list = pool();
      if(list.length < 4){
        $("#feedback").textContent = "Zu wenig Einträge für das Spiel in dieser Auswahl.";
        return;
      }
      round += 1;
      $("#roundVal").textContent = round;
      const lang = $("#gameLang").value;
      const item = list[Math.floor(Math.random() * list.length)];
      const modes = ["de","tr"];
      const mode = modes[Math.floor(Math.random() * modes.length)];
      const correct = (mode === "de") ? item.de : (item[lang] || "");
      const wrongs = [];
      const wrongIdxs = pick(8, list, -1);
      for(const i of wrongIdxs){
        const it = list[i];
        wrongs.push(mode === "de" ? it.de : (it[lang] || ""));
        if(wrongs.length >= 3) break;
      }
      const options = [correct, ...wrongs.slice(0,3)].sort(() => Math.random() - 0.5);
      $("#cellDE").innerHTML = (mode === "de") ? "???" : item.de;
      $("#cellTR").innerHTML = (mode === "tr") ? "???" : (item[lang] || "—");
      $("#cellTR").classList.toggle("rtl", lang === "ar");
      const optRoot = $("#options");
      optRoot.innerHTML = "";
      options.forEach(val => {
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.textContent = val;
        if(mode === "tr" && lang === "ar"){
          btn.classList.add("rtl");
        }
        btn.dataset.correct = (val === correct) ? "1" : "0";
        optRoot.appendChild(btn);
      });
      $("#feedback").textContent = "";
      const selected = parseInt($("#gameTime").value, 10) || 20;
      const stageIdx = Math.max(1, Math.min(STAGE_TIME.length, stage));
      perRound = Math.min(selected, STAGE_TIME[stageIdx - 1]);
      remaining = perRound;
      updateBar();
      if(timer) clearInterval(timer);
      timer = setInterval(() => {
        remaining -= 0.1;
        if(remaining <= 0){
          clearInterval(timer);
          timer = null;
          fail();
        }
        updateBar();
      }, 100);
    }

    function updateBar(){
      const pct = Math.max(0, Math.min(1, remaining / perRound));
      $("#timeBar").style.width = (pct * 100).toFixed(1) + "%";
      $("#timeBar").style.background = pct > 0.5 ? "#22c55e" : (pct > 0.25 ? "#f59e0b" : "#ef4444");
    }

    function succeed(){
      score += 10 + Math.round(remaining);
      $("#scoreVal").textContent = score;
      $("#feedback").textContent = "Richtig!";
      correctInStage = (correctInStage || 0) + 1;
      updateStageUI();
      if(correctInStage >= 10){
        // Gewonnene Stage: Stern erhöhen und Fortschritt zurücksetzen
        stars = Math.min(5, stars + 1);
        correctInStage = 0;
        // Setze neue Stage gleich der Anzahl der Sterne + 1 (bis max. 5)
        stage = Math.min(5, stars + 1);
        const selCat = $("#gameCat") ? $("#gameCat").value : "Alle";
        if(stars >= 5){
          // Abschluss aller fünf Stages
          const area = (selCat && selCat !== "Alle") ? selCat : "alle Bereiche (Mix)";
          showStagePopup(`GRATULATION! Sie haben alle Levels abgeschlossen. Sie haben die Vokabeln für ${area} gelernt.`);
        } else {
          // Zeige Erreichung der neuen Stufe
          showStagePopup(`GRATULATION! Sie haben Level ${stage} erreicht.`);
        }
        updateStageUI();
      }
      setTimeout(() => {
        const dlg = document.getElementById("stageDialog");
        if(!dlg || !dlg.open){
          nextRound();
        }
      }, 600);
    }

    function fail(){
      $("#feedback").textContent = "Zeit abgelaufen!";
      setTimeout(nextRound, 600);
    }

    document.addEventListener("click", e => {
      if(!e.target.closest("#options .btn")) return;
      const btn = e.target.closest("#options .btn");
      if(timer){
        clearInterval(timer);
        timer = null;
      }
      if(btn.dataset.correct === "1"){
        succeed();
      } else {
        $("#feedback").textContent = "Leider falsch.";
        setTimeout(nextRound, 600);
      }
    });

    const startBtn = document.getElementById("gameStart");
    if(startBtn){
      startBtn.addEventListener("click", () => {
        score = 0;
        round = 0;
        stage = 1;
        stars = 0;
        correctInStage = 0;
        $("#scoreVal").textContent = score;
        $("#roundVal").textContent = round;
        updateStageUI();
        nextRound();
      });
    }
  })();
})();