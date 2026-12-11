(() => {
  'use strict';

  const models = [
    { id: 'xd60-pro', name: 'XD60 Pro', capacity: 79, size: [49.3, 45.2, 44.8], photo: 'xd60-lineup-real' },
    { id: 'xd80', name: 'XD80', capacity: 85, size: [45.2, 51.8, 49.3], photo: 'xd80-lineup' },
    { id: 'xd150', name: 'XD150', capacity: 150, size: [69, 55.6, 60.5], photo: 'xd150-lineup' }
  ];

  const copy = {
    zh: {
      lineup: '哪款更适合你家？', fitTitle: '家里放得下吗？', top: '回到顶部',
      routine: ['洗澡之后', '先用毛巾擦一擦。', '用柔软的毛巾轻轻按去多余的水分，再按说明书开始吹毛。坐在旁边陪它一会儿，让它抬头就能看见你。'],
      titles: { models: '产品系列', fit: '尺寸对比', faq: '常见问题' },
      close: '关闭', product: '查看商品页', compare: '比较尺寸', all: '全部型号',
      descriptions: [
        '抽出底板，轻松清理掉落的浮毛。',
        '彩球随风跳，猫咪隔着玻璃追着看。',
        '舱内更宽敞，四个脚轮方便挪动。'
      ],
      fitIntro: '先量量家里准备放机器的地方。机身前面要留够开门的空间，四周也要留空通风。',
      dimensions: '机身外寸（厘米）', columns: ['型号', '宽', '深', '高'],
      questions: [
        ['怎么选合适的大小？', '先量它的体长和身高，再核对舱内可用尺寸和适用体型。容量可以帮助你初选，机身外寸用来判断家里能不能放下。'],
        ['洗完澡能直接进去吗？', '先用毛巾吸掉多余的水分，再按对应型号的说明书操作。吹毛时请留在旁边，随时看看它的状态。'],
        ['XD80 的彩球会滚到脚边吗？', '彩球在舱门的双层玻璃之间，和猫咪隔开。送风时，小球会在夹层里跳起来。'],
        ['放在家里要留多少空间？', '前面要能把门完全打开，四周要留出通风空间。具体间距和电源要求请查看对应型号的说明书。'],
        ['吹完毛怎么清理？', '先清掉舱内的浮毛。XD60 Pro 的底板可以取出，其他可拆洗部件和滤网的清洁方法请查看对应型号的说明书。']
      ],
      photo: 'XD80 烘干舱与双层玻璃门内的彩球',
      sections: [
        ['风一吹，彩球就跳起来了', '舱门的两层玻璃之间藏着小彩球。烘干时，气流带着它们上下弹跳，猫咪在舱里就能看见。'],
        ['肚皮下也有风', '风从底板的出风口往上吹。烘干时，机器会持续监测和调节舱内温度。']
      ],
      care: '洗完澡，先用毛巾吸去多余的水分。吹毛时请陪在它身边，留意它的反应。'
    },
    ja: {
      lineup: 'うちの子に合う一台は？', fitTitle: 'わが家に置けるサイズは？', top: 'トップへ戻る',
      routine: ['おふろのあとに', 'まずはタオルで。', 'やわらかいタオルで水気をやさしく吸い取ってから、説明書に沿ってドライルームへ。乾かしている間は、顔の見えるところで見守ってあげてください。'],
      titles: { models: '製品一覧', fit: 'サイズ比較', faq: 'よくある質問' },
      close: '閉じる', product: '製品ページを見る', compare: 'サイズを比較する', all: '製品一覧',
      descriptions: [
        '本体は9.3 kg。使い終わったら底板を外して、抜け毛を取り除けます。',
        '風に乗って弾むボールを、ガラス越しに目で追えます。',
        '3機種の中でいちばん広い庫内。4つのキャスターで置き場所も調整できます。'
      ],
      fitIntro: 'まずは置きたい場所を測ってみましょう。手前には扉を開くスペースを、周りには通気のためのゆとりを。',
      dimensions: '本体外寸（cm）', columns: ['機種', '幅', '奥行', '高さ'],
      questions: [
        ['サイズはどう選べばいいですか？', '体長と体高を測って、実際に使える庫内の寸法と対応する体格をご確認ください。設置場所には、本体の外寸を目安にしてください。'],
        ['おふろのあと、すぐに使えますか？', 'まずはタオルで余分な水分を拭き取ります。機種の取扱説明書に沿って使い、乾かしている間はそばで様子を見守ってください。'],
        ['XD80のボールは猫に触れますか？', 'カラーボールは扉の二重ガラスの間に入っています。猫がいる庫内とはガラスで仕切られていて、風が吹くとその中で弾みます。'],
        ['設置にはどのくらいの余裕が必要ですか？', '扉を開けられるように手前を空け、周りにも通気のためのスペースを取ってください。必要な間隔と電源の条件は機種の取扱説明書でご確認ください。'],
        ['使い終わったら、どうお手入れしますか？', '庫内に残った毛を取り除きます。XD60 Proは底板を外せます。取り外して洗える部品やフィルターのお手入れ方法は機種の取扱説明書をご覧ください。']
      ],
      photo: 'XD80の庫内と二重ガラスの間に入ったカラーボール',
      sections: [
        ['風に乗って、ボールが弾む', '扉の二重ガラスの間で小さなカラーボールがふわり。毛を乾かす間、猫は窓越しにその動きを目で追えます。'],
        ['おなかの下にも風を', '底面の吹き出し口から上向きに風を送ります。乾燥中は庫内の温度を測りながら調節します。']
      ],
      care: 'おふろのあとは、まずタオルで水気を取ります。乾かしている間は、そばで様子を見守ってください。'
    },
    en: {
      lineup: 'Which one fits your home?', fitTitle: 'Will it fit in my home?', top: 'Back to top',
      routine: ['After the bath', 'Start with a towel.', 'Gently blot away excess water before using the drying room. Follow the instructions for your model and stay where your pet can see you.'],
      titles: { models: 'Our models', fit: 'Compare sizes', faq: 'Common questions' },
      close: 'Close', product: 'View product page', compare: 'Compare sizes', all: 'All models',
      descriptions: [
        'Our lightest model at 9.3 kg. Lift out the floor panel to clear away loose fur after a bath.',
        'Little colored balls bounce between the glass panes, giving your cat something to watch as their coat dries.',
        'The roomiest of the three, with four swivel casters to help you move it around the house.'
      ],
      fitIntro: 'Measure the spot you have in mind. Leave room to open the door fully and space around the unit for air to circulate.',
      dimensions: 'Outside dimensions (cm)', columns: ['Model', 'Width', 'Depth', 'Height'],
      questions: [
        ['Which size should I choose?', 'Measure your pet’s length and height, then check the usable space inside and the recommended pet size. Use the outside dimensions to check the fit in your home.'],
        ['Can my cat go in straight after a bath?', 'Start by toweling off the excess water. Follow the manual for your model and stay close so you can see how your cat is doing throughout the session.'],
        ['Can my cat touch the balls in the XD80?', 'The balls stay between two panes of glass in the door, separate from your cat. Airflow sets them bouncing inside that space.'],
        ['How much space should I leave around it?', 'Leave room for the door to open fully and for air to circulate. Check your model’s manual for the exact clearance and power requirements.'],
        ['How do I clean it after use?', 'Clear out loose fur after each session. The XD60 Pro has a removable floor panel. Check your manual for parts you can wash and instructions for cleaning the filter.']
      ],
      photo: 'The XD80 chamber with colored balls between the glass panes of the door',
      sections: [
        ['A little bounce behind the glass', 'The same breeze that dries your cat’s coat lifts the tiny colored balls between the two panes of glass. Your cat can follow them through the window.'],
        ['A breeze from below', 'Vents in the floor send air up toward your cat’s belly. The unit monitors and adjusts the temperature inside as their coat dries.']
      ],
      care: 'Towel off excess water before drying. Stay nearby and keep an eye on your cat throughout the session.'
    }
  };

  const productLink = (lang, id) =>
    `https://pet-dry-room-gallery.hraye.chatgpt.site/${lang === 'ja' ? '' : lang + '/'}${id}.html`;
  const arrow = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';

  // Both the room and the catalog use the language chosen in the masthead.
  window.renderCollection = lang => {
    const t = copy[lang];
    document.querySelector('.store-top span').textContent = t.top;
    document.getElementById('models').innerHTML = `
      <div class="shop-wrap">
        <div class="shop-heading">
          <div>
            <p class="shop-label">${t.titles.models}</p>
            <h2 id="models-heading">${t.lineup}</h2>
          </div>
          <a class="compare-link" href="#fit">${t.compare}${arrow}</a>
        </div>
        <div class="lineup">
          ${models.map((m, i) => `<article>
            <a class="model-link" href="${productLink(lang, m.id)}" aria-label="${m.name} · ${t.product}">
              <div class="model-photo"><img src="assets/${m.photo}.webp" alt="" loading="lazy" decoding="async"></div>
              <div class="model-title">
                <h3>${m.name}</h3><span>${m.capacity} L</span><i>${arrow}</i>
              </div>
            </a>
            <p>${t.descriptions[i]}</p>
          </article>`).join('')}
        </div>
      </div>`;
    document.getElementById('use').innerHTML = `
      <img src="assets/editorial-bath.webp" alt="" width="1120" height="747" loading="lazy">
      <div>
        <p class="shop-label">${t.routine[0]}</p>
        <h2 id="use-heading">${t.routine[1]}</h2>
        <p>${t.routine[2]}</p>
      </div>`;
    document.getElementById('fit').innerHTML = `
      <div class="shop-wrap shop-split">
        <div>
          <p class="shop-label">${t.titles.fit}</p>
          <h2 id="fit-heading">${t.fitTitle}</h2>
          <p>${t.fitIntro}</p>
        </div>
        <table><caption>${t.dimensions}</caption>
          <thead><tr>${t.columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
          <tbody>${models.map(m => `<tr><th scope="row"><a href="${productLink(lang, m.id)}">${m.name}</a><span>${m.capacity} L</span></th>
            ${m.size.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`;
    document.getElementById('faq').innerHTML = `
      <div class="shop-wrap shop-split">
        <h2 id="faq-heading">${t.titles.faq}</h2>
        <div class="shop-questions">${t.questions.map(([question, answer]) =>
          `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}
        </div>
      </div>`;
  };

  function renderProduct(lang, t) {
    return `<img class="pdr-window" src="assets/xd80-door-feature.webp" width="1080" height="1080" alt="${t.photo}">
      ${t.sections.map(([title, body]) => `<section><h3>${title}</h3><p>${body}</p></section>`).join('')}
      <p class="pdr-care">${t.care}</p>
      <div class="pdr-actions">
        <a class="pdr-link" href="${productLink(lang, 'xd80')}" target="_blank" rel="noopener noreferrer">${t.product}</a>
        <a class="pdr-link" href="#models">${t.all}</a>
      </div>`;
  }

  let panel;
  function createPanel() {
    const el = document.createElement('dialog');
    el.className = 'pdr-info';
    el.setAttribute('aria-labelledby', 'pdr-panel-title');
    document.body.appendChild(el);
    el.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (button?.hasAttribute('data-close')) return el.close();
      if (event.target.closest('a[href="#models"]')) return el.close();
      if (event.target !== el) return;
      const box = el.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) el.close();
    });
    return el;
  }

  window.showDetails = (view, lang) => {
    if (!Object.hasOwn(copy, lang)) lang = 'zh';
    const t = copy[lang];
    if (view !== 'xd80') return;
    panel ??= createPanel();
    panel.lang = lang;
    panel.innerHTML = `
      <div class="pdr-heading">
        <h2 id="pdr-panel-title">XD80<span>85 L</span></h2>
        <button class="pdr-close" type="button" data-close autofocus aria-label="${t.close}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
        </button>
      </div>
      <div class="pdr-content">${renderProduct(lang, t)}</div>`;
    if (!panel.open) panel.showModal();
    else panel.querySelector('.pdr-close').focus({ preventScroll: true });
    panel.scrollTop = 0;
  };
})();
