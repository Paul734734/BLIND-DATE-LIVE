export interface OtpDeliveryRequest {
  phone: string;
  code: string;
  expiresAt: Date;
}

export interface OtpProvider {
  send(request: OtpDeliveryRequest): Promise<void>;
}
