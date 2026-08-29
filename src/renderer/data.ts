import type { CarouselProject, ReferencePost, Slide } from './types'

export const mockSlides: Slide[] = [
  { id: 'slide-1', order: 1, role: 'cover', eyebrow: 'GUIA PRÁTICO', title: 'Como transformar uma ideia em uma história que prende', body: 'Um roteiro claro muda tudo.', background: 'linear-gradient(145deg, #5f43d6 0%, #241b58 100%)', accent: '#d4c7ff' },
  { id: 'slide-2', order: 2, role: 'content', eyebrow: '01 — COMEÇO', title: 'Comece pelo conflito', body: 'Antes de pensar na estética, descubra qual pergunta o seu conteúdo precisa responder.', background: 'linear-gradient(145deg, #24213b 0%, #171722 100%)', accent: '#b4a2ff' },
  { id: 'slide-3', order: 3, role: 'content', eyebrow: '02 — RITMO', title: 'Uma ideia por slide', body: 'Leitura rápida, contraste e espaço vazio fazem a mensagem respirar na tela do celular.', background: 'linear-gradient(145deg, #173946 0%, #102126 100%)', accent: '#6fe0da' },
  { id: 'slide-4', order: 4, role: 'content', eyebrow: '03 — ENTREGA', title: 'Entregue uma pequena vitória', body: 'Seu público precisa sair com algo que consiga aplicar ainda hoje.', background: 'linear-gradient(145deg, #4c2f35 0%, #24181d 100%)', accent: '#f2ad9a' },
  { id: 'slide-5', order: 5, role: 'cta', eyebrow: 'SALVE PARA DEPOIS', title: 'Conteúdo bom vira hábito', body: 'Salve este carrossel e use a estrutura no seu próximo post.', background: 'linear-gradient(145deg, #d5b969 0%, #80672f 100%)', accent: '#fff1b8' }
]

export const mockProjects: CarouselProject[] = [
  { id: 'project-1', name: 'Como criar conteúdo memorável', topic: 'Storytelling para criadores', updatedAt: 'Hoje, 14:32', slideCount: 5, slides: mockSlides },
  { id: 'project-2', name: '5 sinais de uma boa referência', topic: 'Direção visual', updatedAt: 'Ontem, 09:18', slideCount: 7, slides: mockSlides }
]

export const mockReferences: ReferencePost[] = [
  { id: 'ref-1', username: '@studio.norte', caption: 'O detalhe que muda a percepção de uma marca.', type: 'CAROUSEL_ALBUM', likes: '12,4 mil', gradient: 'linear-gradient(145deg, #d7b48a, #58402f)' },
  { id: 'ref-2', username: '@arquivo.visual', caption: 'Menos ruído. Mais intenção.', type: 'IMAGE', likes: '8,9 mil', gradient: 'linear-gradient(145deg, #92b4b4, #263b42)' },
  { id: 'ref-3', username: '@ideiasemcamadas', caption: 'Toda narrativa começa com uma boa pergunta.', type: 'CAROUSEL_ALBUM', likes: '21,1 mil', gradient: 'linear-gradient(145deg, #aa90e6, #352a54)' },
  { id: 'ref-4', username: '@oficinadocontexto', caption: 'Referência não é cópia. É ponto de partida.', type: 'VIDEO', likes: '6,2 mil', gradient: 'linear-gradient(145deg, #e19a7d, #5a3029)' }
]

export const templates = [
  { name: 'Editorial', description: 'Elegante e arejado', color: '#d8c6a4', className: 'template-editorial' },
  { name: 'Cinemático', description: 'Impacto em tela cheia', color: '#8d77f4', className: 'template-cinematic' },
  { name: 'Minimalista', description: 'Clareza e espaço', color: '#9ce5d7', className: 'template-minimal' },
  { name: 'Jornalístico', description: 'Hierarquia e contexto', color: '#ec8a71', className: 'template-journalistic' },
  { name: 'Histórico', description: 'Documentário e legado', color: '#d6b968', className: 'template-historic' }
]
