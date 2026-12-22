import { jsPDF } from "jspdf";
import {
  CONTACT_PHONE_DISPLAY,
  formatCAD,
  WHATSAPP_NUMBER,
  type ProductItem,
} from "@/data/products";

export interface ReceiptLineItem {
  product: ProductItem;
  quantity: number;
}

export interface ReceiptDetails {
  orderId: string;
  createdAt: string;
  items: ReceiptLineItem[];
  customerName?: string;
  notes?: string;
}

const ORDER_CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function createReceiptMeta(): { orderId: string; createdAt: string } {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");

  const bytes = new Uint8Array(4);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const suffix = Array.from(
    bytes,
    (b) => ORDER_CODE_ALPHABET[b % ORDER_CODE_ALPHABET.length]
  ).join("");

  return {
    orderId: `CV-${yy}${mm}${dd}-${suffix}`,
    createdAt: now.toLocaleString("en-CA", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export function buildWhatsAppOrderUrl({
  orderId,
  createdAt,
  items,
  customerName,
  notes,
}: {
  orderId?: string;
  createdAt?: string;
  items: ReceiptLineItem[];
  customerName?: string;
  notes?: string;
}): string {
  const totalItems = items.reduce((sum, e) => sum + e.quantity, 0);
  const subtotal = items.reduce(
    (sum, e) => sum + e.product.price * e.quantity,
    0
  );

  const divider = "========================";
  const thinDivider = "------------------------";
  const lines = ["*CARVIBES CANADA — NEW ORDER*", divider];

  if (orderId) lines.push(`*Order Ref :* #${orderId}`);
  if (createdAt) lines.push(`*Date :* ${createdAt}`);
  if (customerName?.trim()) {
    lines.push(`*Customer :* ${customerName.trim()}`);
  }

  lines.push(thinDivider, "*ORDER ITEMS*", "");

  items.forEach((entry, i) => {
    const lineTotal = formatCAD(entry.product.price * entry.quantity);
    lines.push(`*${i + 1}. ${entry.product.name}*`);
    if (entry.product.size) {
      lines.push(`   Size: ${entry.product.size}`);
    }
    lines.push(
      `   Qty: ${entry.quantity} | Unit: ${formatCAD(
        entry.product.price
      )} | *${lineTotal}*`
    );
    lines.push("");
  });

  lines.push(
    divider,
    `*Total Items :* ${totalItems}`,
    `*GRAND TOTAL : ${formatCAD(subtotal)} CAD*`,
    divider
  );

  if (notes?.trim()) {
    lines.push(`*Delivery / Notes :* ${notes.trim()}`, thinDivider);
  }

  lines.push("Please confirm order availability and delivery. Thank you!");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

function loadImageAsDataUrl(src: string): Promise<{
  dataUrl: string;
  width: number;
  height: number;
} | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL("image/png"),
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadReceiptPdf(
  details: ReceiptDetails
): Promise<void> {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  let y = 0;

  // Top Matte-Black Header Banner with Orange Accent Strip (for crisp white+orange logo)
  doc.setFillColor(10, 10, 12);
  doc.rect(0, 0, pageWidth, 96, "F");
  doc.setFillColor(249, 115, 22);
  doc.rect(0, 96, pageWidth, 4, "F");

  const logo = await loadImageAsDataUrl("/carvibes canada white logo.png");
  if (logo) {
    const logoHeight = 38;
    const logoWidth = (logo.width / logo.height) * logoHeight;
    doc.addImage(logo.dataUrl, "PNG", margin, 22, logoWidth, logoHeight);
  } else {
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("CARVIBES CANADA", margin, 48);
  }

  doc.setTextColor(212, 212, 216);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(
    `Automotive Care Products & Detailing Solutions  |  Tel: ${CONTACT_PHONE_DISPLAY}`,
    margin,
    76
  );

  // Order Ref & Date
  y = 132;
  doc.setTextColor(24, 24, 27);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("ORDER ESTIMATE / RECEIPT", margin, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(82, 82, 91);
  doc.text(`Order Ref: ${details.orderId}`, pageWidth - margin, y - 6, {
    align: "right",
  });
  doc.text(`Date: ${details.createdAt}`, pageWidth - margin, y + 10, {
    align: "right",
  });

  y += 26;
  if (details.customerName?.trim()) {
    doc.setTextColor(24, 24, 27);
    doc.setFont("helvetica", "bold");
    doc.text("Customer: ", margin, y);
    doc.setFont("helvetica", "normal");
    doc.text(details.customerName.trim(), margin + 58, y);
    y += 16;
  }

  if (details.notes?.trim()) {
    doc.setTextColor(24, 24, 27);
    doc.setFont("helvetica", "bold");
    doc.text("Notes: ", margin, y);
    doc.setFont("helvetica", "normal");
    const wrappedNotes = doc.splitTextToSize(
      details.notes.trim(),
      pageWidth - margin * 2 - 42
    );
    doc.text(wrappedNotes, margin + 42, y);
    y += wrappedNotes.length * 13 + 6;
  }

  // Table Header
  y += 12;
  doc.setFillColor(244, 244, 245);
  doc.rect(margin, y, pageWidth - margin * 2, 26, "F");
  doc.setTextColor(39, 39, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("#", margin + 8, y + 17);
  doc.text("PRODUCT", margin + 28, y + 17);
  doc.text("QTY", pageWidth - margin - 145, y + 17, { align: "right" });
  doc.text("UNIT", pageWidth - margin - 80, y + 17, { align: "right" });
  doc.text("TOTAL", pageWidth - margin - 8, y + 17, { align: "right" });

  y += 38;

  // Items
  const totalItems = details.items.reduce((sum, e) => sum + e.quantity, 0);
  const subtotal = details.items.reduce(
    (sum, e) => sum + e.product.price * e.quantity,
    0
  );

  details.items.forEach((entry, idx) => {
    if (y > 740) {
      doc.addPage();
      y = 50;
    }

    doc.setTextColor(24, 24, 27);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`${idx + 1}`, margin + 8, y);

    const titleLines = doc.splitTextToSize(entry.product.name, 250);
    doc.text(titleLines, margin + 28, y);

    doc.setFont("helvetica", "normal");
    doc.text(`${entry.quantity}`, pageWidth - margin - 145, y, {
      align: "right",
    });
    doc.text(formatCAD(entry.product.price), pageWidth - margin - 80, y, {
      align: "right",
    });
    doc.setFont("helvetica", "bold");
    doc.text(
      formatCAD(entry.product.price * entry.quantity),
      pageWidth - margin - 8,
      y,
      { align: "right" }
    );

    const rowHeight = titleLines.length * 13;
    if (entry.product.size) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(113, 113, 122);
      doc.text(entry.product.size, margin + 28, y + rowHeight);
      y += rowHeight + 18;
    } else {
      y += rowHeight + 10;
    }

    doc.setDrawColor(228, 228, 231);
    doc.line(margin, y - 6, pageWidth - margin, y - 6);
  });

  // Summary Box
  y += 14;
  doc.setFillColor(255, 247, 237);
  doc.rect(pageWidth - margin - 230, y, 230, 56, "F");
  doc.setDrawColor(251, 146, 60);
  doc.rect(pageWidth - margin - 230, y, 230, 56, "S");

  doc.setTextColor(82, 82, 91);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Total Items: ${totalItems}`, pageWidth - margin - 216, y + 20);

  doc.setTextColor(234, 88, 12);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text(
    `Estimated Total: ${formatCAD(subtotal)} CAD`,
    pageWidth - margin - 216,
    y + 42
  );

  // Footer
  doc.setTextColor(161, 161, 170);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    `Thank you for choosing CarVibes Canada! Contact us at ${CONTACT_PHONE_DISPLAY}.`,
    pageWidth / 2,
    800,
    { align: "center" }
  );

  doc.save(`CarVibes-Canada-Receipt-${details.orderId}.pdf`);
}
