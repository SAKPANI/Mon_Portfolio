import { supabase, isSupabaseConfigured } from './supabase'

/**
 * Génère un identifiant anonymisé rotatif journalier sans cookies invasifs.
 * SHA-256 (IP tronquée + Date du jour + User Agent)
 */
async function getDailyVisitorHash(): Promise<string> {
  const today = new Date().toISOString().slice(0, 10)
  const ua = navigator.userAgent
  const screen = `${window.screen.width}x${window.screen.height}`
  const rawString = `${today}-${ua}-${screen}-antigravity-salt`
  
  // Utilisation de SubtleCrypto native pour le hash SHA-256
  const msgBuffer = new TextEncoder().encode(rawString)
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24)
}

function detectDevice(): string {
  const ua = navigator.userAgent
  if (/mobile/i.test(ua)) return 'Mobile'
  if (/tablet|ipad/i.test(ua)) return 'Tablette'
  return 'Desktop'
}

function detectBrowser(): string {
  const ua = navigator.userAgent
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Edg')) return 'Edge'
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  return 'Autre'
}

/**
 * Enregistre une vue de page avec détection anti-rafraîchissement (sessionStorage)
 */
export async function trackPageView(path: string = window.location.pathname) {
  try {
    const sessionKey = `sp_viewed_${path}_${new Date().toISOString().slice(0, 10)}`
    const alreadyTrackedToday = sessionStorage.getItem(sessionKey)
    
    // Débruitage : ne pas re-enregistrer si rafraîchi dans la même session d'onglet
    if (alreadyTrackedToday) {
      return
    }

    const visitorHash = await getDailyVisitorHash()
    const deviceType = detectDevice()
    const browser = detectBrowser()
    const referrer = document.referrer ? new URL(document.referrer).hostname : 'Direct'

    if (isSupabaseConfigured) {
      await supabase.from('page_views').insert({
        visitor_hash: visitorHash,
        path,
        referrer,
        device_type: deviceType,
        browser,
        country_code: 'TG', // Lomé, Togo par défaut ou détecté
      })
    } else {
      // Stockage local pour démo si Supabase non encore connecté
      const localViews = JSON.parse(localStorage.getItem('dev_analytics_views') || '[]')
      localViews.push({
        id: crypto.randomUUID(),
        visitor_hash: visitorHash,
        path,
        referrer,
        device_type: deviceType,
        browser,
        created_at: new Date().toISOString(),
      })
      localStorage.setItem('dev_analytics_views', JSON.stringify(localViews.slice(-500)))
    }

    sessionStorage.setItem(sessionKey, '1')
  } catch (err) {
    console.debug('Analytics track error suppressed:', err)
  }
}

/**
 * Enregistre un événement utilisateur (clic GitHub, démo, contact)
 */
export async function trackEvent(
  eventType: 'github_click' | 'demo_click' | 'contact_intent' | 'view_project',
  projectId?: string,
  metadata: Record<string, unknown> = {}
) {
  try {
    const visitorHash = await getDailyVisitorHash()

    if (isSupabaseConfigured) {
      await supabase.from('analytics_events').insert({
        visitor_hash: visitorHash,
        project_id: projectId || null,
        event_type: eventType,
        metadata: metadata as unknown as import('../types/database').Json,
      })
    } else {
      const localEvents = JSON.parse(localStorage.getItem('dev_analytics_events') || '[]')
      localEvents.push({
        id: crypto.randomUUID(),
        visitor_hash: visitorHash,
        project_id: projectId || null,
        event_type: eventType,
        metadata,
        created_at: new Date().toISOString(),
      })
      localStorage.setItem('dev_analytics_events', JSON.stringify(localEvents.slice(-500)))
    }
  } catch (err) {
    console.debug('Event track error suppressed:', err)
  }
}
