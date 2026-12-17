import { phoneHref, whatsappHref } from '../data/contact'

interface ContactActionsProps {
  className?: string
  onAction?: () => void
}

export default function ContactActions({ className = '', onAction }: ContactActionsProps) {
  return (
    <div className={`contact-actions ${className}`.trim()}>
      {phoneHref ? (
        <a className="button button-outline contact-call" href={phoneHref} onClick={onAction}>
          Llámanos
        </a>
      ) : (
        <span
          className="button button-outline contact-call contact-call-pending"
          aria-disabled="true"
          title="Agrega el número telefónico en src/data/contact.ts"
        >
          Llámanos
          <small>Número por configurar</small>
        </span>
      )}
      {whatsappHref && (
        <a
          className="button contact-whatsapp"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onAction}
        >
          <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 11.7a8.3 8.3 0 0 1-12.3 7.2L3 20l1.2-5a8.3 8.3 0 1 1 16.3-3.3ZM8.1 8.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.7 5.8 5 .8.3 1.5.5 2 .6.8.2 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5l-2.4-1.1c-.3-.1-.5-.2-.7.2-.2.3-.8 1.1-1 1.3-.2.2-.4.3-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.6L8.1 8.3Z" />
          </svg>
          WhatsApp
        </a>
      )}
    </div>
  )
}
