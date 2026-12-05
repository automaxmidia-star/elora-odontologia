'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');
// O projeto é brasileiro: exige DDI 55 + DDD + número para evitar links inválidos.
const isWhatsappConfigured = Boolean(whatsappNumber && /^55\d{10,11}$/.test(whatsappNumber));

export function ContactRequest() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Conhecer as especialidades');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isWhatsappConfigured || !whatsappNumber) return;
    if (!name.trim()) {
      setError('Informe seu nome para continuar.');
      return;
    }
    const text = [
      'Olá! Gostaria de conversar com a equipe ÉLORA.',
      `Nome: ${name.trim()}`,
      `Assunto: ${topic}`,
      message.trim() ? `Mensagem: ${message.trim()}` : '',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setError('');
  }

  if (!isWhatsappConfigured) {
    return (
      <div className="contact-config-state">
        <span className="contact-status-dot" />
        <div>
          <strong>Atendimento aguardando configuração</strong>
          <p>O canal de WhatsApp será ativado quando o número oficial da clínica for informado em formato internacional brasileiro (55 + DDD + número). Nenhuma mensagem ou dado pessoal é enviado por este site demonstrativo.</p>
        </div>
        <span className="contact-config-tag">CANAL PENDENTE</span>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading"><span className="eyebrow">UMA CONVERSA, NO SEU TEMPO</span><p>Conte um pouco sobre o que você procura. Você revisará a mensagem no WhatsApp antes de enviá-la.</p></div>
      <label>Seu nome<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={80} placeholder="Como podemos chamar você?" /></label>
      <label>O que deseja saber?<select value={topic} onChange={(event) => setTopic(event.target.value)}><option>Conhecer as especialidades</option><option>Agendar uma avaliação</option><option>Tirar uma dúvida</option><option>Outro assunto</option></select></label>
      <label>Mensagem <span className="optional-label">OPCIONAL</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={500} rows={4} placeholder="Se quiser, deixe uma mensagem breve." /></label>
      {error && <p className="form-error" role="alert" aria-live="assertive">{error}</p>}
      <button className="button button-dark contact-submit" type="submit">Continuar para o WhatsApp <span>↗</span></button>
      <p className="contact-form-footnote">Este site não armazena os dados digitados. Ao continuar, o WhatsApp será aberto com a mensagem preenchida para você revisar; ela só será enviada se você confirmar no aplicativo. Consulte o <a href="/privacidade">aviso de privacidade</a>.</p>
    </form>
  );
}
