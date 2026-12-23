import {
  BufferAttribute,
  CylinderGeometry,
  EdgesGeometry,
  Quaternion,
  SphereGeometry,
  Vector3,
  type BufferGeometry,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Adds `aEdge`, barycentric coordinates that let a shader draw polygon edges. */
export function withBarycentric(geometry: BufferGeometry): BufferGeometry {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  if (flat !== geometry) geometry.dispose();
  const count = flat.getAttribute('position').count;
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) data[i * 3 + (i % 3)] = 1;
  flat.setAttribute('aEdge', new BufferAttribute(data, 3));
  flat.computeVertexNormals();
  return flat;
}

/** Builds a solid wireframe: a rod along every edge and a joint at every corner. */
export function createCageGeometry(solid: BufferGeometry, thickness: number): BufferGeometry {
  const edges = new EdgesGeometry(solid);
  const points = edges.getAttribute('position');
  const up = new Vector3(0, 1, 0);
  const from = new Vector3();
  const to = new Vector3();
  const axis = new Vector3();
  const turn = new Quaternion();
  const parts: BufferGeometry[] = [];
  const corners = new Map<string, Vector3>();

  for (let i = 0; i < points.count; i += 2) {
    from.fromBufferAttribute(points, i);
    to.fromBufferAttribute(points, i + 1);
    for (const corner of [from, to]) {
      corners.set(
        corner
          .toArray()
          .map((n) => n.toFixed(3))
          .join(),
        corner.clone(),
      );
    }
    axis.subVectors(to, from);
    const rod = new CylinderGeometry(thickness, thickness, axis.length(), 6, 1, true);
    rod.applyQuaternion(turn.setFromUnitVectors(up, axis.normalize()));
    rod.translate((from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2);
    parts.push(rod);
  }
  for (const { x, y, z } of corners.values()) {
    parts.push(new SphereGeometry(thickness * 2.6, 10, 8).translate(x, y, z));
  }

  const merged = mergeGeometries(parts);
  parts.forEach((part) => part.dispose());
  edges.dispose();
  solid.dispose();
  return merged;
}
