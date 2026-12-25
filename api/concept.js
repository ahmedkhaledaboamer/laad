import { handleConcept } from '../server/concept.js'

/** Vercel Function for /api/concept. */
export const POST = (request) => handleConcept(request)
