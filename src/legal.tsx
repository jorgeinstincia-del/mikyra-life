import React from 'react';
const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>;
const T = '[Pendiente: nombre o razón social del titular]';
export const legal: Record<string, { title: string; intro: string; body: React.ReactNode }> = {
    desistimiento: {
        title: 'Derecho de desistimiento', intro: 'Tienes 14 días naturales para cambiar de opinión, sin dar explicaciones.',
        body: <>
            <h2>Plazo</h2>
            <P>Puedes desistir del contrato en un plazo de 14 días naturales desde el día en que tú, o un tercero que designes (distinto del transportista), recibáis el último producto de tu pedido.</P>
            <h2>Cómo ejercerlo</h2>
            <P>Comunícanos tu decisión de forma clara a través de la dirección de contacto que figura en el Aviso legal. Puedes usar el formulario modelo de abajo, aunque no es obligatorio. Basta con enviar la comunicación antes de que acabe el plazo.</P>
            <h2>Devolución del dinero</h2>
            <P>Te devolveremos todos los pagos recibidos, incluidos los gastos de envío estándar de la entrega inicial, sin demora indebida y a más tardar 14 días naturales desde que nos comuniques el desistimiento. Podemos retener el reembolso hasta recibir los productos o hasta que acredites haberlos enviado. Usaremos el mismo medio de pago de la compra.</P>
            <h2>Devolución de los productos</h2>
            <P>Debes devolvernos los productos a más tardar 14 días naturales después de comunicarnos el desistimiento. Los costes directos de devolución corren a tu cargo. Respondes de la disminución de valor del producto si lo has manejado más allá de lo necesario para comprobar su naturaleza y funcionamiento.</P>
            <h2>Excepción por higiene</h2>
            <P>Los tapones para los oídos son un producto de higiene. Una vez desprecintados tras la entrega, no pueden devolverse por razones de protección de la salud e higiene. Si el envase está cerrado y sin abrir, el desistimiento se aplica con normalidad.</P>
            <h2>Formulario modelo de desistimiento</h2>
            <P>A la atención de {T}: Por la presente le comunico que desisto de mi contrato de venta del siguiente bien: [producto]. Pedido el [fecha], recibido el [fecha]. Nombre del consumidor: [nombre]. Domicilio: [dirección]. Fecha: [fecha]. Firma, solo si se presenta en papel.</P>
        </>,
    },
    garantia: {
        title: 'Garantía legal', intro: 'Tus productos tienen 3 años de garantía legal desde la entrega.',
        body: <>
            <h2>Qué cubre</h2>
            <P>Respondemos de cualquier falta de conformidad que exista en el momento de la entrega y se manifieste en un plazo de 3 años, conforme a la normativa española de consumidores y usuarios, que desde el 1 de enero de 2022 amplió la garantía legal de los bienes nuevos de dos a tres años.</P>
            <h2>Qué puedes pedir</h2>
            <P>Si un producto no es conforme, tienes derecho a que lo reparemos o lo sustituyamos sin coste. Si no es posible, o no lo hacemos en un plazo razonable, puedes pedir una rebaja del precio o la resolución del contrato.</P>
            <h2>Qué no cubre</h2>
            <P>El desgaste normal por uso, los daños causados por un mal uso o un golpe, y los productos que hayas modificado tú.</P>
            <h2>Cómo reclamar</h2>
            <P>Escríbenos con tu número de pedido y una foto del problema a la dirección de contacto del Aviso legal. Nosotros te indicaremos los pasos.</P>
            <P>Esta garantía es la que te da la ley. No excluye ninguna garantía comercial adicional que podamos ofrecer en el futuro, que se detallaría aparte.</P>
        </>,
    },
    envios: {
        title: 'Envíos y devoluciones', intro: 'Cómo enviamos tu pedido y cómo devolverlo si no es para ti.',
        body: <>
            <h2>Envíos</h2>
            <P>La tienda está en fase de preparación. Zonas de envío, plazos y gastos se publicarán aquí antes de que se active la compra, y se mostrarán en el carrito antes de pagar.</P>
            <h2>Entrega</h2>
            <P>Te indicaremos un plazo estimado de entrega antes de confirmar el pedido. Si no se cumple, podrás pedir la entrega en un plazo adicional adecuado o cancelar el pedido, según la ley.</P>
            <h2>Devoluciones</h2>
            <P>Tienes 14 días naturales para devolver tu pedido, según se explica en la página de desistimiento. Si un producto llega dañado o no es el que pediste, avísanos y lo solucionamos sin coste para ti, dentro de la garantía legal de 3 años.</P>
        </>,
    },
    aviso: {
        title: 'Aviso legal', intro: 'Quién está detrás de Mikyra Life.',
        body: <>
            <h2>Titular</h2>
            <P>Denominación: {T}. NIF: [Pendiente]. Domicilio: [Pendiente]. Correo electrónico de contacto: [Pendiente]. Inscripción registral, si procede: [Pendiente].</P>
            <h2>Uso de la web</h2>
            <P>Esta web ofrece información sobre los productos de Mikyra Life. Al navegar aceptas usarla de forma lícita. Los contenidos, el nombre y el logotipo pertenecen a su titular.</P>
            <h2>Sin fines de salud</h2>
            <P>Los productos de Mikyra Life son artículos de descanso. No son productos sanitarios ni sirven para diagnosticar, tratar o curar ninguna enfermedad.</P>
            <h2>Resolución de conflictos</h2>
            <P>Puedes presentar una reclamación ante los servicios de consumo de tu comunidad autónoma.</P>
        </>,
    },
    privacidad: {
        title: 'Privacidad y cookies', intro: 'Pedimos lo mínimo y no vendemos tus datos.',
        body: <>
            <h2>Responsable</h2>
            <P>{T}, con los datos de contacto del Aviso legal.</P>
            <h2>Qué datos tratamos</h2>
            <P>Cuando la tienda esté activa, usaremos tus datos de pedido (nombre, dirección, correo y teléfono de entrega) para gestionar la compra, el envío, la factura y la garantía. La base es la ejecución del contrato y el cumplimiento de obligaciones legales. Los conservaremos durante los plazos legales.</P>
            <h2>Tus derechos</h2>
            <P>Puedes acceder, rectificar, suprimir, oponerte, limitar el tratamiento y pedir la portabilidad de tus datos escribiendo a la dirección de contacto. También puedes reclamar ante la Agencia Española de Protección de Datos.</P>
            <h2>Cookies</h2>
            <P>Esta vista previa no usa cookies de seguimiento ni de publicidad. Si en el futuro se añaden, pediremos tu consentimiento antes.</P>
        </>,
    },
    terminos: {
        title: 'Condiciones de compra', intro: 'Las reglas básicas de tus pedidos.',
        body: <>
            <h2>Precios</h2>
            <P>Los precios se mostrarán en euros con el IVA incluido, y los gastos de envío se indicarán antes de pagar.</P>
            <h2>Proceso de compra</h2>
            <P>Recibirás una confirmación por correo electrónico con el resumen del pedido.</P>
            <h2>Derechos del consumidor</h2>
            <P>Tienes derecho de desistimiento de 14 días y garantía legal de 3 años, descritos en sus páginas.</P>
            <P>Estas condiciones son un borrador para la apertura de la tienda y deben revisarse con los datos definitivos del titular antes de vender.</P>
        </>,
    },
};
