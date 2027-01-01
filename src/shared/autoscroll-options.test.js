/**
 * @jest-environment jsdom
 */

import { autoscrollOptions, prefersReducedMotion } from './autoscroll-options';

describe( 'autoscrollOptions', () => {
	it( 'pauses on hover and focus', () => {
		expect( autoscrollOptions( 0.9, false ) ).toEqual( {
			speed: 0.9,
			pauseOnHover: true,
			pauseOnFocus: true,
			autoStart: true,
		} );
	} );

	it( 'is skipped under prefers-reduced-motion', () => {
		expect( autoscrollOptions( 0.9, true ) ).toBeNull();
	} );
} );

describe( 'prefersReducedMotion', () => {
	it( 'reads the media query', () => {
		window.matchMedia = jest.fn( () => ( { matches: true } ) );
		expect( prefersReducedMotion() ).toBe( true );
		expect( window.matchMedia ).toHaveBeenCalledWith(
			'(prefers-reduced-motion: reduce)'
		);
	} );

	it( 'is false when matchMedia is missing', () => {
		delete window.matchMedia;
		expect( prefersReducedMotion() ).toBe( false );
	} );
} );
