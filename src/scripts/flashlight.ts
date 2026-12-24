// Linterna (.flashlight en global.css): a oscuras salvo un círculo de luz en
// --x, --y. CSS no sabe dónde está el dedo: se lo pasa este script. Basta con
// importarlo en la página que tenga una .flashlight (la cueva de ¿Dónde
// viven? y Escondite en la cueva); como módulo, se ejecuta una sola vez
const followFinger = (flashlight: HTMLElement) => {
  const moveLight = ({ clientX, clientY }: PointerEvent) => {
    const { left, top } = flashlight.getBoundingClientRect()
    flashlight.style.setProperty('--x', `${clientX - left}px`)
    flashlight.style.setProperty('--y', `${clientY - top}px`)
  }

  // Con el dedo quieto encima de un Pokémon la luz sigue al dedo: el menú
  // de Chrome y arrastrar la imagen ya los quita MainLayout en toda la app
  flashlight.addEventListener('pointerdown', moveLight)
  flashlight.addEventListener('pointermove', moveLight)

  // Si se levanta el dedo en marcha, Chrome sigue con el impulso, aunque
  // touch-none no deje moverse a la página, y el toque siguiente solo lo para:
  // no da click. Sin el gesto no hay impulso
  flashlight.addEventListener('touchmove', (event) => event.preventDefault(), {
    passive: false
  })
}

// La luz, fuera: todo a oscuras hasta que el dedo la vuelva a mover. A un
// alto entero por encima (-100 %), más lejos que el borde de la luz
// (--spacing(24) en global.css) en cualquier linterna de más de 96 px
export const switchOffLight = (flashlight: HTMLElement) => {
  flashlight.style.setProperty('--x', '50%')
  flashlight.style.setProperty('--y', '-100%')
}

document.addEventListener('astro:page-load', () => {
  const flashlight = document.querySelector<HTMLElement>('.flashlight')

  if (flashlight) followFinger(flashlight)
})
