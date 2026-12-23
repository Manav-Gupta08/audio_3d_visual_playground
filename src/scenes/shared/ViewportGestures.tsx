import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { Raycaster, Vector2 } from 'three';
import { useExperienceStore } from '@/store/experienceStore';
import { clamp } from '@/utils/math';
import { FOCUS, ORBIT_LIMITS, ZOOM_RANGE, interaction, resetView } from './interaction';

const SPIN_PER_PIXEL = 0.009;
const ORBIT_PER_PIXEL = 0.0035;
const ZOOM_PER_PIXEL = 0.0009;
/** A press that travels less than this, and ends quickly, is a click. */
const CLICK_DISTANCE = 6;
const CLICK_MS = 350;

/**
 * Drag the focus object to turn it, drag anywhere else to orbit, scroll or
 * pinch for distance, and click to send a pulse through the scene.
 */
export function ViewportGestures() {
  const canvas = useThree((state) => state.gl.domElement);
  const camera = useThree((state) => state.camera);
  const environment = useExperienceStore((state) => state.environment);
  const interactive = useExperienceStore((state) => state.phase === 'experience');

  useEffect(resetView, [environment]);

  useEffect(() => {
    if (!interactive) return;

    const raycaster = new Raycaster();
    const ndc = new Vector2();
    const focus = FOCUS[environment];
    const limits = ORBIT_LIMITS[environment];
    const pointers = new Map<number, { x: number; y: number }>();
    let turningObject = false;
    let travelled = 0;
    let pressedAt = 0;

    const isOverFocus = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      ndc.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        1 - ((event.clientY - bounds.top) / bounds.height) * 2,
      );
      raycaster.setFromCamera(ndc, camera);
      return raycaster.ray.distanceToPoint(focus.center) < focus.radius;
    };

    const setZoom = (zoom: number) => {
      interaction.zoom = clamp(zoom, ZOOM_RANGE.min, ZOOM_RANGE.max);
    };

    const pinchSpread = () => {
      const [a, b] = [...pointers.values()];
      return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    };

    const handleDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 1) {
        turningObject = isOverFocus(event);
        travelled = 0;
        pressedAt = event.timeStamp;
      } else {
        // A second finger means a pinch, which must never end as a click.
        travelled = Infinity;
      }
    };

    const handleMove = (event: PointerEvent) => {
      const pointer = pointers.get(event.pointerId);
      if (!pointer) {
        canvas.style.cursor = isOverFocus(event) ? 'grab' : '';
        return;
      }
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      const spreadBefore = pinchSpread();
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (pointers.size > 1) {
        const spread = pinchSpread();
        if (spread > 0) setZoom((interaction.zoom * spreadBefore) / spread);
        return;
      }

      travelled += Math.hypot(dx, dy);
      canvas.style.cursor = 'grabbing';
      if (turningObject) {
        interaction.spin.yaw += dx * SPIN_PER_PIXEL;
        interaction.spin.pitch = clamp(interaction.spin.pitch + dy * SPIN_PER_PIXEL, -1.2, 1.2);
      } else {
        const { orbit } = interaction;
        orbit.yaw = clamp(orbit.yaw - dx * ORBIT_PER_PIXEL, -limits.yaw, limits.yaw);
        orbit.pitch = clamp(orbit.pitch - dy * ORBIT_PER_PIXEL, -limits.pitch, limits.pitch);
      }
    };

    const handleUp = (event: PointerEvent) => {
      if (!pointers.delete(event.pointerId)) return;
      const isClick = travelled < CLICK_DISTANCE && event.timeStamp - pressedAt < CLICK_MS;
      if (event.type === 'pointerup' && isClick) interaction.pulse = 1;
      canvas.style.cursor = isOverFocus(event) ? 'grab' : '';
    };

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const pixels =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 16 : event.deltaY;
      setZoom(interaction.zoom * Math.exp(clamp(pixels, -120, 120) * ZOOM_PER_PIXEL));
    };

    canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', handleDown);
    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerup', handleUp);
    canvas.addEventListener('pointercancel', handleUp);
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      canvas.style.cursor = '';
      canvas.removeEventListener('pointerdown', handleDown);
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerup', handleUp);
      canvas.removeEventListener('pointercancel', handleUp);
      canvas.removeEventListener('wheel', handleWheel);
    };
  }, [canvas, camera, environment, interactive]);

  return null;
}
