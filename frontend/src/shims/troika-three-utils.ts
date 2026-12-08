// Shim para troika-three-utils: three >= r171 eliminó los aliases *BufferGeometry
// (ej. CylinderBufferGeometry) que este paquete aún intenta importar.
// Solo se exportan los aliases mínimos necesarios para que el build no falle.
export { CylinderGeometry as CylinderBufferGeometry } from 'three';
export { SphereGeometry as SphereBufferGeometry } from 'three';
export { BoxGeometry as BoxBufferGeometry } from 'three';
export { ConeGeometry as ConeBufferGeometry } from 'three';
export { TorusGeometry as TorusBufferGeometry } from 'three';
export { PlaneGeometry as PlaneBufferGeometry } from 'three';
