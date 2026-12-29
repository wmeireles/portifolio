import React from 'react';

const EMAIL = 'willianmeireles2021@gmail.com';

// Sem servidor: o envio abre o programa de e-mail do visitante já preenchido.
function send(event) {
  event.preventDefault();
  const { name, subject, message } = Object.fromEntries(new FormData(event.target));
  const body = encodeURIComponent(`${message}\n\n— ${name}`);
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;
}

const Contact = () => (
  <div className="post">
    <h1>Contato</h1>
    <p>Disponível para freelas, oportunidades de emprego ou para trocar ideias sobre tecnologia.</p>
    <ul>
      <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
      <li><a href="tel:+5513988024990">+55 (13) 98802-4990</a></li>
      <li><a href="https://www.linkedin.com/in/willian-meireles/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      <li>Sorocaba, Brasil</li>
    </ul>
    <form className="contact" onSubmit={send}>
      <label>Nome<input name="name" required /></label>
      <label>Assunto<input name="subject" required /></label>
      <label>Mensagem<textarea name="message" rows="6" required /></label>
      <button type="submit">Abrir e-mail para enviar</button>
    </form>
  </div>
);

export default Contact;
