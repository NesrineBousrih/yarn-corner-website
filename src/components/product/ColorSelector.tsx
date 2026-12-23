import type { ProductColor } from '@/types/product';
import { useI18n } from '@/i18n/LanguageProvider';

interface ColorSelectorProps {
  productId: string;
  colors: ProductColor[];
  value?: string;
  onChange: (colorId: string) => void;
  /** The customer points at, touches or focuses a choice (used to load its photo in advance). */
  onPreview?: (id: string) => void;
}

/** Round color swatches built on native radio buttons (keyboard accessible). */
export function ColorSelector({ productId, colors, value, onChange, onPreview }: ColorSelectorProps) {
  const { t, tr } = useI18n();
  const selected = colors.find((c) => c.id === value);
  return (
    <fieldset>
      <legend className="text-xs tracking-[0.18em] text-muted uppercase">
        {t.product.colorLabel} <span className="font-medium tracking-normal text-ink normal-case">{selected && tr(selected.name)}</span>
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2.5">
        {colors.map((color) => (
          <label
            key={color.id}
            title={tr(color.name)}
            className="cursor-pointer"
            onPointerEnter={() => onPreview?.(color.id)}
            onPointerDown={() => onPreview?.(color.id)}
          >
            <input
              type="radio"
              name={`${productId}-color`}
              value={color.id}
              checked={value === color.id}
              onChange={() => onChange(color.id)}
              onFocus={() => onPreview?.(color.id)}
              className="peer sr-only"
            />
            <span className="sr-only">{tr(color.name)}</span>
            <span
              aria-hidden="true"
              style={{ background: color.swatch }}
              className="block size-8 rounded-full border border-black/10 shadow-inner ring-offset-2 ring-offset-white transition duration-200 hover:scale-110 peer-checked:ring-2 peer-checked:ring-burgundy peer-focus-visible:ring-2 peer-focus-visible:ring-soft-rose"
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
