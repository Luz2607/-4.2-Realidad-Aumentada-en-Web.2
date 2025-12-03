// ===== BARRA DE PROGRESO =====
const onProgress = (event) => {
  const progressBar = event.target.querySelector('.progress-bar');
  const updatingBar = event.target.querySelector('.update-bar');

  updatingBar.style.width = `${event.detail.totalProgress * 100}%`;

  if (event.detail.totalProgress === 1) {
    progressBar.classList.add('hide');
    event.target.removeEventListener('progress', onProgress);
  } else {
    progressBar.classList.remove('hide');
  }
};

const modelViewer = document.querySelector('model-viewer');
modelViewer.addEventListener('progress', onProgress);

// ===== REACCIÓN AL TOCAR: CAMBIAR ANIMACIÓN =====
// Ciclar por todas las animaciones que tenga el modelo
let currentAnimIndex = 0;

// Cuando el modelo ya cargó, podemos ver qué animaciones tiene
modelViewer.addEventListener('load', () => {
  console.log('Animaciones disponibles:', modelViewer.availableAnimations);
  // Opcional: si quieres que empiece siempre en la primera animación:
  // if (modelViewer.availableAnimations.length > 0) {
  //   modelViewer.animationName = modelViewer.availableAnimations[0];
  // }
});

modelViewer.addEventListener('click', () => {
  const anims = modelViewer.availableAnimations || [];

  // Si no hay animaciones, no hacemos nada
  if (anims.length === 0) return;

  // Siguiente animación
  currentAnimIndex = (currentAnimIndex + 1) % anims.length;
  const nextAnim = anims[currentAnimIndex];

  modelViewer.animationName = nextAnim;
  modelViewer.play();
});
