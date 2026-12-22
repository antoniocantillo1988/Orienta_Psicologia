// src/pages/Privacidad.jsx
import { useEffect } from 'react';

export default function Privacidad() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-5 rounded-xl bg-white p-6 text-sm leading-relaxed text-stone-700 shadow-sm sm:p-10">
      <h1 className="font-serif text-2xl font-bold text-tierra-800">Política de privacidad</h1>
      <p>Última actualización: 11 Noviembre de 2026</p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">1. Responsable del tratamiento</h2>
      <p>
        Antonio Cantillo Rueda, psicólogo colegiado (COPAO nº AO14923).
        Contacto: info@orientapsicologia.es. Sitio web: www.orientapsicologia.es.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">2. Datos que recojo</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Registro e inicio de sesión: nombre de usuario, correo electrónico y contraseña (cifrada).</li>
        <li>Reservas de sesión: fecha, hora, modalidad y el motivo de consulta o acompañamiento si lo escribes.</li>
        <li>Chat, tareas e informes: el contenido que introduces en esas secciones.</li>
        <li>Formulario de opinión: las respuestas que envías voluntariamente.</li>
        <li>Datos técnicos necesarios para el funcionamiento del sitio.</li>
      </ul>
      <p>
        Este es un servicio de orientación y acompañamiento no sanitario. Si en tus consultas compartes información sobre tu estado emocional, salud o situación personal (categoría especial, art. 9 RGPD), solo se tratará con tu consentimiento explícito. Si facilitas datos de terceros (como la persona a tu cargo), declaras contar con legitimación para ello o te comprometes a compartirlos de forma que no permitan identificarla.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">3. Finalidad y base legal</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Gestionar tu cuenta, tus citas y el servicio de acompañamiento: ejecución de la relación contractual o precontractual (art. 6.1.b RGPD).</li>
        <li>Tratar información sobre tu bienestar o salud compartida en el proceso: tu consentimiento explícito (art. 6.1.a y art. 9.2.a RGPD), que puedes retirar en cualquier momento.</li>
        <li>Mejorar la web y recoger opiniones: tu consentimiento (art. 6.1.a RGPD).</li>
      </ul>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">4. Destinatarios y transferencias internacionales</h2>
      <p>
        No vendo ni cedo tus datos. Algunos proveedores tratan datos en mi nombre como encargados del tratamiento: alojamiento web (Vercel), base de datos (TiDB Cloud) y formularios (Microsoft Forms). En caso de producirse transferencias internacionales de datos fuera del Espacio Económico Europeo, estas cuentan con garantías adecuadas conforme al RGPD, como la adhesión al Marco de Privacidad de Datos UE-EE. UU. o la firma de Cláusulas Contractuales Tipo de la Comisión Europea.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">5. Conservación</h2>
      <p>Conservaré tus datos personales y los registros de las sesiones mientras mantengas tu cuenta activa o sea necesario para prestarte el servicio. Una vez finalizada la relación o solicitada la baja, tus datos permanecerán debidamente bloqueados durante los plazos de prescripción de responsabilidades legales aplicables (con carácter general, 5 años para responsabilidades contractuales y hasta 6 años para obligaciones fiscales y contables en caso de servicios de pago), procediéndose posteriormente a su supresión definitiva.</p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">6. Tus derechos</h2>
      <p>
        Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
        escribiendo a info@orientapsicologia.es. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">7. Seguridad y cookies</h2>
      <p>
        Uso conexiones cifradas (HTTPS) y contraseñas cifradas. La web usa el almacenamiento de tu navegador
        para mantener la sesión y recordar el formulario de opinión. No uso cookies publicitarias.
      </p>
    </article>
  );
}