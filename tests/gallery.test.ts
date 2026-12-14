import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectGalleryLayout } from '../src/lib/layout.ts';
import { carouselPositions } from '../src/lib/carousel.ts';
import { projects, galleryConfig } from '../src/data/projects.ts';

test('orbit requires enough space, distinct item counts within bounds and motion-path support', () => {
  for (const count of [0,1,2,4,5,13,20]) assert.equal(projectGalleryLayout(count, 1440, true), 'carousel');
  for (const count of [6,8,10,12]) {
    assert.equal(projectGalleryLayout(count, 1120, true), 'orbit');
    assert.equal(projectGalleryLayout(count, 1119, true), 'carousel');
    assert.equal(projectGalleryLayout(count, 1440, false), 'carousel');
  }
});

test('carousel wrapping keeps exactly one current project and never duplicates slots', () => {
  assert.deepEqual(carouselPositions(0,0), []);
  for (let count = 1; count <= 20; count++) {
    for (let current = -count*2; current <= count*2; current++) {
      const slots = carouselPositions(count,current);
      assert.equal(slots.length, count);
      assert.equal(slots.filter(slot => slot === 'current').length,1);
      assert.ok(slots.filter(slot => slot === 'previous').length <= 1);
      assert.ok(slots.filter(slot => slot === 'next').length <= 1);
      assert.equal(slots[((current % count)+count)%count], 'current');
    }
  }
});

test('fictional content has unique routes, complete translations and local image files', () => {
  const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length);
  for (const project of projects) {
    assert.match(project.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(galleryConfig.categories[project.category]);
    assert.ok(galleryConfig.statuses[project.status]);
    for (const language of ['pt','en'] as const) {
      assert.ok(project.description[language].trim());
      assert.ok(project.imageNote[language].trim());
      for (const text of [...project.tags,...project.details]) assert.ok(text[language].trim());
    }
    for (const image of [project.cover,...project.gallery]) {
      assert.ok(image.src.startsWith('/images/projects/'));
      assert.ok(image.width > 0 && image.height > 0);
      assert.ok(image.alt.pt.trim() && image.alt.en.trim());
      assert.ok(existsSync(resolve(root,'public',image.src.slice(1))), image.src);
    }
  }
});
