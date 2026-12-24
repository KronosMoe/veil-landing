import { ChevronDown } from '@/assets/icons/veil'
import { LANGUAGES, useLanguage, type Language } from '@/hooks/use-language'
import Button from './button'
import {
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from './dropdown-menu'

/** Every language is named in itself, so a reader can find theirs from any other one. */
export default function LanguageMenu() {
  const { language, setLanguage, t } = useLanguage()
  const current = LANGUAGES.find(({ value }) => value === language)
  return (
    <DropdownMenuRoot modal={false}>
      <DropdownMenuTrigger asChild>
        <Button unstyled className="language-menu" aria-label={`${t('ภาษา', 'Language')}: ${current?.name}`}>
          {language.toUpperCase()}
          <ChevronDown size={14} aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={language} onValueChange={(next) => setLanguage(next as Language)}>
          {LANGUAGES.map(({ value, name }) => (
            <DropdownMenuRadioItem key={value} value={value} lang={value}>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenuRoot>
  )
}
