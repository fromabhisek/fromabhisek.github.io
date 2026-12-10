/* Motion toolkit shared by every module.
   main.js imports this once and hands the result to each module as `ctx`, so page
   modules need no imports of their own (and stay cache-busted with main.js). */
import { animate, stagger, inView } from '../vendor/motion.js';

export const EASE = [0.2, 0.7, 0.2, 1];

/** querySelectorAll as a real array */
export const $ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/** The --d stagger step a page sets inline on .reveal elements (style="--d:2") */
export const delayOf = (el) => Number(el.style.getPropertyValue('--d')) || 0;

/**
 * animate(), then write the end state into inline style and release the animation,
 * so nothing snaps back and later style changes are not overridden. `target` is an element or an array of them.
 */
export function enter(target, keyframes, options) {
  const els = Array.isArray(target) ? target : [target];
  if (!els.length) return null;
  const animation = animate(els, keyframes, options);
  animation.finished.then(() => {
    els.forEach((el) => {
      for (const [prop, value] of Object.entries(keyframes)) {
        el.style[prop] = Array.isArray(value) ? value[value.length - 1] : value;
      }
    });
    animation.cancel(); /* release the finished animation so later inline changes (hover etc.) apply */
  });
  return animation;
}

/** Run `callback` the first time each element scrolls into view */
export function once(targets, callback, options) {
  const seen = new WeakSet();
  return inView(
    targets,
    (el) => {
      if (seen.has(el)) return;
      seen.add(el);
      callback(el);
    },
    options,
  );
}

/** Replace an element's text with one <span class="w"> per word; returns the spans */
export function splitWords(el) {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.innerHTML = text
    .split(/\s+/)
    .map((word) => `<span class="w" aria-hidden="true">${word}</span>`)
    .join(' ');
  return $('.w', el);
}

export const ctx = { animate, stagger, inView, EASE, $, delayOf, enter, once, splitWords };
