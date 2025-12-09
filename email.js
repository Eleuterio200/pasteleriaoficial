// email.js
// Exportar la función en el ámbito superior
export function enviarEmail(destinatario_recibido, asunto_recibido, mensaje_recibido, url_image="https://bslbqiyaavalwvokfllv.supabase.co/storage/v1/object/public/imagenes-app/0.22739676058819047.png") {
    const destinatario = destinatario_recibido.trim();
    const asunto = asunto_recibido.trim();
    const mensaje = mensaje_recibido.trim();

    // Validar campos
    if (!destinatario || !asunto || !mensaje) {
        console.error('Campos incompletos:', { destinatario, asunto, mensaje });
        return;
    }

    // Validar formato de correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(destinatario)) {
        console.error('Correo inválido:', destinatario);
        return;
    }

    // Configurar parámetros para la plantilla
    const templateParams = {
        to_email: destinatario,
        subject: asunto,
        message: mensaje,
        image_url: url_image
    };

    console.log('Enviando correo con parámetros:', templateParams);

    // Enviar el correo
    return emailjs.send('default_service', 'template_3bcus9n', templateParams)
        .then(response => {
            console.log('Correo enviado con éxito:', response.status, response.text);
            return { success: true, message: 'Correo enviado correctamente' };
        })
        .catch(error => {
            console.error('Error al enviar el correo:', error);
            throw new Error(error.text || 'No se pudo enviar el correo');
        });
}

// Inicializar EmailJS cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    if (typeof emailjs === 'undefined') {
        console.error('Error: La biblioteca EmailJS no se cargó correctamente.');
    } else {
        emailjs.init('7Y-nPvv8OxRfabGt6'); // Reemplaza con tu User ID
        console.log('EmailJS inicializado correctamente.');
    }
});