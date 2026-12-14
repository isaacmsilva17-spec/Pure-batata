import './style.css'
import { supabase } from './supabaseClient.js'

const form = document.querySelector('form')
const button = form.querySelector('button')
const output = form.querySelector('output')
const status = document.querySelector('[role=status]')
const lista = document.querySelector('#lista')

async function listar() {
  const { data, error } = await supabase.from('sugestoes')
    .select('titulo,descricao,criada_em').order('criada_em', { ascending: false }).limit(50)
  if (error) {
    status.textContent = 'Não foi possível atualizar o mural. Recarregue a página.'
    return
  }
  status.textContent = data.length ? '' : 'Publique a primeira sugestão!'
  lista.replaceChildren()
  for (const item of data) {
    const card = document.createElement('article')
    const titulo = document.createElement('h3')
    const texto = document.createElement('p')
    const data = document.createElement('small')
    titulo.textContent = item.titulo
    texto.textContent = item.descricao
    data.textContent = new Date(item.criada_em).toLocaleString('pt-BR')
    card.append(data, titulo, texto)
    lista.append(card)
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (!supabase || button.disabled) return
  const titulo = form.elements.titulo.value.trim()
  const descricao = form.elements.descricao.value.trim()
  if (!titulo || !descricao) {
    output.value = 'Preencha os dois campos.'
    return
  }
  button.disabled = true
  output.value = 'Publicando…'
  try {
    const { error } = await supabase.from('sugestoes').insert({ titulo, descricao })
    if (error) {
      output.value = 'Falha ao publicar. Tente novamente.'
      return
    }
    form.reset()
    output.value = 'Sugestão publicada!'
    await listar()
  } finally {
    button.disabled = false
  }
})

if (supabase) {
  button.disabled = false
  listar()
} else {
  status.textContent = 'Aguardando a configuração do Supabase.'
}