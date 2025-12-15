/**
 * vanilla.js v0.1
 * A lightweight vanilla JavaScript helper library
 * Public Domain (use freely)
 * https://github.com/webguyio/vanilla.js
 */

( function() {
	'use strict';

	// Toggle Classes
	// Add/remove/toggle classes on elements
	// <button data-toggle-class="is-active" data-toggle-target="#menu">Toggle Menu</button>
	function initToggleClasses() {
		document.querySelectorAll( '[data-toggle-class]' ).forEach( function( trigger ) {
			const targetSelector = trigger.getAttribute( 'data-toggle-target' );
			const className = trigger.getAttribute( 'data-toggle-class' );
			const target = targetSelector ? document.querySelector( targetSelector ) : trigger;
			trigger.addEventListener( 'click', function( e ) {
				e.preventDefault();
				if( target ) {
					target.classList.toggle( className );
				}
			} );
		} );
	}

	// Dismissible Alerts
	// Close/remove alert elements
	// <div data-dismissible><p>Alert message</p><button data-dismiss>&times;</button></div>
	function initDismissible() {
		document.querySelectorAll( '[data-dismiss]' ).forEach( function( button ) {
			button.addEventListener( 'click', function() {
				const alert = button.closest( '[data-dismissible]' );
				if( alert ) {
					alert.remove();
				}
			} );
		} );
	}

	// Back to Top Button
	// Show/hide button based on scroll position, smooth scroll to top
	// <button data-back-to-top>Back to Top</button>
	function initBackToTop() {
		const buttons = document.querySelectorAll( '[data-back-to-top]' );
		if( !buttons.length ) return;
		const threshold = 300;
		function toggleButtons() {
			const show = window.pageYOffset > threshold;
			buttons.forEach( function( button ) {
				button.style.display = show ? '' : 'none';
			} );
		}
		window.addEventListener( 'scroll', toggleButtons );
		toggleButtons();
		buttons.forEach( function( button ) {
			button.addEventListener( 'click', function( e ) {
				e.preventDefault();
				window.scrollTo( { top: 0, behavior: 'smooth' } );
			} );
		} );
	}

	// Password Toggle
	// Show/hide password input text
	// <input type="password" id="pwd"><button data-password-toggle="#pwd">Show</button>
	function initPasswordToggle() {
		document.querySelectorAll( '[data-password-toggle]' ).forEach( function( button ) {
			button.addEventListener( 'click', function() {
				const targetSelector = button.getAttribute( 'data-password-toggle' );
				const input = document.querySelector( targetSelector );
				if( input ) {
					const isPassword = input.type === 'password';
					input.type = isPassword ? 'text' : 'password';
					button.setAttribute( 'aria-label', isPassword ? 'Hide password' : 'Show password' );
				}
			} );
		} );
	}

	// Copy to Clipboard
	// Copy text to clipboard from element or data attribute
	// <button data-copy="Text to copy">Copy</button> or <button data-copy-target="#code">Copy Code</button>
	function initCopyToClipboard() {
		document.querySelectorAll( '[data-copy], [data-copy-target]' ).forEach( function( button ) {
			button.addEventListener( 'click', function() {
				let text = button.getAttribute( 'data-copy' );
				const targetSelector = button.getAttribute( 'data-copy-target' );
				if( targetSelector ) {
					const target = document.querySelector( targetSelector );
					text = target ? target.textContent : text;
				}
				if( text && navigator.clipboard ) {
					navigator.clipboard.writeText( text ).then( function() {
						const originalText = button.textContent;
						button.textContent = 'Copied!';
						setTimeout( function() {
							button.textContent = originalText;
						}, 2000 );
					} );
				}
			} );
		} );
	}

	// External Link Handling
	// Open external links in new tab, add rel attributes
	// Auto-detects external links. Use data-internal to prevent: <a href="https://external.com" data-internal>Link</a>
	function initExternalLinks() {
		const links = document.querySelectorAll( 'a[href^="http"]' );
		const currentDomain = window.location.hostname;
		links.forEach( function( link ) {
			const linkDomain = new URL( link.href ).hostname;
			if( linkDomain !== currentDomain && !link.hasAttribute( 'data-internal' ) ) {
				link.setAttribute( 'target', '_blank' );
				link.setAttribute( 'rel', 'noopener noreferrer' );
			}
		} );
	}

	// Accessible Interaction Handler
	// Make elements with tabindex="0" keyboard accessible
	// <div tabindex="0" onclick="doSomething()">Clickable div</div>
	function initAccessibleInteraction() {
		document.querySelectorAll( '[tabindex="0"]' ).forEach( function( element ) {
			if( !element.hasAttribute( 'data-accessible-init' ) ) {
				element.setAttribute( 'data-accessible-init', 'true' );
				element.addEventListener( 'keydown', function( e ) {
					if( e.key === 'Enter' || e.key === ' ' ) {
						e.preventDefault();
						element.click();
					}
				} );
			}
		} );
	}

	// Smooth Scroll Enhancer
	// Add offset support and callbacks to smooth scrolling
	// <a href="#section">Scroll to section</a> or <a href="#top" data-scroll-offset="80">Scroll with offset</a>
	function initSmoothScroll() {
		const links = document.querySelectorAll( 'a[href^="#"]' );
		links.forEach( function( link ) {
			link.addEventListener( 'click', function( e ) {
				const href = link.getAttribute( 'href' );
				if( href === '#' || href === '#top' ) {
					e.preventDefault();
					window.scrollTo( { top: 0, behavior: 'smooth' } );
					return;
				}
				const target = document.querySelector( href );
				if( target ) {
					e.preventDefault();
					const offset = parseInt( link.getAttribute( 'data-scroll-offset' ) ) || 0;
					const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
					window.scrollTo( { top: targetPosition, behavior: 'smooth' } );
				}
			} );
		} );
	}

	// Responsive Videos
	// Wrap videos in aspect ratio containers
	// <iframe data-responsive-video="16:9" src="..."></iframe> or <video data-responsive-video="4:3">...</video>
	function initResponsiveVideos() {
		const videos = document.querySelectorAll( '[data-responsive-video]' );
		videos.forEach( function( video ) {
			if( video.parentElement.hasAttribute( 'data-video-wrapper' ) ) return;
			const ratio = video.getAttribute( 'data-responsive-video' ) || '16:9';
			const [width, height] = ratio.split( ':' );
			const paddingBottom = ( height / width * 100 ).toFixed( 2 );
			const wrapper = document.createElement( 'div' );
			wrapper.setAttribute( 'data-video-wrapper', '' );
			wrapper.style.position = 'relative';
			wrapper.style.paddingBottom = paddingBottom + '%';
			wrapper.style.height = '0';
			wrapper.style.overflow = 'hidden';
			video.parentNode.insertBefore( wrapper, video );
			wrapper.appendChild( video );
			video.style.position = 'absolute';
			video.style.top = '0';
			video.style.left = '0';
			video.style.width = '100%';
			video.style.height = '100%';
		} );
	}

	// Loading States
	// Disable buttons and show loading state during form submission
	// <form data-loading-form><button data-loading-button data-loading-text="Sending...">Submit</button></form>
	function initLoadingStates() {
		document.querySelectorAll( '[data-loading-form]' ).forEach( function( form ) {
			form.addEventListener( 'submit', function() {
				const buttons = form.querySelectorAll( '[data-loading-button]' );
				buttons.forEach( function( button ) {
					button.disabled = true;
					const originalText = button.textContent;
					button.setAttribute( 'data-original-text', originalText );
					const loadingText = button.getAttribute( 'data-loading-text' ) || 'Loading...';
					button.textContent = loadingText;
				} );
			} );
		} );
	}

	// Mobile Nav Toggle
	// Toggle mobile navigation menu
	// <button data-nav-toggle="main-nav">Menu</button><nav data-nav="main-nav">...</nav>
	function initMobileNav() {
		document.querySelectorAll( '[data-nav-toggle]' ).forEach( function( button ) {
			button.addEventListener( 'click', function() {
				const targetSelector = button.getAttribute( 'data-nav-toggle' );
				const nav = document.querySelector( '[data-nav="' + targetSelector + '"]' );
				if( nav ) {
					const isExpanded = button.getAttribute( 'aria-expanded' ) === 'true';
					button.setAttribute( 'aria-expanded', !isExpanded );
					nav.classList.toggle( 'is-active' );
				}
			} );
		} );
	}

	// Form Validation
	// Real-time client-side form validation
	// <form data-validate-form><input type="email" required><input type="password" data-validate-match="#pwd" required></form>
	function initFormValidation() {
		document.querySelectorAll( '[data-validate-form]' ).forEach( function( form ) {
			const inputs = form.querySelectorAll( 'input, textarea, select' );
			inputs.forEach( function( input ) {
				input.addEventListener( 'blur', function() {
					validateField( input );
				} );
				input.addEventListener( 'input', function() {
					if( input.classList.contains( 'is-invalid' ) ) {
						validateField( input );
					}
				} );
			} );
			form.addEventListener( 'submit', function( e ) {
				let isValid = true;
				inputs.forEach( function( input ) {
					if( !validateField( input ) ) {
						isValid = false;
					}
				} );
				if( !isValid ) {
					e.preventDefault();
					const firstInvalid = form.querySelector( '.is-invalid' );
					if( firstInvalid ) {
						firstInvalid.focus();
					}
				}
			} );
		} );
		function validateField( field ) {
			let isValid = field.checkValidity();
			const customValidation = field.getAttribute( 'data-validate-match' );
			if( customValidation ) {
				const matchField = document.querySelector( customValidation );
				if( matchField && field.value !== matchField.value ) {
					isValid = false;
					field.setCustomValidity( 'Fields do not match' );
				} else {
					field.setCustomValidity( '' );
				}
			}
			if( isValid ) {
				field.classList.remove( 'is-invalid' );
				field.classList.add( 'is-valid' );
			} else {
				field.classList.remove( 'is-valid' );
				field.classList.add( 'is-invalid' );
			}
			const errorId = field.id + '-error';
			let errorElement = document.getElementById( errorId );
			if( !isValid ) {
				if( !errorElement ) {
					errorElement = document.createElement( 'span' );
					errorElement.id = errorId;
					errorElement.className = 'error-message';
					errorElement.setAttribute( 'role', 'alert' );
					field.parentNode.insertBefore( errorElement, field.nextSibling );
				}
				errorElement.textContent = field.validationMessage;
			} else if( errorElement ) {
				errorElement.remove();
			}
			return isValid;
		}
	}

	// Accordion
	// Expandable/collapsible content sections
	// <div data-accordion data-accordion-close-others="true"><button data-accordion-trigger>Q</button><div data-accordion-content>A</div></div>
	function initAccordion() {
		document.querySelectorAll( '[data-accordion]' ).forEach( function( accordion ) {
			const closeOthers = accordion.getAttribute( 'data-accordion-close-others' ) === 'true';
			const triggers = accordion.querySelectorAll( '[data-accordion-trigger]' );
			triggers.forEach( function( trigger ) {
				trigger.addEventListener( 'click', function() {
					const content = trigger.nextElementSibling;
					if( !content || !content.hasAttribute( 'data-accordion-content' ) ) return;
					const isExpanded = trigger.getAttribute( 'aria-expanded' ) === 'true';
					if( closeOthers && !isExpanded ) {
						triggers.forEach( function( otherTrigger ) {
							if( otherTrigger !== trigger ) {
								otherTrigger.setAttribute( 'aria-expanded', 'false' );
								const otherContent = otherTrigger.nextElementSibling;
								if( otherContent ) {
									otherContent.style.display = 'none';
								}
							}
						} );
					}
					trigger.setAttribute( 'aria-expanded', !isExpanded );
					content.style.display = isExpanded ? 'none' : 'block';
				} );
				const isExpanded = trigger.getAttribute( 'aria-expanded' ) === 'true';
				trigger.setAttribute( 'aria-expanded', isExpanded ? 'true' : 'false' );
				const content = trigger.nextElementSibling;
				if( content && content.hasAttribute( 'data-accordion-content' ) ) {
					content.style.display = isExpanded ? 'block' : 'none';
				}
			} );
		} );
	}

	// Dropdown Menus
	// Keyboard and touch accessible dropdown navigation
	// <div data-dropdown><button data-dropdown-trigger>Menu</button><ul data-dropdown-menu><li>Item</li></ul></div>
	function initDropdown() {
		document.querySelectorAll( '[data-dropdown]' ).forEach( function( dropdown ) {
			const trigger = dropdown.querySelector( '[data-dropdown-trigger]' );
			const menu = dropdown.querySelector( '[data-dropdown-menu]' );
			if( !trigger || !menu ) return;
			trigger.addEventListener( 'click', function( e ) {
				e.preventDefault();
				const isExpanded = trigger.getAttribute( 'aria-expanded' ) === 'true';
				closeAllDropdowns();
				if( !isExpanded ) {
					trigger.setAttribute( 'aria-expanded', 'true' );
					menu.classList.add( 'is-active' );
				}
			} );
			trigger.addEventListener( 'keydown', function( e ) {
				if( e.key === 'Escape' ) {
					closeDropdown( trigger, menu );
					trigger.focus();
				}
			} );
			document.addEventListener( 'click', function( e ) {
				if( !dropdown.contains( e.target ) ) {
					closeDropdown( trigger, menu );
				}
			} );
		} );
		function closeDropdown( trigger, menu ) {
			trigger.setAttribute( 'aria-expanded', 'false' );
			menu.classList.remove( 'is-active' );
		}
		function closeAllDropdowns() {
			document.querySelectorAll( '[data-dropdown-trigger][aria-expanded="true"]' ).forEach( function( trigger ) {
				const dropdown = trigger.closest( '[data-dropdown]' );
				const menu = dropdown.querySelector( '[data-dropdown-menu]' );
				closeDropdown( trigger, menu );
			} );
		}
	}

	// Focus Trap
	// Keep keyboard focus within a container (used by modal)
	// Used internally by modal and lightbox functions
	function createFocusTrap( element ) {
		const focusableElements = element.querySelectorAll( 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])' );
		const firstFocusable = focusableElements[0];
		const lastFocusable = focusableElements[focusableElements.length - 1];
		function handleKeydown( e ) {
			if( e.key !== 'Tab' ) return;
			if( e.shiftKey ) {
				if( document.activeElement === firstFocusable ) {
					e.preventDefault();
					lastFocusable.focus();
				}
			} else {
				if( document.activeElement === lastFocusable ) {
					e.preventDefault();
					firstFocusable.focus();
				}
			}
		}
		element.addEventListener( 'keydown', handleKeydown );
		return function() {
			element.removeEventListener( 'keydown', handleKeydown );
		};
	}

	// Modal/Dialog
	// Accessible modal popups
	// <button data-modal-open="signup">Open</button><div data-modal="signup" data-modal-close-esc="true"><button data-modal-close>×</button>Content</div>
	function initModal() {
		let currentModal = null;
		let removeFocusTrap = null;
		let previouslyFocused = null;
		document.querySelectorAll( '[data-modal-open]' ).forEach( function( trigger ) {
			trigger.addEventListener( 'click', function( e ) {
				e.preventDefault();
				const modalId = trigger.getAttribute( 'data-modal-open' );
				openModal( modalId );
			} );
		} );
		function openModal( modalId ) {
			const modal = document.querySelector( '[data-modal="' + modalId + '"]' );
			if( !modal ) return;
			previouslyFocused = document.activeElement;
			currentModal = modal;
			modal.classList.add( 'is-active' );
			modal.setAttribute( 'aria-hidden', 'false' );
			document.body.style.overflow = 'hidden';
			removeFocusTrap = createFocusTrap( modal );
			const closeButton = modal.querySelector( '[data-modal-close]' );
			if( closeButton ) {
				closeButton.focus();
			}
			const closeOnEsc = modal.getAttribute( 'data-modal-close-esc' ) !== 'false';
			const closeOnOverlay = modal.getAttribute( 'data-modal-close-overlay' ) !== 'false';
			if( closeOnEsc ) {
				document.addEventListener( 'keydown', handleEscape );
			}
			if( closeOnOverlay ) {
				modal.addEventListener( 'click', handleOverlayClick );
			}
			modal.querySelectorAll( '[data-modal-close]' ).forEach( function( closeButton ) {
				closeButton.addEventListener( 'click', closeModal );
			} );
		}
		function closeModal() {
			if( !currentModal ) return;
			currentModal.classList.remove( 'is-active' );
			currentModal.setAttribute( 'aria-hidden', 'true' );
			document.body.style.overflow = '';
			if( removeFocusTrap ) {
				removeFocusTrap();
				removeFocusTrap = null;
			}
			document.removeEventListener( 'keydown', handleEscape );
			currentModal.removeEventListener( 'click', handleOverlayClick );
			if( previouslyFocused ) {
				previouslyFocused.focus();
			}
			currentModal = null;
		}
		function handleEscape( e ) {
			if( e.key === 'Escape' ) {
				closeModal();
			}
		}
		function handleOverlayClick( e ) {
			if( e.target === currentModal ) {
				closeModal();
			}
		}
	}

	// Image Lightbox
	// Click images to view in fullscreen overlay
	// <img src="thumb.jpg" data-lightbox="full.jpg" alt="Description"> or <img src="image.jpg" data-lightbox alt="Description">
	function initLightbox() {
		const images = document.querySelectorAll( '[data-lightbox]' );
		if( !images.length ) return;
		let lightbox = document.getElementById( 'vanilla-lightbox' );
		if( !lightbox ) {
			lightbox = document.createElement( 'div' );
			lightbox.id = 'vanilla-lightbox';
			lightbox.setAttribute( 'data-lightbox-container', '' );
			lightbox.setAttribute( 'aria-hidden', 'true' );
			lightbox.setAttribute( 'role', 'dialog' );
			lightbox.innerHTML = '<button data-lightbox-close aria-label="Close lightbox">&times;</button><img data-lightbox-image alt="" />';
			document.body.appendChild( lightbox );
			lightbox.style.cssText = 'display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999';
			const img = lightbox.querySelector( '[data-lightbox-image]' );
			img.style.cssText = 'max-width:90%;max-height:90%;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)';
			const closeBtn = lightbox.querySelector( '[data-lightbox-close]' );
			closeBtn.style.cssText = 'position:absolute;top:0;right:0;background:none;border:none;color:white;font-size:40px;cursor:pointer';
		}
		const lightboxImg = lightbox.querySelector( '[data-lightbox-image]' );
		const closeBtn = lightbox.querySelector( '[data-lightbox-close]' );
		let removeFocusTrap = null;
		let previouslyFocused = null;
		images.forEach( function( img ) {
			img.style.cursor = 'pointer';
			img.setAttribute( 'tabindex', '0' );
			img.setAttribute( 'role', 'button' );
			function openLightboxHandler() {
				previouslyFocused = document.activeElement;
				const src = img.getAttribute( 'data-lightbox' ) || img.src;
				const alt = img.alt || '';
				lightboxImg.src = src;
				lightboxImg.alt = alt;
				lightbox.style.display = 'block';
				lightbox.setAttribute( 'aria-hidden', 'false' );
				document.body.style.overflow = 'hidden';
				removeFocusTrap = createFocusTrap( lightbox );
				closeBtn.focus();
			}
			img.addEventListener( 'click', openLightboxHandler );
			img.addEventListener( 'keydown', function( e ) {
				if( e.key === 'Enter' || e.key === ' ' ) {
					e.preventDefault();
					openLightboxHandler();
				}
			} );
		} );
		function closeLightbox() {
			lightbox.style.display = 'none';
			lightbox.setAttribute( 'aria-hidden', 'true' );
			document.body.style.overflow = '';
			if( removeFocusTrap ) {
				removeFocusTrap();
				removeFocusTrap = null;
			}
			if( previouslyFocused ) {
				previouslyFocused.focus();
			}
		}
		closeBtn.addEventListener( 'click', closeLightbox );
		lightbox.addEventListener( 'click', function( e ) {
			if( e.target === lightbox ) {
				closeLightbox();
			}
		} );
		document.addEventListener( 'keydown', function( e ) {
			if( e.key === 'Escape' && lightbox.style.display === 'block' ) {
				closeLightbox();
			}
		} );
	}

	// Initialize all functions on DOM ready
	if( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}

	function init() {
		initToggleClasses();
		initDismissible();
		initBackToTop();
		initPasswordToggle();
		initCopyToClipboard();
		initExternalLinks();
		initAccessibleInteraction();
		initSmoothScroll();
		initResponsiveVideos();
		initLoadingStates();
		initMobileNav();
		initFormValidation();
		initAccordion();
		initDropdown();
		initModal();
		initLightbox();
	}

} )();