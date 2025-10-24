// Configuration dynamique du format publicitaire
class AdConfig {
  constructor() {
    this.customData = null
    this.urlParams = new URLSearchParams(window.location.search)
    this.init()
  }

  async init() {
    try {
      // Charger les données custom.json
      const response = await fetch('./custom.json')
      this.customData = await response.json()
    } catch (error) {
      // Même en cas d'erreur (ex: ouverture en file://), appliquer la config par défaut
    }
    
    // Attendre que le DOM soit chargé
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.applyConfiguration()
      })
    } else {
      this.applyConfiguration()
    }
  }

  applyConfiguration() {
    // Appliquer la configuration
    this.applyBackgroundConfig()
    this.applyStoreNameConfig()
  }

  // Gestion du background dynamique
  applyBackgroundConfig() {
    const customBg = this.getParam('custom_bg')
    // Accept both #background id and .background class (plus a data attribute) — fallback to body
    const backgroundElement = document.querySelector('#background, .background, [data-background]') || document.body
    
    if (!backgroundElement) return

    // Valeurs par défaut (au cas où custom.json ne charge pas - ex: file://)
    const defaultBgImage = 'assets/offer/bg.jpg'
    const defaultBgHexa = '#5FB4E9'
    
    // Récupérer les valeurs depuis customData ou utiliser les défauts
    const bgImage = this.customData?.backgroundOptions?.backgroundImage || defaultBgImage
    const bgHexa = this.customData?.backgroundOptions?.backgroundHexa || defaultBgHexa

    if (customBg === 'image') {
      // Utiliser l'image de background
      backgroundElement.style.backgroundImage = `url(${bgImage})`
      backgroundElement.style.backgroundColor = 'transparent'
    } else if (customBg === 'hexa') {
      // Utiliser la couleur hexadécimale
      backgroundElement.style.backgroundImage = 'none'
      backgroundElement.style.backgroundColor = bgHexa
    } else {
      // Configuration par défaut - toujours afficher l'image de fond
      backgroundElement.style.backgroundImage = `url(${bgImage})`
      backgroundElement.style.backgroundColor = 'transparent'
    }
  }

  // Gestion du nom de ville dynamique
  applyStoreNameConfig() {
    const rawStoreName = this.getParam('store_name')
    const storeName = rawStoreName ? rawStoreName.replace(/\+/g, ' ').trim() : ''
    const storeNameElement = document.querySelector('.store-name')
    
    if (storeNameElement) {
      if (storeName) {
        storeNameElement.textContent = storeName
      } else {
        storeNameElement.textContent = 'Votre ville'
      }
    }
  }

  // Lecture robuste d'un paramètre depuis search ou hash (format #?a=b)
  getParam(param) {
    const fromSearch = this.urlParams.get(param)
    if (fromSearch !== null && fromSearch !== undefined) return fromSearch
    if (window.location.hash && window.location.hash.includes('?')) {
      const query = window.location.hash.split('?')[1]
      const hashParams = new URLSearchParams(query)
      const fromHash = hashParams.get(param)
      if (fromHash !== null && fromHash !== undefined) return fromHash
    }
    return null
  }
}

// Initialiser la configuration
const adConfig = new AdConfig()