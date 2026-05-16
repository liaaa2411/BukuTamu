export interface Guest {
  id: string;
  name: string;
  institution: string;
  purpose: string;
  whatsapp?: string;
  signatureImage: string;
  timestamp: Date;
}
