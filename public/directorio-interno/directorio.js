(() => {
  const get = selector => document.querySelector(selector);
  const search = get('input');
  const groups = [...document.querySelectorAll('section')];
  const views = [...document.querySelectorAll('.views button')];
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const rows = [];
  const state = get('#state');
  const states = {full:'Mejorada',partial:'Ajuste puntual',unknown:'Sin revisión registrada'};
  get('.tracking').hidden=false;
  let kind = '', timer;
  const download = get('#export');
  const notice = get('#notice');
  get('#tools').hidden = download.hidden = false;
  for (const group of groups) {
    const category = document.createElement('a');
    category.href = '#' + group.id;
    const title = group.querySelector('h2').textContent;
    category.textContent = title;
    const total = document.createElement('span');
    category.append(total);
    get('#categories').append(category);
    for (const row of group.querySelectorAll('article')) {
      const link = row.querySelector('a');
      const name = row.querySelector('strong').textContent;
      const text = normalize([title, name, row.querySelector('span').textContent, link.href].join(' '));
      const button = get('#copy').content.firstElementChild.cloneNode(true);
      button.setAttribute('aria-label', 'Copiar enlace de ' + name);
      button.onclick = async () => {
        clearTimeout(timer);
        try {
          await navigator.clipboard.writeText(link.href);
          notice.textContent = 'Enlace copiado · ' + name;
          timer = setTimeout(()=>notice.textContent='',2300);
        } catch {
          window.prompt('Copiá este enlace público', link.href);
        }
      };
      const badge=document.createElement('em');
      badge.textContent=states[row.dataset.state];
      const note=document.createElement('div');
      note.className='note';
      note.append(badge,row.dataset.note);
      link.append(note);
      row.append(button);
      rows.push({row,group,text,fields:[title,name,link.href,badge.textContent,row.dataset.note]});
    }
  }
  function filter() {
    const words = normalize(search.value).split(' ');
    let count = 0;
    for (const {row,group,text} of rows) {
      row.hidden = Boolean(state.value && state.value!==row.dataset.state) || Boolean(kind && kind!==group.dataset.kind) || !words.every(word=>text.includes(word));
      if (!row.hidden) count++;
    }
    groups.forEach((group,i)=>{
      const n = group.querySelectorAll('article:not([hidden])').length;
      const category = get('#categories').children[i];
      group.hidden = category.hidden = !n;
      category.lastChild.textContent = n;
      const done = group.querySelectorAll('article[data-state="full"]:not([hidden])').length;
      group.querySelector('h2').dataset.count=done+' de '+n+' mejoradas';
    });
    const done=rows.filter(({row})=>!row.hidden && row.dataset.state==='full').length;
    get('#progress').textContent=count?done+' de '+count+' mejoradas · '+Math.round(100*done/count)+'% de la selección':'Sin coincidencias';
    get('#status').textContent = count ? count+' de '+rows.length+' páginas'+(kind==='ads'?' · Servicios para campañas':'') : 'No encontramos páginas con esos filtros.';
    get('#reset').hidden = !kind && !search.value && !state.value;
    get('nav').hidden = !count;
    download.disabled = !count;
    views.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.kind===kind)));
  }
  state.onchange=filter;
  search.oninput = filter;
  views.forEach(button=>button.onclick = ()=>{kind=button.dataset.kind;filter()});
  get('#reset').onclick = ()=>{search.value='';kind='';state.value='';filter();search.focus()};
  download.onclick = ()=>{
    const table = [['Categoría','Página','URL','Estado','Mejora registrada'],...rows.filter(item=>!item.row.hidden).map(item=>item.fields)];
    const data = table.map(fields=>fields.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\uFEFF',data],{type:'text/csv;charset=utf-8'}));
    link.download = 'ideamos-'+(kind||'paginas')+'.csv';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  };
  filter();
})();
