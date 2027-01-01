/**
 * Splide AutoScroll options for the standalone logo carousel.
 *
 * Returns null when the visitor asks for reduced motion, so the carousel
 * renders as a static, draggable strip instead of moving on its own.
 *
 * @param {number}  speed                Pixels per frame.
 * @param {boolean} prefersReducedMotion Result of the prefers-reduced-motion query.
 * @return {Object|null} Options for Splide's AutoScroll extension, or null to skip it.
 */
export function autoscrollOptions( speed, prefersReducedMotion ) {
	if ( prefersReducedMotion ) {
		return null;
	}
	return {
		speed,
		pauseOnHover: true,
		pauseOnFocus: true,
		autoStart: true,
	};
}

/**
 * Whether the visitor prefers reduced motion.
 *
 * @return {boolean}
 */
export function prefersReducedMotion() {
	if ( typeof window === 'undefined' || typeof window.matchMedia !== 'function' ) {
		return false;
	}
	return window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
}
