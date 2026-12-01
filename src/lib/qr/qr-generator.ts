import QRCode from "qrcode";

/** Draws QR codes. Callers depend on this, not on a QR library. */
export interface QrGenerator {
  /** An SVG document for [text], sized by its viewBox. */
  toSvg(text: string): Promise<string>;
}

export interface QrStyle {
  dark: string;
  light: string;
  /** Quiet zone, in modules. Scanners need at least 2; 4 is the standard. */
  margin: number;
}

/** [QrGenerator] backed by the `qrcode` package. Runs on the server only. */
export class QrCodeSvgGenerator implements QrGenerator {
  constructor(
    private readonly style: QrStyle = { dark: "#021a27", light: "#ffffff", margin: 2 },
  ) {}

  toSvg(text: string): Promise<string> {
    return QRCode.toString(text, {
      type: "svg",
      // "M" survives smudges and glare on a projector, without making the
      // code too dense to scan from a distance.
      errorCorrectionLevel: "M",
      margin: this.style.margin,
      color: { dark: this.style.dark, light: this.style.light },
    });
  }
}
