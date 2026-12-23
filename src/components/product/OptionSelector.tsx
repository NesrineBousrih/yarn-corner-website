import type { ProductOption } from '@/types/product';
import { useI18n } from '@/i18n/LanguageProvider';
import { formatPrice } from '@/utils/order';

interface OptionSelectorProps {
  productId: string;
  option: ProductOption;
  value?: string;
  onChange: (choiceId: string) => void;
  /** The customer points at, touches or focuses a choice (used to load its photo in advance). */
  onPreview?: (id: string) => void;
}

/**
 * Picker for a product option, built on native radio buttons (keyboard accessible).
 * - 2 choices (e.g. shoulder strap, shape): segmented control with the price under each choice.
 * - More choices (e.g. keychain designs): compact pills that wrap; the price is only shown
 *   under each pill when the choices do not all cost the same.
 */
export function OptionSelector({ productId, option, value, onChange, onPreview }: OptionSelectorProps) {
  const { lang, tr } = useI18n();
  const compact = option.choices.length > 2;
  const samePrice = option.choices.every((c) => c.price === option.choices[0]?.price);

  return (
    <fieldset>
      <legend className="text-xs tracking-[0.18em] text-muted uppercase">{tr(option.label)}</legend>
      <div className={compact ? 'mt-2.5 flex flex-wrap gap-2' : 'mt-2.5 grid grid-cols-2 gap-1 rounded-2xl bg-petal p-1'}>
        {option.choices.map((choice) => (
          <label
            key={choice.id}
            className="cursor-pointer"
            onPointerEnter={() => onPreview?.(choice.id)}
            onPointerDown={() => onPreview?.(choice.id)}
          >
            <input
              type="radio"
              name={`${productId}-option`}
              value={choice.id}
              checked={value === choice.id}
              onChange={() => onChange(choice.id)}
              onFocus={() => onPreview?.(choice.id)}
              className="peer sr-only"
            />
            {compact ? (
              <span className="flex flex-col items-center rounded-full border border-burgundy/20 bg-white px-4 py-1.5 text-center text-sm text-ink/80 transition duration-200 peer-checked:border-burgundy peer-checked:bg-burgundy peer-checked:text-cream peer-checked:shadow-soft peer-focus-visible:ring-2 peer-focus-visible:ring-soft-rose hover:border-burgundy/60 hover:text-burgundy peer-checked:hover:text-cream">
                <span className="font-medium">{tr(choice.label)}</span>
                {!samePrice && (
                  <span dir="ltr" className="text-xs opacity-75">
                    {formatPrice(choice.price, lang)}
                  </span>
                )}
              </span>
            ) : (
              <span className="flex flex-col items-center rounded-xl px-2 py-2 text-center text-sm text-ink/75 transition duration-200 peer-checked:bg-white peer-checked:text-burgundy peer-checked:shadow-soft peer-focus-visible:ring-2 peer-focus-visible:ring-soft-rose hover:text-burgundy">
                <span className="font-medium">{tr(choice.label)}</span>
                <span dir="ltr" className="text-xs text-muted">
                  {formatPrice(choice.price, lang)}
                </span>
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
