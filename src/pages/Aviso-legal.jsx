// src/pages/AvisoLegal.jsx
import { useEffect } from 'react';
//import { Link } from 'react-router-dom';

export default function AvisoLegal() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-5 rounded-xl bg-white p-6 text-sm leading-relaxed text-stone-700 shadow-sm sm:p-10">
      <h1 className="font-serif text-2xl font-bold text-tierra-800">Aviso legal</h1>
      <p>Última actualización: 11 de noviembre de 2026</p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">1. Datos identificativos del titular</h2>
      <p>
        En cumplimiento del deber de información establecido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), informo que el titular del sitio web <strong>www.orientapsicologia.es</strong> soy:
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li><strong>Titular:</strong> Antonio Cantillo Rueda</li>
        <li><strong>NIF:</strong> 74944739K</li>
        <li><strong>Domicilio profesional:</strong> c/Praga, nº9</li>
        <li><strong>Correo electrónico:</strong> info@orientapsicologia.es</li>
        <li><strong>Titulación académica:</strong> Graduado en Psicología por la Universidad de Málaga (título oficial expedido en España).</li>
        <li>
          <strong>Datos de colegiación:</strong> Psicólogo colegiado nº AO14923 en el Ilustre Colegio Oficial de Psicología de Andalucía Oriental (COPAO), sujeto a las normas del{' '}
          <a
            href="https://cop.es"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-tierra-800 underline"
          >
            Código Deontológico del Consejo General de la Psicología de España
          </a>.
        </li>
      </ul>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">2. Objeto y alcance del servicio</h2>
      <p>
        A través de este sitio web ofrezco información, herramientas digitales y servicios de orientación y acompañamiento psicosocial dirigidos a personas cuidadoras. Este servicio tiene carácter estrictamente orientativo, psicoeducativo y de acompañamiento, sin constituir en ningún caso asistencia sanitaria, diagnóstico clínico ni psicoterapia. En caso de requerir atención clínica o médica, la persona usuaria deberá acudir a un centro o profesional sanitario habilitado.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">3. Condiciones de uso</h2>
      <p>
        El acceso y uso de este sitio web atribuye la condición de persona usuaria e implica la aceptación de las presentes condiciones. La persona usuaria se compromete a hacer un uso adecuado de los contenidos, formularios, chat y herramientas disponibles, y a no emplearlos para actividades ilícitas o contrarias a la buena fe.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">4. Propiedad intelectual e industrial</h2>
      <p>
        Todos los contenidos de este sitio web (textos, diseño, código fuente, logotipos, recursos, tareas y materiales) son de mi titularidad o cuento con autorización para su uso. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin mi autorización expresa.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">5. Exclusión de garantías y responsabilidad</h2>
      <p>
        Aunque adopto medidas técnicas razonables para garantizar el correcto funcionamiento y la disponibilidad del sitio web, no puedo garantizar la ausencia absoluta de interrupciones técnicas o errores puntuales. Asimismo, los contenidos y orientaciones ofrecidos en la web no sustituyen el consejo médico, sanitario o legal profesional.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">6. Protección de datos personales</h2>
      <p>
        El tratamiento de los datos personales recabados a través de este sitio web cumple con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD). Puedes consultar todos los detalles en mi{' '}
        <Link to="/privacidad" className="font-medium text-tierra-800 underline">
          Política de privacidad
        </Link>.
      </p>

      <h2 className="pt-2 text-lg font-bold text-tierra-800">7. Legislación aplicable y jurisdicción</h2>
      <p>
        La relación entre el titular del sitio web y la persona usuaria se regirá por la normativa española vigente. Para la resolución de cualquier controversia que pudiera surgir, ambas partes se someterán a los juzgados y tribunales que correspondan conforme a la legislación aplicable.
      </p>
    </article>
  );
}