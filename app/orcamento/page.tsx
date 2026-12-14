import type { Metadata } from 'next'
import Link from 'next/link'
import QuoteForm from './quote-form'
import './quote.css'

export const metadata: Metadata = {
  title: 'Solicitar orçamento | ADMulti',
  description: 'Conte sobre as necessidades da sua empresa e conheça as soluções da ADMulti.',
  robots: { index: false, follow: false },
}
export default function QuotePage() {
  return <main id="top" className="container page-main quote-page">
    <nav className="breadcrumbs" aria-label="Localização"><Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">Orçamento</span></nav>
    <div className="page-intro quote-intro"><p className="eyebrow">ADMULTI / SOLUÇÕES PARA EMPRESAS</p><h1>Transforme suas necessidades em <em>soluções.</em></h1><p>Escolha os serviços, descreva seu negócio e revise uma solicitação personalizada.</p><p className="quote-preview-label">Prévia funcional • envio ainda indisponível</p></div>
    <QuoteForm />
  </main>
}
