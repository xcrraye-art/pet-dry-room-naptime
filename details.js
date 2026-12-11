(() => {
  'use strict';

  const models = [
    { id: 'xd60-pro', name: 'XD60 Pro', capacity: 79, size: [49.3, 45.2, 44.8], photo: 'xd60-lineup-real' },
    { id: 'xd80', name: 'XD80', capacity: 85, size: [45.2, 51.8, 49.3], photo: 'xd80-lineup' },
    { id: 'xd150', name: 'XD150', capacity: 150, size: [69, 55.6, 60.5], photo: 'editorial-home' }
  ];

  const copy = {
    zh: {
      titles: { models: '产品系列', fit: '尺寸对比', faq: '常见问题', xd80: 'XD80' },
      close: '关闭', view: '查看', product: '查看商品页', compare: '比较尺寸', all: '全部型号',
      descriptions: [
        '机身重 9.3 kg。吹完毛，抽出底板就能清理落在上面的浮毛。',
        '门里藏着小彩球。风一吹，猫咪就能隔着玻璃看它们跳起来。',
        '三款里空间最大，底下有四个万向脚轮，挪个位置也方便。'
      ],
      fitIntro: '先量量家里准备放机器的地方。机身前面要留够开门的空间，四周也要留空通风。',
      dimensions: '机身外寸（厘米）', columns: ['型号', '宽', '深', '高'],
      fitTip: '给它留多少空间？',
      fitText: '量一量它的体长和身高。选好容量后，再核对舱内可用尺寸和适用体型。',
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
      titles: { models: '製品一覧', fit: 'サイズ比較', faq: 'よくある質問', xd80: 'XD80' },
      close: '閉じる', view: '詳しく見る', product: '製品ページを見る', compare: 'サイズを比較する', all: '製品一覧',
      descriptions: [
        '本体は9.3 kg。使い終わったら底板を外して、抜け毛を取り除けます。',
        '風に乗って、扉の中でカラーボールが弾みます。猫はガラス越しにその動きを楽しめます。',
        '3機種の中でいちばん広い庫内。4つのキャスターで置き場所も調整できます。'
      ],
      fitIntro: 'まずは置きたい場所を測ってみましょう。手前には扉を開くスペースを、周りには通気のためのゆとりを。',
      dimensions: '本体外寸（cm）', columns: ['機種', '幅', '奥行', '高さ'],
      fitTip: 'うちの子に合う広さは？',
      fitText: '体長と体高を測り、容量を目安に選びましょう。ご購入前に、実際に使える庫内の寸法と対応する体格もご確認ください。',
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
      titles: { models: 'Our models', fit: 'Compare sizes', faq: 'Common questions', xd80: 'XD80' },
      close: 'Close', view: 'View', product: 'View product page', compare: 'Compare sizes', all: 'All models',
      descriptions: [
        'Our lightest model at 9.3 kg. Lift out the floor panel to clear away loose fur after a bath.',
        'Little colored balls bounce between the glass panes, giving your cat something to watch as their coat dries.',
        'The roomiest of the three, with four swivel casters to help you move it around the house.'
      ],
      fitIntro: 'Measure the spot you have in mind. Leave room to open the door fully and space around the unit for air to circulate.',
      dimensions: 'Outside dimensions (cm)', columns: ['Model', 'Width', 'Depth', 'Height'],
      fitTip: 'Will your cat fit?',
      fitText: 'Measure your cat’s length and height. Once you have a capacity in mind, check the usable space inside and the recommended pet size.',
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
  const switcher = (view, label) =>
    `<button type="button" class="pdr-link" data-panel="${view}">${label}</button>`;
  const modelLink = (lang, model, label) =>
    `<a class="pdr-link" href="${productLink(lang, model.id)}" target="_blank" rel="noopener noreferrer">${label}</a>`;

  function render(view, lang, t) {
    if (view === 'models') {
      return models.map((model, index) => {
        const linkText = lang === 'ja' ? model.name + 'を' + t.view : t.view + ' ' + model.name;
        return `<article class="pdr-model">
          <img src="assets/${model.photo}.webp" alt="" width="164" height="164">
          <div><h3>${model.name}<span>${model.capacity} L</span></h3>
            <p>${t.descriptions[index]}</p>
            ${model.id === 'xd80' ? switcher('xd80', linkText) : modelLink(lang, model, linkText)}
          </div>
        </article>`;
      }).join('') + `<div class="pdr-actions">${switcher('fit', t.compare)}</div>`;
    }
    if (view === 'fit') {
      return `<p>${t.fitIntro}</p>
        <table><caption>${t.dimensions}</caption>
          <thead><tr>${t.columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
          <tbody>${models.map(model => `<tr><th scope="row">${model.name}<span>${model.capacity} L</span></th>
            ${model.size.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <section><h3>${t.fitTip}</h3><p>${t.fitText}</p></section>
        <div class="pdr-actions">${switcher('models', t.all)}</div>`;
    }
    if (view === 'faq') {
      return t.questions.map(([question, answer], i) =>
        `<details${i === 0 ? ' open' : ''}><summary>${question}</summary><p>${answer}</p></details>`
      ).join('') + `<div class="pdr-actions">${switcher('fit', t.compare)}</div>`;
    }
    return `<img class="pdr-window" src="assets/xd80-door-feature.webp" width="1080" height="1080" alt="${t.photo}">
      ${t.sections.map(([title, body]) => `<section><h3>${title}</h3><p>${body}</p></section>`).join('')}
      <p class="pdr-care">${t.care}</p>
      <div class="pdr-actions">${modelLink(lang, models[1], t.product)}${switcher('models', t.all)}</div>`;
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
      if (button?.dataset.panel) return window.showDetails(button.dataset.panel, el.lang);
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
    if (!Object.hasOwn(t.titles, view)) view = 'models';
    panel ??= createPanel();
    panel.lang = lang;
    panel.innerHTML = `
      <div class="pdr-heading">
        <h2 id="pdr-panel-title">${t.titles[view]}${view === 'xd80' ? '<span>85 L</span>' : ''}</h2>
        <button class="pdr-close" type="button" data-close autofocus aria-label="${t.close}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
        </button>
      </div>
      <div class="pdr-content">${render(view, lang, t)}</div>`;
    if (!panel.open) panel.showModal();
    else panel.querySelector('.pdr-close').focus({ preventScroll: true });
    panel.scrollTop = 0;
  };
})();
