export type ContextSource = 'hero' | 'gallery' | 'location' | 'story'

interface WhatsAppParams {
  phoneNumber: string;
  source: ContextSource;
  galleryRoom?: string;
}

export function generateWhatsAppLink({ phoneNumber, source, galleryRoom }: WhatsAppParams): string {
  const baseUri = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}`;
  let message = "Hi Mad & Nomad team! I'm interested in booking a stay at the heritage bungalow.";

  if (source === 'gallery' && galleryRoom) {
    message = `Hi Mad & Nomad team! I was looking at the ${galleryRoom} in your gallery and I'd love to check availability.`;
  } else if (source === 'location') {
    message = "Hi Mad & Nomad team! I'm looking at your estate map and I'm interested in visiting. How do I book?";
  }

  return `${baseUri}?text=${encodeURIComponent(message)}`;
}
