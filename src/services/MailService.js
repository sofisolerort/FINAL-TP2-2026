class MailService {
  send = async ({ to, subject, body }) => {
    // Simulación: en vez de enviar, imprimo en consola
    console.log("📧 Enviando mail...");
    console.log(`   Para: ${to}`);
    console.log(`   Asunto: ${subject}`);
    console.log(`   Cuerpo: ${body}`);

    return { sent: true, to, subject };
  };
}

export default MailService;
