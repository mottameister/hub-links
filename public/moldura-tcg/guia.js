const el = id => document.getElementById(id)
const canvas = document.querySelector('canvas')
const steps = [
  {
    title: 'Centralize a carta',
    text: 'Deite o fundo azul sobre uma superfície limpa, com as quatro guias em L para cima. Coloque a carta entre elas, com a arte voltada para você.',
    tip: 'As guias são para uma carta de 63 × 88 mm sem sleeve. Faça o primeiro teste com uma carta sem valor.'
  },
  {
    title: 'Apoie o acrílico',
    text: 'Confira se não há pó nas duas faces da chapa. Segure pelas bordas e abaixe o acrílico sobre a carta, alinhado ao fundo azul.',
    tip: 'Olhe pelos quatro cantos. A carta deve continuar plana e dentro das guias.'
  },
  {
    title: 'Deslize pelo aro',
    text: 'Deixe o aro deitado com a frente para cima. Insira as três camadas juntas pela abertura inferior. Incline levemente a ponta que está na sua mão em direção ao verso para passar pelos dois apoios.',
    tip: 'Ao chegar ao topo, traga essa ponta de volta para a frente. A borda do acrílico deve ficar assentada nos dois apoios do aro. Se prender, recue e realinhe.'
  },
  {
    title: 'Encaixe a barra',
    text: 'Deixe a face lisa da barra para a frente e as duas abas para trás. Alinhe as hastes com as laterais do aro e empurre as duas pontas por igual.',
    tip: 'Os dois dentes precisam aparecer nas aberturas laterais. Se um lado ficar mais baixo, retire a barra e confira o assentamento da chapa.'
  },
  {
    title: 'Confira as duas travas',
    text: 'Sobre uma superfície macia, puxe de leve cada ponta da barra. Erga a moldura perto da mesa e confira se o acrílico continua nos apoios e a carta está centralizada.',
    tip: 'O rasgo superior recebe a cabeça do parafuso. A resistência deste protótipo ainda está em teste. Se houver folga, alguma ponta soltar ou a chapa ficar sobre a barra, não pendure.'
  }
]
const parts = [
  ['aro','Aro em U','PETG preto','#242b31'],
  ['barra','Barra inferior','Dois encaixes laterais','#242b31'],
  ['fundo','Fundo com guias','PLA azul','#226ac2'],
  ['carta','Carta ilustrativa','63 × 88 mm','#d89c58'],
  ['acrilico','Acrílico','3 mm de espessura','#c6e3ed']
]
let model, step = 0
const poster = el('poster')
const spread = el('spread')
const modeButtons = document.querySelectorAll('.pair button')
function mode(value) {
  spread.value = String(value)
  modeButtons.forEach((b,i) => b.setAttribute('aria-pressed', i === 0 ? value === 0 : value > 0))
}
for (const [id,name,info,color] of parts) {
  const b = document.createElement('button')
  b.innerHTML = `<i style="background:${color}"></i><span>${name}<small>${info}</small></span><svg aria-hidden="true"><use href="#olho"/><path d="M3 3l18 18"/></svg>`
  b.setAttribute('aria-pressed','true')
  b.addEventListener('click', () => {
    const visible = b.getAttribute('aria-pressed') !== 'true'
    b.setAttribute('aria-pressed',visible)
    model.peca(id,visible)
  })
  el('pieces').append(b)
}
function fullModel() {
  model?.reset()
  for (const b of el('pieces').children) b.setAttribute('aria-pressed','true')
  mode(0)
}
for (const b of document.querySelectorAll('[data-view]')) {
  b.onclick = () => {
    model.vista(b.dataset.view)
    if (b.dataset.view==='inicio') mode(0)
    if (b.dataset.view==='explodida') mode(100)
  }
}
spread.oninput = () => { mode(+spread.value); model.separar(spread.value/100) }
el('menos').onclick = () => model.zoom(1/1.2)
el('mais').onclick = () => model.zoom(1.2)
el('reset').onclick = () => step ? model.etapa(step) : fullModel()
function go(index) {
  const hash = index===1?'#montagem':index>1&&index<=steps.length?'#passo-'+index:'#modelo'
  history.replaceState(null,'',hash)
  show(true)
}
steps.forEach(({title},i) => {
  const b = document.createElement('button')
  b.textContent = i+1
  b.setAttribute('aria-label', 'Passo '+(i+1)+' · '+title)
  b.onclick = () => go(i+1)
  el('progress').append(b)
})
el('next').onclick = () => go(step+1)
el('prev').onclick = () => go(step-1)
function show(focus=false) {
  const match = location.hash.match(/^#passo-([1-5])$/)
  step = location.hash==='#montagem'?1:match?Number(match[1]):0
  el('explorar').hidden = !!step
  el('aula').hidden = !step
  document.body.classList.toggle('guide',!!step)
  if (step) {
    const item=steps[step-1]
    el('step-title').textContent=item.title
    el('count').textContent='Passo '+step+' de '+steps.length
    el('description').textContent=item.text
    el('check').textContent=item.tip
    Array.from(el('progress').children).forEach((b,i)=>{
      b.classList.toggle('done',i+1<step)
      if (i+1===step) b.setAttribute('aria-current','step')
      else b.removeAttribute('aria-current')
    })
    el('prev').disabled=step===1
    el('next').querySelector('span').textContent=step===steps.length?'Ver moldura montada':'Próximo passo'
    document.querySelector('details').open=false
    if (focus) el('step-title').focus({preventScroll:true})
    model?.etapa(step)
  } else {
    fullModel()
    if (focus) document.querySelector('#explorar .cta').focus({preventScroll:true})
  }
  if (!model) {
    poster.src=step?'./passo-'+step+'.webp':'./montada.webp'
    poster.alt=step?steps[step-1].title:'Moldura montada com a carta no centro do fundo azul'
  }
  window.scrollTo(0,0)
}
function fallback() {
  model=null
  canvas.hidden=el('camera').hidden=el('explorer-tools').hidden=el('hint').hidden=true
  poster.hidden=el('static').hidden=el('fallback').hidden=false
  show()
}
window.addEventListener('hashchange',()=>show(true))
try {
  const {criarModelo} = await import('./modelo.js')
  canvas.hidden=false
  model=criarModelo(canvas,value=>{el('pct').value=value+'%'})
  poster.hidden=true
  el('camera').hidden=el('explorer-tools').hidden=false
  show()
} catch {
  fallback()
}
