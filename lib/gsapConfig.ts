// lib/gsapConfig.ts — Register GSAP plugins once, client-side only (Rule 6)
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default gsap
export { ScrollTrigger }
