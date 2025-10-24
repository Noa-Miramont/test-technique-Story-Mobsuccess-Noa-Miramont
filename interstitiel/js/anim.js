// Animations GSAP pour le format publicitaire interstitiel
class AdAnimation {
  constructor() {
    this.timeline = null
    this.init()
  }

  init() {
    // Attendre que le DOM soit chargé et que la configuration soit prête
    document.addEventListener('DOMContentLoaded', () => {
      // Petit délai pour s'assurer que la configuration est appliquée
      setTimeout(() => {
        this.setupAnimation()
      }, 100)
    })
  }

  setupAnimation() {
    // timeline principale
    this.timeline = gsap.timeline({
      paused: true
    })

    // Animation des personnages
    this.timeline
      .fromTo('.character-1', 
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'Sine.out(1.7)' },
        0.2
      )
      .fromTo('.character-2', 
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
        0.4
      )
      .fromTo('.character-3', 
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
        0.6
      )

    // Animation des textes
    this.timeline
      .fromTo('.text-1', 
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'Power2.out(1, 0.3)' },
        0.8
      )
      .fromTo('.text-2', 
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1,  duration: 0.8, ease: 'Back.out(1, 0.3)' },
        1.0
      )
      .fromTo('.text-3', 
        { opacity: 0, scale: 0.5, rotation: -3 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'Back.out(1, 0.3)' },
        1.2
      )
      .fromTo('.text-4', 
        { opacity: 0, scale: 0.5, rotation: 3 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'Back.out(1, 0.3)' },
        1.4
      )
      .fromTo('.text-5', 
        { opacity: 0, scale: 0.5, rotation: -2 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'Back.out(1, 0.3)' },
        1.6
      )

    // Animation du CTA
    this.timeline
      .fromTo('.cta-button', 
        { opacity: 0, y: 30, scale: 0.8 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 1, 
          ease: 'Sine.out',
          onComplete: () => {
            this.addCTAInteraction()
          }
        },
        2.0
      )

    // Animation mention légale
    this.timeline
      .fromTo('.legal-mention', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        2.2
      )

    // Animation dégradé bottom
    this.timeline
      .fromTo('.gradient-bottom', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        2.4
      )

    // Démarrer l'animation
    this.startAnimation()
    
    // Démarrer la boucle text3/text4-5
    this.startTextLoop()
  }

  startAnimation() {
    if (this.timeline) {
      this.timeline.play()
    }
  }

  // Ajouter des interactions au CTA
  addCTAInteraction() {
    const ctaButton = document.querySelector('.cta-button')
    
    if (ctaButton) {
      // Effet hover
      ctaButton.addEventListener('mouseenter', () => {
        gsap.to(ctaButton, { scale: 1.05, duration: 0.3, ease: 'power2.out' })
      })

      ctaButton.addEventListener('mouseleave', () => {
        gsap.to(ctaButton, { scale: 1, duration: 0.3, ease: 'power2.out' })
      })

      // Effet click
      ctaButton.addEventListener('click', () => {
        gsap.to(ctaButton, { scale: 0.95, duration: 0.1, ease: 'power2.out' })
        gsap.to(ctaButton, { scale: 1, duration: 0.1, ease: 'power2.out', delay: 0.1 })
      })
    }
  }

  // Boucle d'apparition/disparition entre text3 et text4-5-container
  startTextLoop() {
    // Délai avant de commencer la boucle (après l'animation initiale)
    setTimeout(() => {
      this.textLoop()
    }, 3000) // 3 secondes après le début de l'animation
  }

  textLoop() {
    const text3 = document.querySelector('.text-3')
    const text4_5_container = document.querySelector('.text4-5-container')
    
    if (!text3 || !text4_5_container) return

    // État initial : text3 visible, text4-5 invisible
    gsap.set(text3, { opacity: 1 })
    gsap.set(text4_5_container, { opacity: 0 })

    // Créer la timeline de boucle
    const loopTimeline = gsap.timeline({ repeat: -1 })
    
    loopTimeline
      // Phase 1 : text3 reste visible (2 secondes)
      .to({}, { duration: 2 }) // Attendre 2 secondes avec text3 visible
      
      // Phase 2 : transition vers text4-5 (1 seconde)
      .to(text3, { opacity: 0, duration: 0.5, ease: 'power2.in' })
      .to(text4_5_container, { opacity: 1, duration: 0.5, ease: 'power2.out' })
      .to({}, { duration: 2 }) // Attendre 2 secondes avec text4-5 visible
      
      // Phase 3 : retour vers text3 (1 seconde)
      .to(text4_5_container, { opacity: 0, duration: 0.5, ease: 'power2.in' })
      .to(text3, { opacity: 1, duration: 0.5, ease: 'power2.out' })
      .to({}, { duration: 1 }) // Attendre 1 seconde avant de recommencer
  }
}

// Initialiser l'animation
const adAnimation = new AdAnimation()