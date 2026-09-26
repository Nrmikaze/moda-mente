import { siPix, siVisa, siMastercard } from "simple-icons";
import { CreditCard, ShieldCheck } from "lucide-react";

const brands = [siPix, siVisa, siMastercard];

export function PaymentMarks() {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Formas de pagamento: Pix, cartões de crédito e débito, Visa, Mastercard e Elo">
      {brands.map((brand) => (
        <div key={brand.slug} title={brand.title} className="flex h-9 w-14 items-center justify-center rounded border border-border bg-card text-foreground" role="img" aria-label={brand.title}>
          <svg viewBox="0 0 24 24" className="h-6 w-9 fill-current" aria-hidden="true"><path d={brand.path} /></svg>
        </div>
      ))}
      <div title="Elo" className="flex h-9 w-14 items-center justify-center rounded border border-border bg-card text-foreground" role="img" aria-label="Elo">
        <svg viewBox="0 0 48 28" className="h-6 w-10" aria-hidden="true"><text x="3" y="21" fontSize="23" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fill="currentColor">elo</text><circle cx="40" cy="5" r="2" fill="currentColor" /></svg>
      </div>
      <div title="Cartão de débito" className="flex h-9 w-14 items-center justify-center rounded border border-border bg-card text-foreground" role="img" aria-label="Cartão de débito"><CreditCard size={24} aria-hidden="true" /></div>
    </div>
  );
}

export function SecureMark() {
  return <div className="flex items-center gap-2 text-sm font-medium text-foreground"><ShieldCheck size={22} aria-hidden="true" /><span>Site seguro</span></div>;
}