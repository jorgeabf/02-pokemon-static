import { untilAwake } from 'scripts/rest-timer'

// Espera a que el juego (element) pueda seguir; se llama después de esperar
// otra cosa. Si ya se ha salido de su página, no acaba nunca: el juego
// gritaría, hablaría y apuntaría en el álbum desde la página siguiente. Con
// Snorlax dormido encima, acaba cuando lo despiertan
export const untilPlayable = async (element: Element) => {
  if (!element.isConnected) await new Promise(() => {})
  await untilAwake()
}

// Espera a que acaben las animaciones y transiciones de element y sus hijos,
// y a que el juego pueda seguir (untilPlayable): si se ha salido de su página,
// no vuelve. Las animaciones acaban también si se cancelan (al pasar a otro
// Pokémon), y sin ellas (movimiento reducido) no hay nada que esperar. Las
// infinitas (los saltitos de ¡Atrápalo!) no acaban nunca: no se esperan
export const animationsEnd = async (element: Element) => {
  await Promise.allSettled(
    element
      .getAnimations({ subtree: true })
      .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity)
      .map(({ finished }) => finished)
  )
  await untilPlayable(element)
}
